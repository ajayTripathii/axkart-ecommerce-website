import mongoose from "mongoose";

const rewardTxnSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    date: { type: String, required: true },
    title: { type: String, required: true },
    sub: { type: String, default: "" },
    delta: { type: String, required: true },
    positive: { type: Boolean, default: true },
    ref: { type: String, default: "" },
    status: { type: String, default: "Completed" },
  },
  { timestamps: true },
);

export default mongoose.model("RewardTxn", rewardTxnSchema);
