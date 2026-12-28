import { Router } from "express";
import Payment from "../models/Payment.js";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import RewardTxn from "../models/RewardTxn.js";
import Product from "../models/Product.js";
import InventoryTxn from "../models/InventoryTxn.js";
import { requireAuth } from "../middleware/auth.js";
import crypto from "node:crypto";
import Razorpay from "razorpay";

const router = Router();

router.post("/razorpay/webhook", async (req, res, next) => {
  try {
    const secret = process.env.PAYMENT_WEBHOOK_SECRET;
    if (!secret) return res.status(503).json({ error: "Razorpay webhook secret is not configured." });
    const signature = String(req.headers["x-razorpay-signature"] || "");
    const expected = crypto.createHmac("sha256", secret).update(req.rawBody || Buffer.from(JSON.stringify(req.body || {}))).digest("hex");
    const actual = Buffer.from(signature);
    if (actual.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(expected), actual)) return res.status(400).json({ error: "Invalid webhook signature." });

    const event = String(req.body?.event || "");
    const entity = req.body?.payload?.payment?.entity || req.body?.payload?.refund?.entity || {};
    const providerOrderId = String(entity.order_id || "");
    const providerPaymentId = String(entity.id || "");
    const payment = providerOrderId
      ? await Payment.findOne({ providerOrderId })
      : providerPaymentId ? await Payment.findOne({ providerPaymentId }) : null;
    if (!payment) return res.json({ received: true, matched: false });

    if (event === "payment.captured" || event === "order.paid") {
      payment.status = "paid";
      if (providerPaymentId) payment.providerPaymentId = providerPaymentId;
      await payment.save();
      const paidOrder = await Order.findByIdAndUpdate(
        payment.order,
        { $set: { paymentStatus: "paid", status: "Confirmed" } },
        { new: true },
      );
      if (paidOrder) {
        const orderedIds = new Set(paidOrder.items.map((i) => Number(i.id)));
        const cart = await Cart.findOne({ user: paidOrder.user });
        if (cart) {
          cart.items = cart.items.filter((i) => !orderedIds.has(i.id));
          await cart.save();
        }
      }
    } else if (event === "payment.failed") {
      payment.status = "failed";
      payment.failureReason = String(entity.description || entity.error_description || entity.error_reason || "").replace(/[<>\r\n\t]/g, " ").slice(0, 240);
      if (providerPaymentId) payment.providerPaymentId = providerPaymentId;
      await payment.save();
      const failedOrder = await Order.findById(payment.order);
      if (failedOrder) {
        failedOrder.paymentStatus = "failed";
        failedOrder.status = "Cancelled";
        failedOrder.deliveryText = "Cancelled because payment failed";
        if (!failedOrder.inventoryRestored) {
          await Promise.all(failedOrder.items.map((item) => Product.updateOne({ id: item.id }, { $inc: { stockCount: item.qty } })));
          await InventoryTxn.insertMany(failedOrder.items.map((item) => ({ productId: item.id, delta: item.qty, reason: "Payment failed (webhook)", orderId: failedOrder.orderId, actor: failedOrder.user })));
          failedOrder.inventoryRestored = true;
        }
        await failedOrder.save();
      }
    } else if (event.startsWith("refund.")) {
      payment.status = "refunded";
      await payment.save();
      await Order.findByIdAndUpdate(payment.order, { $set: { paymentStatus: "refunded", status: "Returned & Refunded" } });
    }
    res.json({ received: true, matched: true });
  } catch (err) { next(err); }
});

router.use(requireAuth);

router.post("/razorpay/order", async (req, res) => {
  if (!["test", "live"].includes(process.env.PAYMENT_MODE) || !process.env.PAYMENT_KEY_ID || !process.env.PAYMENT_KEY_SECRET) return res.status(503).json({ error: "Razorpay payments are not enabled. Configure PAYMENT_MODE=test or live with valid Razorpay credentials." });
  const order = await Order.findOne({ orderId: req.body?.orderId, user: req.user._id });
  if (!order) return res.status(404).json({ error: "Order not found." });
  const razorpay = new Razorpay({ key_id: process.env.PAYMENT_KEY_ID, key_secret: process.env.PAYMENT_KEY_SECRET });
  const providerOrder = await razorpay.orders.create({ amount: Math.round(order.payable * 100), currency: "INR", receipt: order.orderId, notes: { axkartOrderId: order.orderId } });
  await Payment.create({ order: order._id, user: req.user._id, provider: "razorpay", providerOrderId: providerOrder.id, amount: order.payable, status: "created" });
  res.status(201).json({ keyId: process.env.PAYMENT_KEY_ID, providerOrder });
});

