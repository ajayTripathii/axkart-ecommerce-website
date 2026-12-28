import jwt from "jsonwebtoken";
import User from "../models/User.js";
import crypto from "node:crypto";
import RefreshToken from "../models/RefreshToken.js";

const JWT_SECRET = process.env.JWT_SECRET;

export function signToken(user) {
  if (!JWT_SECRET) throw new Error("JWT_SECRET is not configured.");
  return jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

export function signRefreshToken(user) {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) return null;
  return jwt.sign({ sub: user._id.toString(), type: "refresh" }, secret, { expiresIn: "30d" });
}

export async function saveRefreshToken(user, rawToken) {
  if (!rawToken) return null;
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  return RefreshToken.create({ user: user._id, tokenHash, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) });
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
    if (!token) {
      return res.status(401).json({ error: "Authentication required." });
    }
    if (!JWT_SECRET) return res.status(500).json({ error: "Authentication is not configured." });
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.sub);
    if (!user || user.isActive === false) {
      return res.status(401).json({ error: "User account not found." });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired session token." });
  }
}

export async function optionalAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
    if (token) {
      const payload = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(payload.sub);
      if (user && user.isActive !== false) req.user = user;
    }
  } catch {
    // Ignore invalid optional token
  }
  next();
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Admin permission required." });
    }
    next();
  };
}
