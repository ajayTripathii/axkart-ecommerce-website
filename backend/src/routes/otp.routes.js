import { Router } from "express";
import crypto from "node:crypto";
import OtpChallenge from "../models/OtpChallenge.js";
import User from "../models/User.js";
import { signToken, signRefreshToken, saveRefreshToken } from "../middleware/auth.js";

const router = Router();
const hashCode = (code) => crypto.createHash("sha256").update(code).digest("hex");
const normalizePhone = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits : `91${digits.slice(-10)}`;
};

async function deliverEmail(destination, code) {
  if (process.env.RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "AXKART <onboarding@resend.dev>",
        to: [destination],
        subject: "Your AXKART login OTP",
        html: `<p>Your AXKART verification code is <strong>${code}</strong>.</p><p>It expires in 5 minutes. Do not share it.</p>`,
      }),
    });
    if (!response.ok) throw new Error("Email provider rejected the OTP delivery.");
    return;
  }
  if (process.env.OTP_TEST_MODE === "true") return;
  throw Object.assign(new Error("Email delivery is not configured. Add RESEND_API_KEY and EMAIL_FROM."), { status: 503 });
}

async function deliverSms(destination, code) {
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) {
    const response = await fetch(`https://control.msg91.com/api/v5/otp?template_id=${encodeURIComponent(process.env.MSG91_TEMPLATE_ID)}&mobile=${encodeURIComponent(destination)}&authkey=${encodeURIComponent(process.env.MSG91_AUTH_KEY)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", authkey: process.env.MSG91_AUTH_KEY },
      body: JSON.stringify({ OTP: code }),
    });
    if (!response.ok) throw new Error("SMS provider rejected the OTP delivery.");
    return;
  }
  if (process.env.OTP_TEST_MODE === "true") return;
  throw Object.assign(new Error("SMS delivery is not configured. Add MSG91_AUTH_KEY and MSG91_TEMPLATE_ID."), { status: 503 });
}

router.post("/:channel/send", async (req, res, next) => {
  try {
    const channel = req.params.channel;
    if (!["email", "sms"].includes(channel)) return res.status(404).json({ error: "Unsupported OTP channel." });
    const destination = channel === "email"
      ? String(req.body?.email || "").trim().toLowerCase()
      : normalizePhone(req.body?.phone);
    if (channel === "email" && !/^\S+@\S+\.\S+$/.test(destination)) return res.status(400).json({ error: "Enter a valid email address." });
    if (channel === "sms" && !/^91\d{10}$/.test(destination)) return res.status(400).json({ error: "Enter a valid 10-digit Indian mobile number." });
    const user = await User.findOne(channel === "email" ? { email: destination } : { phone: destination.slice(2) });
    if (!user || user.isActive === false) return res.status(404).json({ error: "No active AXKART account found for this destination." });
    const recent = await OtpChallenge.findOne({ destination, channel, createdAt: { $gt: new Date(Date.now() - 60_000) }, consumedAt: null });
    if (recent) return res.status(429).json({ error: "Please wait 60 seconds before requesting another OTP." });
    const code = String(crypto.randomInt(100000, 1000000));
    await OtpChallenge.deleteMany({ destination, channel });
    await OtpChallenge.create({ destination, channel, codeHash: hashCode(code), expiresAt: new Date(Date.now() + 5 * 60_000) });
    if (channel === "email") await deliverEmail(destination, code);
    else await deliverSms(destination, code);
    const hasDeliveryProvider = channel === "email"
      ? Boolean(process.env.RESEND_API_KEY)
      : Boolean(process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID);
    const exposeTestCode = process.env.OTP_TEST_MODE === "true" && !hasDeliveryProvider;
    res.json({ ok: true, message: `OTP sent to your ${channel}.`, ...(exposeTestCode ? { testOtp: code } : {}) });
  } catch (err) { next(err); }
});

router.post("/:channel/verify", async (req, res, next) => {
  try {
    const channel = req.params.channel;
    if (!["email", "sms"].includes(channel)) return res.status(404).json({ error: "Unsupported OTP channel." });
    const destination = channel === "email"
      ? String(req.body?.email || "").trim().toLowerCase()
      : normalizePhone(req.body?.phone);
    const code = String(req.body?.otp || "").trim();
    if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: "Enter the 6-digit OTP." });
    const challenge = await OtpChallenge.findOne({ destination, channel, consumedAt: null, expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 });
    if (!challenge) return res.status(400).json({ error: "OTP expired or not found. Request a new OTP." });
    if (challenge.attempts >= 5) return res.status(429).json({ error: "Too many incorrect attempts. Request a new OTP." });
    if (challenge.codeHash !== hashCode(code)) {
      challenge.attempts += 1;
      await challenge.save();
      return res.status(400).json({ error: "Incorrect OTP." });
    }
    challenge.consumedAt = new Date();
    await challenge.save();
    const user = await User.findOne(channel === "email" ? { email: destination } : { phone: destination.slice(2) });
    if (!user || user.isActive === false) return res.status(404).json({ error: "Account not found or inactive." });
    const token = signToken(user);
    const refreshToken = signRefreshToken(user);
    await saveRefreshToken(user, refreshToken);
    res.json({ token, refreshToken, user: user.toSafeJSON() });
  } catch (err) { next(err); }
});

export default router;
