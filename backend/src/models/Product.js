import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "", trim: true },
    cat: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, required: true, min: 0 },
    off: { type: String, default: "" },
    rating: { type: Number, default: 4.3 },
    reviewsText: { type: String, default: "1K" },
    visual: { type: String, default: "headphones" },
    colorHex: { type: String, default: "#1e293b" },
    stock: { type: String, default: "in" },
    stockCount: { type: Number, default: 0, min: 0 },
    sku: { type: String, trim: true, sparse: true },
    images: { type: [String], default: [] },
    variants: { type: [mongoose.Schema.Types.Mixed], default: [] },
    isVisible: { type: Boolean, default: true, index: true },
    featured: { type: Boolean, default: false, index: true },
    specs: { type: String, default: "" },
    seller: { type: String, default: "AXKART Official" },
  },
  { timestamps: true },
);

productSchema.index({ cat: 1, isVisible: 1, price: 1 });
productSchema.index({ name: "text", brand: "text", specs: "text" });

export default mongoose.model("Product", productSchema);
