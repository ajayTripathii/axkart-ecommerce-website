import { Router } from "express";
import Coupon from "../models/Coupon.js";
import Review from "../models/Review.js";
import Notification from "../models/Notification.js";
import SupportTicket from "../models/SupportTicket.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.post("/coupons/validate", requireAuth, async (req, res, next) => {
  try {
    const code = String(req.body?.code || "").trim().toUpperCase();
    const subtotal = Math.max(0, Number(req.body?.subtotal) || 0);
    const coupon = await Coupon.findOne({ code, isActive: true });
    if (!coupon || (coupon.expiresAt && coupon.expiresAt < new Date()) || (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) || subtotal < coupon.minOrder) return res.status(400).json({ error: "Coupon is invalid or not applicable." });
    let discount = coupon.type === "percentage" ? subtotal * coupon.value / 100 : coupon.value;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    res.json({ code: coupon.code, discount: Math.floor(Math.min(discount, subtotal)) });
  } catch (err) { next(err); }
});

router.get("/reviews/:productId", async (req, res, next) => {
  try { res.json({ reviews: await Review.find({ productId: Number(req.params.productId), status: "approved" }).sort({ createdAt: -1 }).populate("user", "name").lean() }); } catch (err) { next(err); }
});

router.post("/reviews", requireAuth, async (req, res, next) => {
  try {
    const productId = Number(req.body?.productId); const rating = Number(req.body?.rating); const body = String(req.body?.body || "").trim();
    if (!Number.isInteger(productId) || rating < 1 || rating > 5 || !body) return res.status(400).json({ error: "productId, rating and review text are required." });
    const review = await Review.create({ productId, rating, body, user: req.user._id });
    res.status(201).json({ review });
  } catch (err) { next(err); }
});

router.get("/notifications", requireAuth, async (req, res, next) => {
  try { res.json({ notifications: await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100).lean() }); } catch (err) { next(err); }
});

router.patch("/notifications/:id/read", requireAuth, async (req, res, next) => {
  try { const notification = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { $set: { readAt: new Date() } }, { new: true }); if (!notification) return res.status(404).json({ error: "Notification not found." }); res.json({ notification }); } catch (err) { next(err); }
});

router.post("/support", requireAuth, async (req, res, next) => {
  try { const subject = String(req.body?.subject || "").trim(); const message = String(req.body?.message || "").trim(); if (!subject || !message) return res.status(400).json({ error: "Subject and message are required." }); const ticket = await SupportTicket.create({ user: req.user._id, subject, message }); res.status(201).json({ ticket }); } catch (err) { next(err); }
});

router.get("/support", requireAuth, async (req, res, next) => {
  try { const filter = ["admin", "super_admin", "staff"].includes(req.user.role) ? {} : { user: req.user._id }; res.json({ tickets: await SupportTicket.find(filter).sort({ createdAt: -1 }).populate("user", "name email").lean() }); } catch (err) { next(err); }
});

router.patch("/support/:id", requireAuth, requireRole("admin", "super_admin", "staff"), async (req, res, next) => {
  try { const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, { $set: { status: req.body?.status } }, { new: true, runValidators: true }); if (!ticket) return res.status(404).json({ error: "Ticket not found." }); res.json({ ticket }); } catch (err) { next(err); }
});

export default router;
