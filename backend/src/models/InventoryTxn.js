import mongoose from "mongoose";

const inventoryTxnSchema = new mongoose.Schema({
  productId: { type: Number, required: true, index: true },
  delta: { type: Number, required: true },
  reason: { type: String, required: true, trim: true },
  orderId: { type: String, default: "", index: true },
  actor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

export default mongoose.model("InventoryTxn", inventoryTxnSchema);