router.post("/razorpay/verify", async (req, res, next) => {
  try {
    if (!["test", "live"].includes(process.env.PAYMENT_MODE) || !process.env.PAYMENT_KEY_SECRET) return res.status(503).json({ error: "Razorpay payments are not enabled." });
    const { razorpay_order_id: providerOrderId, razorpay_payment_id: providerPaymentId, razorpay_signature: signature } = req.body || {};
    const expected = crypto.createHmac("sha256", process.env.PAYMENT_KEY_SECRET).update(`${providerOrderId}|${providerPaymentId}`).digest("hex");
    const actual = Buffer.from(String(signature || ""));
    if (actual.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(expected), actual)) return res.status(400).json({ error: "Invalid payment signature." });
    const payment = await Payment.findOne({ providerOrderId, user: req.user._id });
    if (!payment) return res.status(404).json({ error: "Payment record not found." });
    if (payment.status === "paid") return res.json({ payment });
    payment.providerPaymentId = providerPaymentId;
    payment.status = "paid";
    await payment.save();

    const order = await Order.findById(payment.order);
    if (!order) return res.status(404).json({ error: "Order not found." });
    const rewardPointsUsed = Math.min(Number(req.user.rewardPoints || 0), Math.max(0, Number(order.rewardOff || 0) * 10));
    const earnedPoints = Math.floor(Number(order.payable || 0) / 100);
    req.user.walletCredit = Math.max(0, Number(req.user.walletCredit || 0) - Number(order.walletOff || 0));
    req.user.rewardPoints = Math.max(0, Number(req.user.rewardPoints || 0) - rewardPointsUsed + earnedPoints);
    await req.user.save();
    order.paymentStatus = "paid";
    order.status = "Confirmed";
    await order.save();

    const orderedIds = new Set(order.items.map((i) => Number(i.id)));
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = cart.items.filter((i) => !orderedIds.has(i.id));
      await cart.save();
    }
    if (earnedPoints > 0) {
      await RewardTxn.create({
        user: req.user._id,
        date: new Date().toLocaleString("en-IN"),
        title: "Shopping Reward",
        sub: "Earned on order purchase",
        delta: `+${earnedPoints} pts`,
        positive: true,
        ref: order.orderId,
        status: "Completed",
      });
    }
    res.json({ payment });
  } catch (err) { next(err); }
});

router.post("/razorpay/fail", async (req, res, next) => {
  try {
    const providerOrderId = String(req.body?.razorpay_order_id || "");
    if (!providerOrderId) return res.status(400).json({ error: "Razorpay order id is required." });
    const requestedStatus = req.body?.status === "cancelled" ? "cancelled" : "failed";
    const payment = await Payment.findOneAndUpdate(
      { providerOrderId, user: req.user._id, status: { $ne: "paid" } },
      { $set: { status: requestedStatus, failureReason: String(req.body?.reason || "").replace(/[<>\r\n\t]/g, " ").slice(0, 240) } },
      { new: true },
    );
    if (!payment) return res.status(404).json({ error: "Payment record not found." });
    const order = await Order.findById(payment.order);
    if (order && !order.inventoryRestored) {
      await Promise.all(order.items.map((item) => Product.updateOne({ id: item.id }, { $inc: { stockCount: item.qty } })));
      await InventoryTxn.insertMany(order.items.map((item) => ({ productId: item.id, delta: item.qty, reason: "Payment cancelled", orderId: order.orderId, actor: req.user._id })));
      order.inventoryRestored = true;
      order.status = "Cancelled";
      order.deliveryText = "Cancelled because payment was not completed";
    }
    if (order) {
      order.paymentStatus = requestedStatus;
      await order.save();
    }
    res.json({ payment });
  } catch (err) { next(err); }
});

router.get("/:orderId", async (req, res, next) => {
  try { const order = await Order.findOne({ orderId: req.params.orderId, user: req.user._id }); if (!order) return res.status(404).json({ error: "Order not found." }); res.json({ payments: await Payment.find({ order: order._id }).sort({ createdAt: -1 }).lean() }); } catch (err) { next(err); }
});

export default router;
