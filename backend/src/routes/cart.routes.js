import { Router } from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [],
      savedForLater: [],
      wishlist: [],
      recentlyViewed: [],
    });
  }
  return cart;
}

async function normalizeLines(lines = []) {
  const requested = Array.isArray(lines) ? lines : [];
  const ids = [...new Set(requested.map((item) => Number(item?.id)).filter(Number.isFinite))];
  const products = await Product.find({ id: { $in: ids }, isVisible: { $ne: false } }).lean();
  const byId = new Map(products.map((product) => [product.id, product]));
  return requested.flatMap((item) => {
    const product = byId.get(Number(item?.id));
    if (!product) return [];
    const qty = Math.max(1, Math.min(99, Math.floor(Number(item.qty) || 1)));
    return [{
      id: product.id, name: product.name, brand: product.brand, cat: product.cat,
      price: product.price, mrp: product.mrp, off: product.off, visual: product.visual,
      specs: product.specs, seller: product.seller,
      stock: product.stock || "in",
      stockCount: product.stockCount ?? 0,
      qty,
      selected: product.stock === "out" ? false : item.selected !== false,
      selectedColor: item.selectedColor, selectedSize: item.selectedSize,
      colorImg: item.colorImg, colorFilter: item.colorFilter, colorTint: item.colorTint,
    }];
  });
}

router.get("/", async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    const items = await normalizeLines(cart.items);
    const savedForLater = await normalizeLines(cart.savedForLater);
    const wishlist = (await normalizeLines(cart.wishlist)).map(({ qty, selected, ...item }) => item);
    res.json({
      items,
      savedForLater,
      wishlist,
      recentlyViewed: cart.recentlyViewed,
    });
  } catch (err) {
    next(err);
  }
});

router.put("/", async (req, res, next) => {
  try {
    const update = {};
    if (Array.isArray(req.body?.items)) update.items = await normalizeLines(req.body.items);
    if (Array.isArray(req.body?.savedForLater)) update.savedForLater = await normalizeLines(req.body.savedForLater);
    if (Array.isArray(req.body?.wishlist)) update.wishlist = (await normalizeLines(req.body.wishlist)).map(({ qty, selected, ...item }) => item);
    if (Array.isArray(req.body?.recentlyViewed))
      update.recentlyViewed = req.body.recentlyViewed.slice(0, 8);

    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { $set: update },
      { upsert: true, new: true },
    );
    res.json({
      items: cart.items,
      savedForLater: cart.savedForLater,
      wishlist: cart.wishlist,
      recentlyViewed: cart.recentlyViewed,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/items", async (req, res, next) => {
  try {
    const input = req.body?.product || req.body;
    const qty = Math.max(1, Math.floor(Number(req.body?.qty) || 1));
    if (!input?.id) {
      return res.status(400).json({ error: "Product id is required." });
    }
    const product = await Product.findOne({ id: Number(input.id), isVisible: { $ne: false } }).lean();
    if (!product) return res.status(404).json({ error: "Product not found." });
    if (product.stock === "out" || (product.stockCount > 0 && product.stockCount < qty)) return res.status(409).json({ error: "Product is out of stock." });
    const cart = await getOrCreateCart(req.user._id);
    const idx = cart.items.findIndex((i) => i.id === Number(product.id));
    if (idx >= 0) {
      cart.items[idx].qty = (cart.items[idx].qty || 1) + qty;
      cart.items[idx].selected = true;
    } else {
      cart.items.push({ ...product, id: Number(product.id), qty, selected: true });
    }
    await cart.save();
    res.json({ items: cart.items });
  } catch (err) {
    next(err);
  }
});

router.delete("/items/:productId", async (req, res, next) => {
  try {
    const pid = Number(req.params.productId);
    const cart = await getOrCreateCart(req.user._id);
    cart.items = cart.items.filter((i) => i.id !== pid);
    await cart.save();
    res.json({ items: cart.items });
  } catch (err) {
    next(err);
  }
});

router.delete("/", async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = [];
    await cart.save();
    res.json({ items: [] });
  } catch (err) {
    next(err);
  }
});

export default router;
