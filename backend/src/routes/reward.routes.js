import { Router } from "express";
import RewardTxn from "../models/RewardTxn.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function formatDate(d = new Date()) {
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

router.get("/", async (req, res, next) => {
  try {
    const transactions = await RewardTxn.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    res.json({
      rewardPoints: req.user.rewardPoints || 0,
      walletCredit: req.user.walletCredit || 0,
      transactions,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/redeem", async (req, res, next) => {
  try {
    const points = Math.floor(Number(req.body?.points) || 0);
    if (points < 50 || points % 50 !== 0) {
      return res
        .status(400)
        .json({ error: "Redeem points in multiples of 50 (minimum 50 pts)." });
    }
    if ((req.user.rewardPoints || 0) < points) {
      return res.status(400).json({ error: "Insufficient reward points." });
    }

    const creditAmount = points / 10;
    req.user.rewardPoints -= points;
    req.user.walletCredit = (req.user.walletCredit || 0) + creditAmount;
    await req.user.save();

    const txn = await RewardTxn.create({
      user: req.user._id,
      date: formatDate(),
      title: "Reward Redemption",
      sub: `Converted ${points} pts to ₹${creditAmount} AXKART Credit`,
      delta: `-${points} pts`,
      positive: false,
      ref: `RDM-${Date.now().toString().slice(-6)}`,
      status: "Completed",
    });

    res.json({
      rewardPoints: req.user.rewardPoints,
      walletCredit: req.user.walletCredit,
      transaction: txn,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
