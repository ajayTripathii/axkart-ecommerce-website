import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import Address from "../models/Address.js";
import Order from "../models/Order.js";
import RewardTxn from "../models/RewardTxn.js";
import {
  ALL_PRODUCTS,
  INITIAL_CART,
  INITIAL_WISHLIST,
  USER_ADDRESSES,
  USER_ORDERS,
  REWARDS_TXNS,
} from "../../../frontend/src/data.js";

/**
 * Seed initial products and demo user data if collections are empty.
 */
export async function seedDatabase({ force = false } = {}) {
  const productCount = await Product.countDocuments();
  if (force || productCount === 0) {
    if (force) await Product.deleteMany({});
    const docs = ALL_PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand || "",
      cat: p.cat,
      price: p.price,
      mrp: p.mrp,
      off: p.off || "",
      rating: p.rating ?? 4.3,
      reviewsText: p.reviewsText || "1K",
      visual: p.visual || "headphones",
      colorHex: p.colorHex || "#1e293b",
      stock: p.stock || "in",
      specs: p.specs || "",
      seller: p.seller || "AXKART Official",
    }));
    await Product.insertMany(docs, { ordered: false }).catch(() => {});
    console.log(`[seed] Seeded ${docs.length} products`);
  }

  // Production/test deployments need the catalogue, not the hard-coded demo account.
  // Set SEED_DEMO_DATA=true only when intentionally creating demo customer data.
  if (process.env.SEED_DEMO_DATA !== "true") {
    console.log("[seed] Catalogue ready; demo customer data skipped.");
    return;
  }

  let demoUser = await User.findOne({ email: "suraj@axkart.in" });
  if (!demoUser) {
    const passwordHash = await bcrypt.hash("axkart123", 10);
    demoUser = await User.create({
      name: "Suraj Kumar",
      email: "suraj@axkart.in",
      phone: "9876543210",
      passwordHash,
      rewardPoints: 450,
      walletCredit: 150,
    });
    console.log("[seed] Created demo user: suraj@axkart.in / axkart123");
  }

  const addrCount = await Address.countDocuments({ user: demoUser._id });
  if (force || addrCount === 0) {
    if (force) await Address.deleteMany({ user: demoUser._id });
    await Address.insertMany(
      USER_ADDRESSES.map((a) => ({
        user: demoUser._id,
        type: a.type,
        name: a.name,
        phone: a.phone,
        line: a.line,
        city: a.city,
        state: a.state,
        pin: a.pin,
        note: a.note || "",
        primary: Boolean(a.primary),
      })),
    );
    console.log("[seed] Seeded demo addresses");
  }

  const cartDoc = await Cart.findOne({ user: demoUser._id });
  if (force || !cartDoc) {
    await Cart.findOneAndUpdate(
      { user: demoUser._id },
      {
        user: demoUser._id,
        items: INITIAL_CART.map((i) => ({ ...i, selected: true })),
        savedForLater: [],
        wishlist: INITIAL_WISHLIST,
        recentlyViewed: [],
      },
      { upsert: true, new: true },
    );
    console.log("[seed] Seeded demo cart & wishlist");
  }

  const orderCount = await Order.countDocuments({ user: demoUser._id });
  if (force || orderCount === 0) {
    if (force) await Order.deleteMany({ user: demoUser._id });
    const defaultAddr = USER_ADDRESSES[0];
    await Order.insertMany(
      USER_ORDERS.map((o, idx) => ({
        orderId: o.id,
        user: demoUser._id,
        items: [
          {
            id: 101 + idx,
            name: o.name,
            price: o.price,
            mrp: o.mrp,
            off: o.off,
            visual: o.visual,
            specs: o.meta,
            seller: o.seller,
            qty: 1,
          },
        ],
        address: defaultAddr,
        deliveryOption: "standard",
        paymentMethod: "upi",
        subtotal: o.price,
        mrpTotal: o.mrp,
        couponOff: 0,
        walletOff: 0,
        rewardOff: 0,
        deliveryFee: 0,
        platformFee: 19,
        payable: o.price + 19,
        status: o.status,
        date: o.date,
        deliveryText: o.deliveryText,
      })),
    );
    console.log("[seed] Seeded demo orders");
  }

  const txnCount = await RewardTxn.countDocuments({ user: demoUser._id });
  if (force || txnCount === 0) {
    if (force) await RewardTxn.deleteMany({ user: demoUser._id });
    await RewardTxn.insertMany(
      REWARDS_TXNS.map((t) => ({
        user: demoUser._id,
        date: t.date,
        title: t.title,
        sub: t.sub,
        delta: t.delta,
        positive: t.positive,
        ref: t.ref,
        status: t.status,
      })),
    );
    console.log("[seed] Seeded demo reward transactions");
  }
}
