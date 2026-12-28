import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    brand: { type: String, default: "" },
    cat: { type: String, default: "" },
    price: { type: Number, required: true },
    mrp: { type: Number, default: 0 },
    off: { type: String, default: "" },
    visual: { type: String, default: "" },
    specs: { type: String, default: "" },
    seller: { type: String, default: "" },
    stock: { type: String, default: "in" },
    stockCount: { type: Number, default: 0 },
    selectedColor: { type: String },
    selectedSize: { type: String },
    colorImg: { type: String },
    colorFilter: { type: String },
    colorTint: { type: String },
    qty: { type: Number, default: 1, min: 1 },
    selected: { type: Boolean, default: true },
  },
  { _id: false },
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: { type: [cartItemSchema], default: [] },
    savedForLater: { type: [cartItemSchema], default: [] },
    wishlist: { type: [mongoose.Schema.Types.Mixed], default: [] },
    recentlyViewed: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

export default mongoose.model("Cart", cartSchema);
