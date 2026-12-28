import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  productId: { type: Number, required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  body: { type: String, required: true, trim: true, maxlength: 2000 },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
}, { timestamps: true });
reviewSchema.index({ productId: 1, user: 1 }, { unique: true });
export default mongoose.model("Review", reviewSchema);
