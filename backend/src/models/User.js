import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin", "super_admin", "staff"], default: "user" },
    isActive: { type: Boolean, default: true, index: true },
    rewardPoints: { type: Number, default: 450, min: 0 },
    walletCredit: { type: Number, default: 150, min: 0 },
    language: { type: String, default: "en" },
  },
  { timestamps: true },
);

userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    isActive: this.isActive,
    rewardPoints: this.rewardPoints,
    walletCredit: this.walletCredit,
    language: this.language,
  };
};

export default mongoose.model("User", userSchema);
