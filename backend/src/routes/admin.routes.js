import { Router } from "express";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Coupon from "../models/Coupon.js";
import Review from "../models/Review.js";
import SupportTicket from "../models/SupportTicket.js";
import InventoryTxn from "../models/InventoryTxn.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("admin", "super_admin", "staff"));

router.get("/dashboard", async (_req, res, next) => {
  try {
    const [products, customers, orders, revenue, pendingOrders, lowStock] =
      await Promise.all([
        Product.countDocuments(),
        User.countDocuments({ role: "user" }),
        Order.countDocuments(),
        Order.aggregate([
          { $match: { status: { $ne: "Cancelled" } } },
          { $group: { _id: null, total: { $sum: "$payable" } } },
        ]),
        Order.countDocuments({ status: { $in: ["Confirmed", "Processing", "Packed"] } }),
        Product.countDocuments({ $or: [{ stock: "low" }, { stock: "out" }] }),
      ]);

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(8)
      .populate("user", "name email")
      .lean();

    res.json({
      metrics: {
        products,
        customers,
        orders,
        revenue: revenue[0]?.total || 0,
        pendingOrders,
        lowStock,
      },
      recentOrders,
    });
  } catch (err) {
    next(err);
  }
});

router.get("/activity", async (_req, res, next) => {
  try {
    const [orders, inventory, tickets, reviews] = await Promise.all([
      Order.find().sort({ createdAt: -1 }).limit(12).populate("user", "name email").lean(),
      InventoryTxn.find().sort({ createdAt: -1 }).limit(12).populate("actor", "name email").lean(),
      SupportTicket.find().sort({ updatedAt: -1 }).limit(8).populate("user", "name email").lean(),
      Review.find().sort({ updatedAt: -1 }).limit(8).populate("user", "name email").lean(),
    ]);
    const activity = [
      ...orders.map((item) => ({
        type: "order",
        title: `Order ${item.orderId}`,
        description: `${item.user?.name || "Customer"} placed an order for ₹${Number(item.payable || 0).toLocaleString("en-IN")}`,
        status: item.status,
        createdAt: item.createdAt,
      })),
      ...inventory.map((item) => ({
        type: "inventory",
        title: "Inventory adjusted",
        description: `Product #${item.productId}: ${item.delta > 0 ? "+" : ""}${item.delta} units · ${item.reason}`,
        status: "Recorded",
        createdAt: item.createdAt,
      })),
      ...tickets.map((item) => ({
        type: "support",
        title: `Support ticket: ${item.subject}`,
        description: `${item.user?.name || "Customer"} · ${item.message.slice(0, 120)}`,
        status: item.status,
        createdAt: item.updatedAt || item.createdAt,
      })),
      ...reviews.map((item) => ({
        type: "review",
        title: "Product review received",
        description: `${item.user?.name || "Customer"} rated product #${item.productId} ${item.rating}/5`,
        status: item.status,
        createdAt: item.updatedAt || item.createdAt,
      })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 30);
    res.json({ activity });
  } catch (err) { next(err); }
});

router.get("/products", async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const q = String(req.query.q || "").trim();
    const filter = q
      ? { $or: [{ name: new RegExp(q, "i") }, { brand: new RegExp(q, "i") }] }
      : {};
    const [products, total] = await Promise.all([
      Product.find(filter).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);
    res.json({ products, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
});

router.post("/products", async (req, res, next) => {
  try {
    const payload = { ...req.body, id: Number(req.body?.id) };
    if (!payload.id || !payload.name || !payload.cat || !Number.isFinite(payload.price)) {
      return res.status(400).json({ error: "id, name, category and price are required." });
    }
    const product = await Product.create(payload);
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
});

router.patch("/products/:id", async (req, res, next) => {
  try {
    const product = await Product.findOneAndUpdate(
      { id: Number(req.params.id) },
      { $set: req.body },
      { new: true, runValidators: true },
    );
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.json({ product });
  } catch (err) {
    next(err);
  }
});

router.delete("/products/:id", async (req, res, next) => {
  try {
    const deleted = await Product.findOneAndDelete({ id: Number(req.params.id) });
    if (!deleted) return res.status(404).json({ error: "Product not found." });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.get("/orders", async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100).populate("user", "name email").lean();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

router.patch("/orders/:orderId/status", async (req, res, next) => {
  try {
    const status = String(req.body?.status || "");
    const allowed = ["Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery", "Delivered", "Cancelled", "Returned & Refunded"];
    if (!allowed.includes(status)) return res.status(400).json({ error: "Invalid order status." });
    const order = await Order.findOneAndUpdate({ orderId: req.params.orderId }, { $set: { status } }, { new: true });
    if (!order) return res.status(404).json({ error: "Order not found." });
    req.app.get("io")?.to("admins").emit("order:updated", order);
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

router.delete(
  "/orders/:orderId",
  requireRole("admin", "super_admin"),
  async (req, res, next) => {
    try {
      const order = await Order.findOne({ orderId: req.params.orderId });
      if (!order) return res.status(404).json({ error: "Order not found." });

      if (
        !order.inventoryRestored &&
        !["Delivered", "Cancelled", "Returned & Refunded"].includes(order.status)
      ) {
        await Promise.all(
          order.items.map((item) =>
            Product.updateOne({ id: item.id }, { $inc: { stockCount: item.qty } }),
          ),
        );
        await InventoryTxn.insertMany(
          order.items.map((item) => ({
            productId: item.id,
            delta: item.qty,
            reason: "Admin order deletion",
            orderId: order.orderId,
            actor: req.user._id,
          })),
        );
      }

      // Preserve Payment records so paid transaction history remains intact
      await Order.deleteOne({ _id: order._id });
      req.app.get("io")?.to("admins").emit("order:deleted", { orderId: order.orderId });
      res.json({ ok: true, orderId: order.orderId });
    } catch (err) {
      next(err);
    }
  },
);

router.get("/customers", async (_req, res, next) => {
  try {
    const customers = await User.find({ role: "user" }).sort({ createdAt: -1 }).limit(200).select("-passwordHash").lean();
    res.json({ customers });
  } catch (err) {
    next(err);
  }
});

router.patch("/customers/:id", async (req, res, next) => {
  try {
    const update = {};
    if (typeof req.body?.isActive === "boolean") update.isActive = req.body.isActive;
    const customer = await User.findOneAndUpdate(
      { _id: req.params.id, role: "user" },
      { $set: update },
      { new: true },
    ).select("-passwordHash");
    if (!customer) return res.status(404).json({ error: "Customer not found." });
    res.json({ customer });
  } catch (err) {
    next(err);
  }
});

router.get("/categories", async (_req, res, next) => {
  try { res.json({ categories: await Category.find().sort({ sortOrder: 1, name: 1 }).lean() }); } catch (err) { next(err); }
});

router.get("/coupons", async (_req, res, next) => {
  try { res.json({ coupons: await Coupon.find().sort({ createdAt: -1 }).lean() }); } catch (err) { next(err); }
});

router.post("/coupons", async (req, res, next) => {
  try { const coupon = await Coupon.create({ ...req.body, code: String(req.body?.code || "").toUpperCase() }); res.status(201).json({ coupon }); } catch (err) { next(err); }
});

router.patch("/coupons/:id", async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (update.code) update.code = String(update.code).toUpperCase();
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true });
    if (!coupon) return res.status(404).json({ error: "Coupon not found." });
    res.json({ coupon });
  } catch (err) { next(err); }
});

router.delete("/coupons/:id", async (req, res, next) => {
  try {
    const deleted = await Coupon.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Coupon not found." });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

router.get("/reviews", async (_req, res, next) => {
  try { res.json({ reviews: await Review.find().sort({ createdAt: -1 }).limit(200).populate("user", "name email").lean() }); } catch (err) { next(err); }
});

router.patch("/reviews/:id", async (req, res, next) => {
  try { const review = await Review.findByIdAndUpdate(req.params.id, { $set: { status: req.body?.status } }, { new: true, runValidators: true }); if (!review) return res.status(404).json({ error: "Review not found." }); res.json({ review }); } catch (err) { next(err); }
});

router.delete("/reviews/:id", async (req, res, next) => {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Review not found." });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

router.get("/support", async (_req, res, next) => {
  try { res.json({ tickets: await SupportTicket.find().sort({ createdAt: -1 }).limit(200).populate("user", "name email").lean() }); } catch (err) { next(err); }
});

router.patch("/support/:id", async (req, res, next) => {
  try {
    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body?.status } },
      { new: true, runValidators: true },
    ).populate("user", "name email");
    if (!ticket) return res.status(404).json({ error: "Ticket not found." });
    res.json({ ticket });
  } catch (err) { next(err); }
});

router.get("/inventory/history", async (_req, res, next) => {
  try { res.json({ transactions: await InventoryTxn.find().sort({ createdAt: -1 }).limit(300).populate("actor", "name email").lean() }); } catch (err) { next(err); }
});

router.patch("/inventory/:id", async (req, res, next) => {
  try {
    const delta = Math.trunc(Number(req.body?.delta)); const reason = String(req.body?.reason || "Manual stock adjustment").trim();
    if (!Number.isFinite(delta) || delta === 0) return res.status(400).json({ error: "A non-zero stock delta is required." });
    const product = await Product.findOneAndUpdate({ id: Number(req.params.id), ...(delta < 0 ? { stockCount: { $gte: Math.abs(delta) } } : {}) }, { $inc: { stockCount: delta } }, { new: true });
    if (!product) return res.status(409).json({ error: "Product not found or insufficient stock." });
    await InventoryTxn.create({ productId: product.id, delta, reason, actor: req.user._id });
    res.json({ product });
  } catch (err) { next(err); }
});

export default router;
