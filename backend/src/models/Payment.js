import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  provider: { type: String, enum: ["razorpay", "cod"], required: true },
  providerOrderId: { type: String, default: "", index: true },
  providerPaymentId: { type: String, default: "" },
  amount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ["created", "pending", "paid", "failed", "cancelled", "refunded"], default: "created", index: true },
  failureReason: { type: String, default: "" },
}, { timestamps: true });
export default mongoose.model("Payment", paymentSchema);
