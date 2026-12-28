import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Cart from "../models/Cart.js";
import RewardTxn from "../models/RewardTxn.js";
import { requireAuth, signToken, signRefreshToken, saveRefreshToken } from "../middleware/auth.js";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import RefreshToken from "../models/RefreshToken.js";
import OtpChallenge from "../models/OtpChallenge.js";

const router = Router();

function normalizeIndianPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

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

router.post("/register", async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const phone = normalizeIndianPhone(req.body?.phone);
    const password = String(req.body?.password || "");

    if (!name) {
      return res.status(400).json({ error: "Please enter your full name." });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res
        .status(400)
        .json({ error: "Please enter a valid email address." });
    }
    if (phone.length !== 10) {
      return res
        .status(400)
        .json({ error: "Mobile number must be exactly 10 digits." });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters." });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({
        error: "An account with this email already exists. Please login.",
      });
    }
    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(409).json({
        error:
          "An account with this mobile number already exists. Please login.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      phone,
      passwordHash,
      rewardPoints: 100,
      walletCredit: 50,
    });

    await Cart.create({ user: user._id, items: [], wishlist: [] });
    await RewardTxn.create({
      user: user._id,
      date: formatDate(),
      title: "Welcome Bonus",
      sub: "New AXKART member reward",
      delta: "+100 pts",
      positive: true,
      ref: `WEL-${user._id.toString().slice(-6).toUpperCase()}`,
      status: "Completed",
    });

    const token = signToken(user);
    const refreshToken = signRefreshToken(user);
    await saveRefreshToken(user, refreshToken);
    res.status(201).json({ token, refreshToken, user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const id = String(req.body?.identifier || "")
      .trim()
      .toLowerCase();
    const password = String(req.body?.password || "");
    const phone = normalizeIndianPhone(id);

    const query =
      phone.length === 10
        ? { $or: [{ email: id }, { phone }] }
        : { email: id };

    const user = await User.findOne(query);
    if (!user) {
      return res.status(401).json({
        error:
          "No account found with this email / mobile. Please create one.",
      });
    }
    if (user.isActive === false) return res.status(403).json({ error: "This account is inactive." });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res
        .status(401)
        .json({ error: "Incorrect password. Please try again." });
    }

    const token = signToken(user);
    const refreshToken = signRefreshToken(user);
    await saveRefreshToken(user, refreshToken);
    res.json({ token, refreshToken, user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const raw = String(req.body?.refreshToken || "");
    if (!raw || !process.env.JWT_REFRESH_SECRET) return res.status(401).json({ error: "Refresh token is not configured or missing." });
    const payload = jwt.verify(raw, process.env.JWT_REFRESH_SECRET);
    if (payload.type !== "refresh") return res.status(401).json({ error: "Invalid refresh token." });
    const hash = crypto.createHash("sha256").update(raw).digest("hex");
    const stored = await RefreshToken.findOne({ tokenHash: hash, user: payload.sub });
    if (!stored) return res.status(401).json({ error: "Refresh token revoked or expired." });
    const user = await User.findById(payload.sub);
    if (!user || user.isActive === false) return res.status(401).json({ error: "User account unavailable." });
    await stored.deleteOne();
    const token = signToken(user); const refreshToken = signRefreshToken(user); await saveRefreshToken(user, refreshToken);
    res.json({ token, refreshToken, user: user.toSafeJSON() });
  } catch (err) { next(err); }
});

router.post("/logout", async (req, res, next) => {
  try { const raw = String(req.body?.refreshToken || ""); if (raw) await RefreshToken.deleteOne({ tokenHash: crypto.createHash("sha256").update(raw).digest("hex") }); res.json({ ok: true }); } catch (err) { next(err); }
});

router.get("/me", requireAuth, async (req, res) => {
  res.json({ user: req.user.toSafeJSON() });
});

router.put("/profile", requireAuth, async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const language = String(req.body?.language || "").trim();

    if (name) req.user.name = name;
    if (email && /^\S+@\S+\.\S+$/.test(email)) {
      const existing = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (existing) return res.status(409).json({ error: "That email is already in use." });
      req.user.email = email;
    }
    if (language) req.user.language = language;

    await req.user.save();
    res.json({ user: req.user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

router.put("/password", requireAuth, async (req, res, next) => {
  try {
    const currentPassword = String(req.body?.currentPassword || "");
    const newPassword = String(req.body?.newPassword || "");
    if (newPassword.length < 8) return res.status(400).json({ error: "New password must be at least 8 characters." });
    if (!(await bcrypt.compare(currentPassword, req.user.passwordHash))) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }
    req.user.passwordHash = await bcrypt.hash(newPassword, 10);
    await req.user.save();
    await RefreshToken.deleteMany({ user: req.user._id });
    res.json({ ok: true, message: "Password updated. Other refresh sessions were revoked." });
  } catch (err) { next(err); }
});

router.post("/reset-password", async (req, res, next) => {
  try {
    const channel = req.body?.channel === "sms" ? "sms" : "email";
    const destination =
      channel === "email"
        ? String(req.body?.email || "").trim().toLowerCase()
        : (() => {
            const digits = String(req.body?.phone || "").replace(/\D/g, "");
            return digits.length === 12 && digits.startsWith("91") ? digits : `91${digits.slice(-10)}`;
          })();
    const code = String(req.body?.otp || "").trim();
    const newPassword = String(req.body?.newPassword || "");

    if (!/^\d{6}$/.test(code)) {
      return res.status(400).json({ error: "Enter the 6-digit OTP." });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: "New password must be at least 6 characters." });
    }

    const challenge = await OtpChallenge.findOne({
      destination,
      channel,
      consumedAt: null,
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    if (!challenge) {
      return res.status(400).json({ error: "OTP expired or not found. Request a new OTP." });
    }
    if (challenge.attempts >= 5) {
      return res.status(429).json({ error: "Too many incorrect attempts. Request a new OTP." });
    }

    const codeHash = crypto.createHash("sha256").update(code).digest("hex");
    if (challenge.codeHash !== codeHash) {
      challenge.attempts += 1;
      await challenge.save();
      return res.status(400).json({ error: "Incorrect OTP." });
    }

    const user = await User.findOne(
      channel === "email" ? { email: destination } : { phone: destination.slice(2) },
    );
    if (!user || user.isActive === false) {
      return res.status(404).json({ error: "Account not found or inactive." });
    }

    challenge.consumedAt = new Date();
    await challenge.save();

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    await RefreshToken.deleteMany({ user: user._id });

    res.json({ ok: true, message: "Password reset successful. Please login with your new password." });
  } catch (err) {
    next(err);
  }
});

export default router;
