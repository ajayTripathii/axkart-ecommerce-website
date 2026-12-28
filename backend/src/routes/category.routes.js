import { Router } from "express";
import Category from "../models/Category.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try { res.json({ categories: await Category.find({ isActive: true }).sort({ sortOrder: 1, name: 1 }).lean() }); } catch (err) { next(err); }
});

router.post("/", requireAuth, requireRole("admin", "super_admin", "staff"), async (req, res, next) => {
  try {
    const { name, slug, description = "", image = "", parent = null, sortOrder = 0 } = req.body || {};
    if (!name || !slug) return res.status(400).json({ error: "name and slug are required." });
    const category = await Category.create({ name, slug, description, image, parent, sortOrder });
    res.status(201).json({ category });
  } catch (err) { next(err); }
});

router.patch("/:id", requireAuth, requireRole("admin", "super_admin", "staff"), async (req, res, next) => {
  try { const category = await Category.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true }); if (!category) return res.status(404).json({ error: "Category not found." }); res.json({ category }); } catch (err) { next(err); }
});

router.delete("/:id", requireAuth, requireRole("admin", "super_admin", "staff"), async (req, res, next) => {
  try { const category = await Category.findByIdAndUpdate(req.params.id, { $set: { isActive: false } }, { new: true }); if (!category) return res.status(404).json({ error: "Category not found." }); res.json({ category }); } catch (err) { next(err); }
});

export default router;
