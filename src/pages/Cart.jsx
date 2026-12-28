import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  CheckCircle2,
  Trash2,
  Heart,
  Tag,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  Gift,
  Lock,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { ALL_PRODUCTS, inr, isOutOfStock, getStockStatus } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Cart() {
  const cart = useCart();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("AX200");
  const [orderGift, setOrderGift] = useState(false);
  const [itemGifts, setItemGifts] = useState({});
  const [yourItemsTab, setYourItemsTab] = useState("saved");
  const [showCoupons, setShowCoupons] = useState(true);
  const [emiTenure, setEmiTenure] = useState(3);

  const subtotal = cart.selectedTotal;
  const mrpTotal = cart.selectedMrpTotal;
  const selectedCount = cart.selectedCount;
  const allSelected =
    cart.items.length > 0 && cart.items.every((i) => i.selected ?? true);
  const productDiscount = Math.max(0, mrpTotal - subtotal);
  const couponOff =
    appliedCoupon === "AX200" && subtotal >= 999
      ? 200
      : appliedCoupon === "NEWUSER50" && subtotal > 0
        ? 50
        : 0;
  const delivery =
    selectedCount === 0
      ? 0
      : appliedCoupon === "AXFREESHIP" || subtotal >= 499
        ? 0
        : 40;
  const payable = Math.max(0, subtotal - couponOff + delivery);
  const totalSaved = productDiscount + couponOff;
  const freePct = Math.min(100, Math.round((subtotal / 499) * 100));
  const monthlyEmi = Math.max(1, Math.round(payable / emiTenure));

  const pairItems = ALL_PRODUCTS.filter(
    (p) => !cart.items.some((c) => c.id === p.id),
  ).slice(0, 3);

  function applyCode(code) {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    if (clean === "AX200" || clean === "AXFREESHIP" || clean === "NEWUSER50") {
      setAppliedCoupon(clean);
      setCouponInput(clean);
      cart.showToast(`Coupon ${clean} applied!`);
    } else {
      cart.showToast("Try code AX200, NEWUSER50 or AXFREESHIP");
    }
  }

  function toggleItemGift(id) {
    setItemGifts((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="amz-cart-page">
      <div className="container page-stack">
        {cart.count === 0 ? (
          <div className="amz-empty-cart-card">
            <div className="amz-empty-left">
              <div className="amz-empty-ico">
                <ShoppingCart size={54} />
              </div>
              <div>
                <h1>Your AXKART Cart is empty.</h1>
                <p>
                  Your shopping cart is waiting. Give it purpose — fill it with
                  electronics, fashion, home essentials &amp; more.
                </p>
                <div className="amz-empty-actions">
                  <Link to="/products" className="amz-btn-yellow">
                    Shop Today&apos;s Deals
                  </Link>
                  <Link to="/wishlist" className="amz-btn-outline">
                    View Favourites ({cart.wishlist.length})
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="amz-cart-grid">
            {/* LEFT: Amazon.in Shopping Cart Main Card */}
            <div className="amz-cart-main">
              <div className="amz-cart-header">
                <div>
                  <h1>Shopping Cart</h1>
                  <button
                    type="button"
                    className="amz-deselect-btn"
                    onClick={() => cart.selectAll(!allSelected)}
                  >
                    {allSelected ? "Deselect all items" : "Select all items"}
                  </button>
                </div>
                <span className="amz-price-col-lbl">Price</span>
              </div>

              <div className="amz-cart-divider" />

              {/* Cart Items */}
              <div className="amz-cart-list">
                {cart.items.map((item) => {
                  const wished = cart.isWishlisted(item.id);
                  const qty = item.qty || 1;
                  const mrp = item.mrp || item.price;
                  const outOfStock = isOutOfStock(item);
                  const lowStock = getStockStatus(item) === "low";
                  const discPct =
                    mrp > item.price
                      ? Math.round(((mrp - item.price) / mrp) * 100)
                      : 0;

                  return (
                    <div className="amz-cart-row" key={item.id}>
                      <div className="amz-row-check">
                        <input
                          type="checkbox"
                          disabled={outOfStock}
                          checked={!outOfStock && (item.selected ?? true)}
                          onChange={() => cart.toggleSelect(item.id)}
                          aria-label={`Select ${item.name}`}
                        />
                      </div>

                      <Link
                        to={`/product?id=${item.id}`}
                        className="amz-row-img"
                      >
                        <ProductVisual
                          type={item.visual}
                          src={item.colorImg || ""}
                          filter={item.colorImg ? "" : item.colorFilter}
                          tint={item.colorImg ? "" : item.colorTint}
                          alt={item.name}
                        />
                      </Link>

                      <div className="amz-row-body">
                        <Link
                          to={`/product?id=${item.id}`}
                          className="amz-row-title"
                        >
                          {item.name}
                        </Link>

                        <div
                          className="amz-row-stock"
                          style={
                            outOfStock
                              ? { color: "#b12704", fontWeight: 600 }
                              : lowStock
                                ? { color: "#d97706", fontWeight: 600 }
                                : undefined
                          }
                        >
                          {outOfStock
                            ? "Out of stock"
                            : lowStock
                              ? "Only a few left in stock"
                              : "In stock"}
                        </div>

                        <div className="amz-row-ship">
                          <span className="amz-fulfilled">
                            ✓ AXKART Fulfilled
                          </span>
                          <span>Eligible for FREE Shipping</span>
                        </div>

                        <div className="amz-row-meta">
                          <span>
                            Sold by <b>{item.seller || "AX Electronics"}</b>
                          </span>
                          {item.selectedColor && (
                            <span className="amz-meta-specs">
                              {" "}
                              · Colour: <b>{item.selectedColor}</b>
                            </span>
                          )}
                          {item.selectedSize && (
                            <span className="amz-meta-specs">
                              {" "}
                              · Size: <b>{item.selectedSize}</b>
                            </span>
                          )}
                          {item.specs && (
                            <span className="amz-meta-specs">
                              {" "}
                              · {item.specs}
                            </span>
                          )}
                        </div>

                        <label className="amz-gift-check">
                          <input
                            type="checkbox"
                            checked={!!itemGifts[item.id]}
                            onChange={() => toggleItemGift(item.id)}
                          />
                          <span>This will be a gift</span>
                        </label>

                        {/* Amazon-style Pill Qty + Action Links */}
                        <div className="amz-row-actions">
                          <div
                            className="amz-qty-pill"
                            aria-label="Quantity selector"
                          >
                            <button
                              type="button"
                              onClick={() => cart.setQty(item.id, qty - 1)}
                              aria-label={
                                qty === 1 ? "Delete item" : "Decrease quantity"
                              }
                              title={qty === 1 ? "Delete" : "Decrease"}
                            >
                              {qty === 1 ? (
                                <Trash2 size={14} />
                              ) : (
                                <Minus size={14} />
                              )}
                            </button>
                            <span className="amz-qty-num">{qty}</span>
                            <button
                              type="button"
                              onClick={() => cart.setQty(item.id, qty + 1)}
                              aria-label="Increase quantity"
                              title="Increase"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <span className="amz-act-sep" />
                          <button
                            type="button"
                            className="amz-act-link"
                            onClick={() => cart.remove(item.id)}
                          >
                            Delete
                          </button>

                          <span className="amz-act-sep" />
                          <button
                            type="button"
                            className="amz-act-link"
                            onClick={() => cart.saveForLater(item)}
                          >
                            Save for later
                          </button>

                          <span className="amz-act-sep" />
                          <button
                            type="button"
                            className={`amz-act-link ${wished ? "on" : ""}`}
                            onClick={() => cart.toggleWishlist(item)}
                          >
                            <Heart
                              size={12}
                              fill={wished ? "currentColor" : "none"}
                            />
                            {wished ? "In Favourites" : "Favourite"}
                          </button>

                          <span className="amz-act-sep hide-sm" />
                          <Link
                            to={`/products?cat=${item.cat || "electronics"}`}
                            className="amz-act-link hide-sm"
                          >
                            See more like this
                          </Link>
                        </div>
                      </div>

                      {/* Right Price Column */}
                      <div className="amz-row-price">
                        {discPct > 0 && (
                          <div className="amz-deal-badges">
                            <span className="amz-deal-pct">{discPct}% off</span>
                            <span className="amz-deal-lbl">
                              Limited time deal
                            </span>
                          </div>
                        )}
                        <div className="amz-price-now">
                          {inr(item.price * qty)}
                        </div>
                        {mrp > item.price && (
                          <div className="amz-price-mrp">
                            M.R.P.: <s>{inr(mrp * qty)}</s>
                          </div>
                        )}
                        {qty > 1 && (
                          <div className="amz-unit-price">
                            ({inr(item.price)} / item)
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Subtotal Line */}
              <div className="amz-cart-bottom-sub">
                Subtotal ({selectedCount}{" "}
                {selectedCount === 1 ? "item" : "items"}):{" "}
                <b>{inr(subtotal)}</b>
              </div>
            </div>

            {/* RIGHT: Amazon.in Proceed to Buy Sidebar */}
            <aside className="amz-cart-sidebar">
              <div className="amz-buy-box">
                {/* Free Delivery Progress */}
                {selectedCount > 0 && (
                  <div className="amz-free-ship-box">
                    <div className="amz-ship-bar">
                      <span style={{ width: `${freePct}%` }} />
                    </div>
                    {subtotal >= 499 ? (
                      <div className="amz-ship-ok">
                        <CheckCircle2 size={17} />
                        <span>
                          <b>Your order is eligible for FREE Delivery.</b>{" "}
                          Select this option at checkout.
                        </span>
                      </div>
                    ) : (
                      <div className="amz-ship-pending">
                        <Truck size={16} />
                        <span>
                          Add <b>{inr(499 - subtotal)}</b> of eligible items to
                          qualify for <b>FREE Delivery</b>.
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="amz-side-subtotal">
                  Subtotal ({selectedCount}{" "}
                  {selectedCount === 1 ? "item" : "items"}):{" "}
                  <b>{inr(payable)}</b>
                </div>

                {totalSaved > 0 && (
                  <div className="amz-side-save">
                    <Sparkles size={14} />
                    <span>
                      You save <b>{inr(totalSaved)}</b> on this order!
                    </span>
                  </div>
                )}

                <label className="amz-gift-check side">
                  <input
                    type="checkbox"
                    checked={orderGift}
                    onChange={(e) => {
                      setOrderGift(e.target.checked);
                      cart.showToast(
                        e.target.checked
                          ? "Gift wrapping enabled for this order"
                          : "Gift option removed",
                      );
                    }}
                  />
                  <Gift size={14} />
                  <span>This order contains a gift</span>
                </label>

                <button
                  type="button"
                  className="amz-proceed-btn"
                  disabled={selectedCount === 0}
                  onClick={() =>
                    navigate("/checkout", {
                      state: {
                        appliedCoupon,
                        couponOff,
                        orderGift,
                        delivery,
                      },
                    })
                  }
                >
                  Proceed to Buy ({selectedCount}{" "}
                  {selectedCount === 1 ? "item" : "items"})
                </button>

                <div className="amz-emi-box">
                  <button
                    type="button"
                    className="amz-emi-head"
                    onClick={() => setShowCoupons((v) => !v)}
                    aria-expanded={showCoupons}
                  >
                    <span>
                      <Tag size={14} /> EMI Available &amp; Coupons
                    </span>
                    <ChevronDown
                      size={15}
                      style={{
                        transform: showCoupons ? "rotate(180deg)" : "none",
                        transition: "transform 0.15s",
                      }}
                    />
                  </button>

                  {showCoupons && (
                    <div className="amz-coupon-panel">
                      <div className="ax-emi-pills">
                        {[3, 6, 9].map((m) => (
                          <button
                            key={m}
                            type="button"
                            className={`ax-emi-pill ${emiTenure === m ? "on" : ""}`}
                            onClick={() => setEmiTenure(m)}
                          >
                            {m}M · {inr(Math.max(1, Math.round(payable / m)))}/mo
                          </button>
                        ))}
                      </div>
                      <p className="amz-emi-desc">
                        No Cost EMI at <b>{inr(monthlyEmi)}/month</b> ({emiTenure} months) on orders above ₹3,000.
                      </p>

                      <div className="ax-coupon-chips">
                        {[
                          { code: "AX200", label: "AX200 (₹200 off ≥ ₹999)" },
                          { code: "NEWUSER50", label: "NEWUSER50 (₹50 off)" },
                          { code: "AXFREESHIP", label: "AXFREESHIP (Free Delivery)" },
                        ].map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            className={`ax-coupon-chip ${appliedCoupon === c.code ? "on" : ""}`}
                            onClick={() => applyCode(c.code)}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>

                      <form
                        className="coupon-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          applyCode(couponInput);
                        }}
                      >
                        <input
                          type="text"
                          placeholder="Enter code (AX200)"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                        />
                        <button type="submit" className="btn-blue sm">
                          Apply
                        </button>
                      </form>

                      <div className="amz-mini-rows">
                        <div>
                          <span>Total MRP</span>
                          <span>{inr(mrpTotal)}</span>
                        </div>
                        <div>
                          <span>Discount</span>
                          <span className="green">−{inr(productDiscount)}</span>
                        </div>
                        <div>
                          <span>Coupon ({appliedCoupon || "None"})</span>
                          <span className="green">−{inr(couponOff)}</span>
                        </div>
                        <div>
                          <span>Delivery</span>
                          <span className="green">
                            {delivery === 0 ? "FREE" : inr(delivery)}
                          </span>
                        </div>
                        <div className="ax-mini-total">
                          <span>Order Total</span>
                          <span>{inr(payable)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pair With Your Cart (Amazon Sidebar Feature) */}
              {pairItems.length > 0 && (
                <div className="amz-pair-box">
                  <h3>Customers also bought</h3>
                  <div className="amz-pair-list">
                    {pairItems.map((p) => (
                      <div className="amz-pair-item" key={p.id}>
                        <Link
                          to={`/product?id=${p.id}`}
                          className="amz-pair-img"
                        >
                          <ProductVisual type={p.visual} alt={p.name} />
                        </Link>
                        <div className="amz-pair-info">
                          <Link
                            to={`/product?id=${p.id}`}
                            className="amz-pair-name"
                          >
                            {p.name}
                          </Link>
                          <div className="amz-pair-price">{inr(p.price)}</div>
                          <button
                            type="button"
                            className="amz-pair-add"
                            onClick={() => cart.add(p)}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="safe-note">
                <ShieldCheck size={20} />
                <span>100% Purchase Protection · Genuine Products</span>
              </div>
            </aside>
          </div>
        )}

        {/* Amazon.in "Your Items" Tabbed Card (Saved for later + Favourites) */}
        <div id="saved-later" className="amz-your-items-card">
          <h2>Your Items</h2>
          <div className="amz-yi-tabs">
            <button
              type="button"
              className={yourItemsTab === "saved" ? "on" : ""}
              onClick={() => setYourItemsTab("saved")}
            >
              Saved for later ({cart.savedForLater.length})
            </button>
            <button
              type="button"
              className={yourItemsTab === "fav" ? "on" : ""}
              onClick={() => setYourItemsTab("fav")}
            >
              Buy it again / Favourites ({cart.wishlist.length})
            </button>
          </div>

          {yourItemsTab === "saved" ? (
            cart.savedForLater.length === 0 ? (
              <p className="amz-yi-empty">
                No items saved for later. Click &quot;Save for later&quot; on
                any cart item to keep it here.
              </p>
            ) : (
              <div className="amz-yi-grid">
                {cart.savedForLater.map((item) => {
                  const out = isOutOfStock(item);
                  const low = getStockStatus(item) === "low";
                  return (
                  <div className="amz-yi-item" key={item.id}>
                    <Link to={`/product?id=${item.id}`} className="amz-yi-img">
                      <ProductVisual type={item.visual} alt={item.name} />
                    </Link>
                    <Link
                      to={`/product?id=${item.id}`}
                      className="amz-yi-title"
                    >
                      {item.name}
                    </Link>
                    <div className="amz-yi-price">{inr(item.price)}</div>
                    <span
                      className="amz-row-stock"
                      style={out ? { color: "#b12704" } : low ? { color: "#d97706" } : undefined}
                    >
                      {out ? "Out of stock" : low ? "Only a few left" : "In stock"}
                    </span>
                    <div className="amz-yi-btns">
                      <button
                        type="button"
                        className="amz-yi-move"
                        disabled={out}
                        onClick={() => cart.moveToCart(item)}
                      >
                        {out ? "Out of stock" : "Move to cart"}
                      </button>
                      <button
                        type="button"
                        className="amz-act-link"
                        onClick={() => cart.removeSaved(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            )
          ) : cart.wishlist.length === 0 ? (
            <p className="amz-yi-empty">
              Your Favourites list is empty. Tap the heart icon on any product
              to save it here.
            </p>
          ) : (
            <div className="amz-yi-grid">
              {cart.wishlist.map((item) => {
                const out = isOutOfStock(item);
                const low = getStockStatus(item) === "low";
                return (
                <div className="amz-yi-item" key={item.id}>
                  <Link to={`/product?id=${item.id}`} className="amz-yi-img">
                    <ProductVisual type={item.visual} alt={item.name} />
                  </Link>
                  <Link to={`/product?id=${item.id}`} className="amz-yi-title">
                    {item.name}
                  </Link>
                  <div className="amz-yi-price">{inr(item.price)}</div>
                  <span
                    className="amz-row-stock"
                    style={out ? { color: "#b12704" } : low ? { color: "#d97706" } : undefined}
                  >
                    {out ? "Out of stock" : low ? "Only a few left" : "In stock"}
                  </span>
                  <div className="amz-yi-btns">
                    <button
                      type="button"
                      className="amz-yi-move"
                      disabled={out}
                      onClick={() => cart.add(item)}
                    >
                      {out ? "Out of stock" : "Add to cart"}
                    </button>
                    <button
                      type="button"
                      className="amz-act-link"
                      onClick={() => cart.toggleWishlist(item)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recommended Based on Your Cart */}
        <div className="section-card">
          <div className="sec-head">
            <h2>Recommended based on your shopping trends</h2>
            <Link to="/products" className="sec-link">
              View More →
            </Link>
          </div>
          <div className="prod-grid five">
            {ALL_PRODUCTS.slice(3, 8).map((p) => (
              <ProductCard key={p.id} p={p} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
