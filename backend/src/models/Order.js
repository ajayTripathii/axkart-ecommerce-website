import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    mrp: { type: Number, default: 0 },
    off: { type: String, default: "" },
    visual: { type: String, default: "" },
    specs: { type: String, default: "" },
    seller: { type: String, default: "AXKART Official" },
    selectedColor: { type: String },
    selectedSize: { type: String },
    qty: { type: Number, default: 1, min: 1 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true, index: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: { type: [orderItemSchema], required: true },
    address: { type: mongoose.Schema.Types.Mixed, required: true },
    deliveryOption: {
      type: String,
      enum: ["standard", "express"],
      default: "standard",
    },
    paymentMethod: {
      type: String,
      enum: ["upi", "card", "net", "cod"],
      default: "upi",
    },
    subtotal: { type: Number, required: true },
    mrpTotal: { type: Number, required: true },
    couponOff: { type: Number, default: 0 },
    walletOff: { type: Number, default: 0 },
    rewardOff: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    platformFee: { type: Number, default: 19 },
    payable: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        "Pending Payment",
        "Confirmed",
        "Processing",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
        "Returned & Refunded",
      ],
      default: "Confirmed",
    },
    date: { type: String, default: "" },
    deliveryText: { type: String, default: "" },
    inventoryRestored: { type: Boolean, default: false },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "cancelled", "refunded"], default: "pending" },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
