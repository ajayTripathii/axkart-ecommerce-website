import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Heart, Minus, Plus, TrendingDown, PackageCheck, ShoppingCart, Trash2, Search } from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { inr, isOutOfStock, getStockStatus } from "../data.js";
import { useCart } from "../cart.jsx";

export default function Wishlist() {
  const cart = useCart();
  const [q, setQ] = useState("");

  const items = cart.wishlist.filter((p) =>
    p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/account">My Account</Link> <ChevronRight size={14} />
        <span>My Wishlist</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          <div
            className="page-hero-banner sm page-banner-with-bg banner-wish"
            style={{
              backgroundImage: "url(/assets/banners/wishlist-bg.svg)",
            }}
          >
            <div>
              <h1>My Wishlist</h1>
              <p>All your favourite products in one place. Track price drops, check availability and shop anytime.</p>
            </div>
            <div className="banner-badge-box">
              <Heart size={24} />
              <div>
                <b>{cart.wishlist.length} Saved Items</b>
                <small>3 Price Drops</small>
              </div>
            </div>
          </div>

          <div className="kpi-three">
            <div className="kpi-card"><Heart size={20} className="red" /><div><small>Saved Items</small><b>{cart.wishlist.length}</b></div></div>
            <div className="kpi-card"><TrendingDown size={20} className="orange" /><div><small>Price Drops</small><b>3</b></div></div>
            <div className="kpi-card"><PackageCheck size={20} className="green" /><div><small>In Stock</small><b>{items.filter((p) => !isOutOfStock(p)).length}</b></div></div>
          </div>

          <div className="orders-search-bar">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search in your wishlist..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          {items.length === 0 ? (
            <div className="empty-state">
              <b>Your wishlist is empty</b>
              <p>Tap the heart icon on any product to save it here.</p>
              <Link to="/products" className="btn-blue">Explore Products →</Link>
            </div>
          ) : (
            <div className="prod-grid four">
              {items.map((p) => (
                <article className="p-card" key={p.id}>
                  <div className="p-card-top">
                    {p.off && <span className="p-badge">{p.off}</span>}
                    <button
                      type="button"
                      className="p-wish on"
                      onClick={() => cart.toggleWishlist(p)}
                      aria-label="Remove from wishlist"
                    >
                      <Heart size={16} fill="currentColor" />
                    </button>
                    <Link to={`/product?id=${p.id}`} className="p-img-link">
                      <ProductVisual type={p.visual} color={p.colorHex} />
                    </Link>
                  </div>
                  <div className="p-body">
                    <Link to={`/product?id=${p.id}`} className="p-title">{p.name}</Link>
                    <div className="p-price">
                      <span className="now">{inr(p.price)}</span>
                      <s>{inr(p.mrp)}</s>
                    </div>
                    <span
                      className="in-stock"
                      style={
                        isOutOfStock(p)
                          ? { color: "#b12704" }
                          : getStockStatus(p) === "low"
                            ? { color: "#d97706" }
                            : undefined
                      }
                    >
                      {isOutOfStock(p)
                        ? "● Out of Stock"
                        : getStockStatus(p) === "low"
                          ? "● Only Few Left"
                          : "● In Stock"}
                    </span>
                    {isOutOfStock(p) ? (
                      <button type="button" className="p-add-btn" disabled style={{ opacity: 0.6, cursor: "not-allowed" }}>
                        Out of Stock
                      </button>
                    ) : cart.getItemQty(p.id) > 0 ? (
                      <div className="p-cart-stepper">
                        <button
                          type="button"
                          className="p-step-btn"
                          onClick={() => cart.setQty(p.id, cart.getItemQty(p.id) - 1)}
                          aria-label={cart.getItemQty(p.id) === 1 ? "Remove from cart" : "Decrease quantity"}
                        >
                          {cart.getItemQty(p.id) === 1 ? <Trash2 size={14} /> : <Minus size={14} strokeWidth={2.6} />}
                        </button>
                        <span className="p-step-status" aria-live="polite">{cart.getItemQty(p.id)}</span>
                        <button
                          type="button"
                          className="p-step-btn"
                          onClick={() => cart.setQty(p.id, cart.getItemQty(p.id) + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} strokeWidth={2.6} />
                        </button>
                      </div>
                    ) : (
                      <button type="button" className="p-add-btn" onClick={() => cart.add(p)}>
                        <ShoppingCart size={14} /> Add to Cart
                      </button>
                    )}
                    <button type="button" className="wish-rm-btn" onClick={() => cart.toggleWishlist(p)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
