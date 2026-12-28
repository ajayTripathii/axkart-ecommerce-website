import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = String(process.env.ADMIN_PASSWORD || "");
const name = String(process.env.ADMIN_NAME || "AXKART Administrator").trim();
const phone = String(process.env.ADMIN_PHONE || "").replace(/\D/g, "");

if (!email || password.length < 12 || phone.length !== 10) {
  throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD (12+ chars), and ADMIN_PHONE before bootstrapping an admin.");
}

await connectDB();
const passwordHash = await bcrypt.hash(password, 12);
const user = await User.findOneAndUpdate(
  { email },
  { $set: { name, email, phone, passwordHash, role: "super_admin", isActive: true } },
  { upsert: true, new: true, setDefaultsOnInsert: true },
);
console.log(`[bootstrap] Admin ready: ${user.email}`);
process.exit(0);
