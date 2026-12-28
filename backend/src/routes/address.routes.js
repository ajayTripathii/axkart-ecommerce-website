import { Router } from "express";
import Address from "../models/Address.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function serializeAddress(doc) {
  return {
    id: doc._id.toString(),
    type: doc.type,
    name: doc.name,
    phone: doc.phone,
    line: doc.line,
    city: doc.city,
    state: doc.state,
    pin: doc.pin,
    note: doc.note,
    primary: doc.primary,
  };
}

router.get("/", async (req, res, next) => {
  try {
    const list = await Address.find({ user: req.user._id }).sort({
      primary: -1,
      createdAt: -1,
    });
    res.json({ addresses: list.map(serializeAddress) });
  } catch (err) {
    next(err);
  }
});

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

router.post("/", async (req, res, next) => {
  try {
    const { type, name, phone, line, city, state, pin, note, primary } =
      req.body || {};
    const cleanPhone = normalizePhone(phone);
    if (!name || !cleanPhone || !line || !city || !state || !pin) {
      return res
        .status(400)
        .json({ error: "All required address fields must be provided." });
    }
    if (cleanPhone.length !== 10) {
      return res
        .status(400)
        .json({ error: "Please enter a valid 10-digit mobile number." });
    }
    if (primary) {
      await Address.updateMany(
        { user: req.user._id },
        { $set: { primary: false } },
      );
    }
    const created = await Address.create({
      user: req.user._id,
      type: type || "Home",
      name,
      phone: cleanPhone,
      line,
      city,
      state,
      pin,
      note: note || "",
      primary: Boolean(primary),
    });
    const list = await Address.find({ user: req.user._id }).sort({
      primary: -1,
      createdAt: -1,
    });
    res.status(201).json({
      address: serializeAddress(created),
      addresses: list.map(serializeAddress),
    });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/default", async (req, res, next) => {
  try {
    await Address.updateMany(
      { user: req.user._id },
      { $set: { primary: false } },
    );
    await Address.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { primary: true } },
    );
    const list = await Address.find({ user: req.user._id }).sort({
      primary: -1,
      createdAt: -1,
    });
    res.json({ addresses: list.map(serializeAddress) });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    const list = await Address.find({ user: req.user._id }).sort({
      primary: -1,
      createdAt: -1,
    });
    res.json({ addresses: list.map(serializeAddress) });
  } catch (err) {
    next(err);
  }
});

export default router;
