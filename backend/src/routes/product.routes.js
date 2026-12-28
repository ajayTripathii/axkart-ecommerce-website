import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { cat, q, brand, sort, limit, page } = req.query;
    const filter = { isVisible: { $ne: false } };
    if (cat && cat !== "all") {
      filter.cat = String(cat).toLowerCase();
    }
    if (brand) {
      filter.brand = new RegExp(String(brand).trim(), "i");
    }
    if (q && String(q).trim()) {
      const rx = new RegExp(String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: rx }, { brand: rx }, { specs: rx }, { cat: rx }];
    }

    let sortSpec = { id: 1 };
    if (sort === "price_asc") sortSpec = { price: 1 };
    else if (sort === "price_desc") sortSpec = { price: -1 };
    else if (sort === "rating") sortSpec = { rating: -1 };

    const max = Math.min(Number(limit) || 40, 100);
    const currentPage = Math.max(Number(page) || 1, 1);
    const products = await Product.find(filter)
      .sort(sortSpec)
      .skip((currentPage - 1) * max)
      .limit(max)
      .lean();
    const total = await Product.countDocuments(filter);
    res.json({ products, page: currentPage, limit: max, total, pages: Math.ceil(total / max) });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: "Invalid product ID." });
    }
    const product = await Product.findOne({ id }).lean();
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.json({ product });
  } catch (err) {
    next(err);
  }
});

export default router;
