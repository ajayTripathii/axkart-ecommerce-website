import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Heart, Minus, Plus, ShoppingCart, Star, Trash2, Truck, Bell, BellRing } from "lucide-react";
import { inr, isOutOfStock, getStockStatus, toggleNotify, isNotifying } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "./ProductVisual.jsx";

export default function ProductCard({ p, compact = false }) {
  const cart = useCart();
  const wished = cart.isWishlisted(p.id);
  const inCartQty = cart.getItemQty(p.id);
  const outOfStock = isOutOfStock(p);
  const lowStock = getStockStatus(p) === "low";
  const [notifyOn, setNotifyOn] = useState(isNotifying(p.id));

  return (
    <article className={`p-card ${compact ? "compact" : ""} ${outOfStock ? "oos" : ""}`}>
      <div className="p-card-top">
        {outOfStock ? (
          <span className="p-badge oos-badge">Out of Stock</span>
        ) : (
          p.off && <span className="p-badge">{p.off}</span>
        )}
        <button
          type="button"
          className={`p-wish ${wished ? "on" : ""}`}
          onClick={() => cart.toggleWishlist(p)}
          aria-label={wished ? "Remove from favourites" : "Add to favourites"}
          title={wished ? "Remove from Favourites" : "Add to Favourites"}
        >
          <Heart size={16} fill={wished ? "currentColor" : "none"} />
        </button>
        <Link to={`/product?id=${p.id}`} className="p-img-link">
          <ProductVisual type={p.visual} alt={p.name} />
        </Link>
        {outOfStock && <div className="oos-overlay"><span>Sold Out</span></div>}
      </div>

      <div className="p-body">
        <div className="p-rating">
          <Star size={12} fill="#f59e0b" color="#f59e0b" />
          <b>{p.rating || "4.5"}</b>
          <span>({p.reviewsText || "1.2K"})</span>
          {!compact && <span className="p-prime-tag">✓ Prime</span>}
        </div>

        <Link to={`/product?id=${p.id}`} className="p-title">
          {p.name}
        </Link>

        {p.specs && !compact && <small className="p-specs">{p.specs}</small>}

        <div className="p-price">
          <span className="now">{inr(p.price)}</span>
          {p.mrp && <s>{inr(p.mrp)}</s>}
        </div>

        {!compact && (
          <div className="p-delivery">
            {outOfStock ? (
              <span className="oos-txt">Currently Unavailable</span>
            ) : lowStock ? (
              <><Truck size={12} /> <b className="low-stock-txt">Only a few left!</b> Hurry, order soon</>
            ) : (
              <><Truck size={12} /> FREE Delivery by Tomorrow</>
            )}
          </div>
        )}

        {outOfStock ? (
          <button
            type="button"
            className={`p-notify-btn ${notifyOn ? "on" : ""}`}
            onClick={() => setNotifyOn(toggleNotify(p).notifying)}
          >
            {notifyOn ? <BellRing size={14} /> : <Bell size={14} />}
            {notifyOn ? "Notify Me ✓" : "Notify Me"}
          </button>
        ) : inCartQty > 0 ? (
          <div className="p-cart-stepper" aria-label={`In cart: ${inCartQty}`}>
            <button
              type="button"
              className="p-step-btn"
              onClick={() => cart.setQty(p.id, inCartQty - 1)}
              aria-label={inCartQty === 1 ? "Remove from cart" : "Decrease quantity"}
              title={inCartQty === 1 ? "Remove" : "Decrease quantity"}
            >
              {inCartQty === 1 ? <Trash2 size={14} /> : <Minus size={14} strokeWidth={2.6} />}
            </button>
            <Link to="/cart" className="p-step-status" title="View in Cart">
              <b>{inCartQty}</b>
            </Link>
            <button
              type="button"
              className="p-step-btn"
              onClick={() => cart.setQty(p.id, inCartQty + 1)}
              aria-label="Add one more to cart"
              title="Increase quantity"
            >
              <Plus size={14} strokeWidth={2.6} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="p-add-btn"
            onClick={() => cart.add(p)}
          >
            <ShoppingCart size={14} /> Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
