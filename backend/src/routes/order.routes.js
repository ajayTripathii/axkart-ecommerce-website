import { Router } from "express";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import RewardTxn from "../models/RewardTxn.js";
import Product from "../models/Product.js";
import Notification from "../models/Notification.js";
import InventoryTxn from "../models/InventoryTxn.js";
import Payment from "../models/Payment.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function formatDate(d = new Date()) {
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function generateOrderId() {
  const num = Math.floor(10000000 + Math.random() * 90000000);
  return `AXK${num}`;
}

router.get("/", async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

router.get("/:orderId", async (req, res, next) => {
  try {
    const order = await Order.findOne({
      orderId: req.params.orderId,
      user: req.user._id,
    }).lean();
    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const {
      items = [],
      address = {},
      deliveryOption = "standard",
      paymentMethod = "upi",
      useWallet = false,
      useRewards = false,
      couponCode = "AX200",
    } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ error: "Cannot place an order with no items." });
    }

    if (
      paymentMethod !== "cod" &&
      (!["test", "live"].includes(process.env.PAYMENT_MODE) ||
        !process.env.PAYMENT_KEY_ID ||
        !process.env.PAYMENT_KEY_SECRET)
    ) {
      return res.status(503).json({
        error: "Online payments are not configured yet. Add Razorpay credentials or choose Cash on Delivery.",
      });
    }

    const productIds = [...new Set(items.map((item) => Number(item?.id)).filter(Number.isFinite))];
    const products = await Product.find({ id: { $in: productIds }, isVisible: { $ne: false } }).lean();
    const productsById = new Map(products.map((product) => [product.id, product]));
    if (products.length !== productIds.length) return res.status(409).json({ error: "One or more products are no longer available." });
    const lines = items.map((item) => {
      const product = productsById.get(Number(item.id));
      const qty = Math.max(1, Math.min(99, Math.floor(Number(item.qty) || 1)));
      if (product.stock === "out" || (product.stockCount > 0 && product.stockCount < qty)) throw Object.assign(new Error(`${product.name} is out of stock.`), { status: 409 });
      return { item, product, qty };
    });
    const subtotal = lines.reduce((s, { product, qty }) => s + Number(product.price || 0) * qty, 0);
    const mrpTotal = lines.reduce((s, { product, qty }) => s + Number(product.mrp || product.price || 0) * qty, 0);
    const couponOff = couponCode === "AX200" && subtotal >= 500 ? 200 : 0;
    const deliveryFee = deliveryOption === "express" ? 79 : 0;
    const platformFee = 19;

    const walletOff = useWallet
      ? Math.min(req.user.walletCredit || 0, subtotal)
      : 0;
    const rewardPointsUsed = useRewards
      ? Math.min(req.user.rewardPoints || 0, 450)
      : 0;
    const rewardOff = Math.floor(rewardPointsUsed / 10);

    const payable = Math.max(
      0,
      subtotal - couponOff + deliveryFee + platformFee - walletOff - rewardOff,
    );

    const orderId = generateOrderId();
    const nowStr = formatDate();
    const deliveryText =
      deliveryOption === "express"
        ? "Expected Delivery: Within 1–2 days"
        : "Expected Delivery: Within 3–5 days";

    const order = await Order.create({
      orderId,
      user: req.user._id,
      items: lines.map(({ item, product, qty }) => ({
        id: product.id, name: product.name, price: product.price, mrp: product.mrp,
        off: product.off || "", visual: product.visual || "headphones", specs: product.specs || "",
        seller: product.seller || "AXKART Official", selectedColor: item.selectedColor,
        selectedSize: item.selectedSize, qty,
      })),
      address,
      deliveryOption,
      paymentMethod,
      subtotal,
      mrpTotal,
      couponOff,
      walletOff,
      rewardOff,
      deliveryFee,
      platformFee,
      payable,
      status: paymentMethod === "cod" ? "Confirmed" : "Pending Payment",
      paymentStatus: paymentMethod === "cod" ? "pending" : "pending",
      date: nowStr,
      deliveryText,
    });

    if (paymentMethod === "cod") {
      await Payment.create({
        order: order._id,
        user: req.user._id,
        provider: "cod",
        amount: payable,
        status: "pending",
      });
    }

    // Deduct wallet/reward points and earn new points (1 pt per ₹100)
    const earnedPoints = Math.floor(payable / 100);
    if (paymentMethod === "cod") {
      req.user.walletCredit = Math.max(0, (req.user.walletCredit || 0) - walletOff);
      req.user.rewardPoints = Math.max(0, (req.user.rewardPoints || 0) - rewardPointsUsed + earnedPoints);
      await req.user.save();
    }

    await Promise.all(lines.filter(({ product }) => product.stockCount > 0).map(({ product, qty }) =>
      Product.updateOne({ id: product.id, stockCount: { $gte: qty } }, { $inc: { stockCount: -qty } }),
    ));
    await InventoryTxn.insertMany(lines.filter(({ product }) => product.stockCount > 0).map(({ product, qty }) => ({ productId: product.id, delta: -qty, reason: "Order placement", orderId, actor: req.user._id })));

    if (paymentMethod === "cod" && earnedPoints > 0) {
      await RewardTxn.create({
        user: req.user._id,
        date: nowStr,
        title: "Shopping Reward",
        sub: "Earned on order purchase",
        delta: `+${earnedPoints} pts`,
        positive: true,
        ref: orderId,
        status: "Completed",
      });
    }

    // Remove ordered items from user's cart immediately only for COD.
    // For online payments, cart items are removed after payment verification.
    if (paymentMethod === "cod") {
      const orderedIds = new Set(items.map((i) => Number(i.id)));
      const cart = await Cart.findOne({ user: req.user._id });
      if (cart) {
        cart.items = cart.items.filter((i) => !orderedIds.has(i.id));
        await cart.save();
      }
    }

    await Notification.create({ user: req.user._id, title: paymentMethod === "cod" ? "Order confirmed" : "Payment pending", body: paymentMethod === "cod" ? `Your order ${orderId} has been placed.` : `Complete payment for order ${orderId} to confirm it.`, type: "order" });
    req.app.get("io")?.to(`user:${req.user._id}`).emit("order:created", { orderId, status: order.status });
    req.app.get("io")?.to("admins").emit("order:created", { orderId, status: order.status });

    res.status(201).json({ order, user: req.user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

router.patch("/:orderId/cancel", async (req, res, next) => {
  try {
    const order = await Order.findOne({
      orderId: req.params.orderId,
      user: req.user._id,
    });
    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }
    if (["Delivered", "Cancelled", "Returned & Refunded"].includes(order.status)) {
      return res
        .status(400)
        .json({ error: `Order cannot be cancelled in ${order.status} state.` });
    }
    order.status = "Cancelled";
    order.deliveryText = `Cancelled on ${formatDate()}`;
    if (!order.inventoryRestored) {
      await Promise.all(order.items.map((item) => Product.updateOne({ id: item.id }, { $inc: { stockCount: item.qty } })));
      await InventoryTxn.insertMany(order.items.map((item) => ({ productId: item.id, delta: item.qty, reason: "Order cancellation", orderId: order.orderId, actor: req.user._id })));
      order.inventoryRestored = true;
    }
    await order.save();
    await Notification.create({ user: req.user._id, title: "Order cancelled", body: `Order ${order.orderId} was cancelled.`, type: "order" });
    req.app.get("io")?.to(`user:${req.user._id}`).emit("order:updated", { orderId: order.orderId, status: order.status });
    req.app.get("io")?.to("admins").emit("order:updated", { orderId: order.orderId, status: order.status });
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

export default router;
