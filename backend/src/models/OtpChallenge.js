import mongoose from "mongoose";

const schema = new mongoose.Schema({
  destination: { type: String, required: true, index: true },
  channel: { type: String, enum: ["email", "sms"], required: true },
  purpose: { type: String, enum: ["login", "verify"], default: "login" },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, expires: 0 },
  consumedAt: { type: Date, default: null },
}, { timestamps: true });

schema.index({ destination: 1, channel: 1, createdAt: -1 });
export default mongoose.model("OtpChallenge", schema);
