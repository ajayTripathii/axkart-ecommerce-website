import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: { type: String, default: "Home" },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    line: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pin: { type: String, required: true, trim: true },
    note: { type: String, default: "" },
    primary: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Address", addressSchema);
