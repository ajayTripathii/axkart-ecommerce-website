import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Package, Truck, CheckCircle2, RotateCcw, Search, Copy } from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { USER_ORDERS, inr } from "../data.js";
import { useCart } from "../cart.jsx";

const ORDER_TABS = [
  { id: "all", label: "All Orders (24)" },
  { id: "active", label: "Active (2)" },
  { id: "delivered", label: "Delivered (20)" },
  { id: "cancelled", label: "Cancelled (1)" },
  { id: "returned", label: "Returned (1)" },
];

export default function Orders() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const cart = useCart();

  const filtered = useMemo(() => {
    return USER_ORDERS.filter((o) => {
      if (tab === "active" && !["Shipped", "Out for Delivery"].includes(o.status)) return false;
      if (tab === "delivered" && o.status !== "Delivered") return false;
      if (tab === "cancelled" && o.status !== "Cancelled") return false;
      if (tab === "returned" && !o.status.includes("Returned")) return false;
      if (q.trim()) {
        const hay = `${o.id} ${o.name} ${o.seller}`.toLowerCase();
        if (!hay.includes(q.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [tab, q]);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/account">My Account</Link> <ChevronRight size={14} />
        <span>My Orders</span>
      </div>

      <div className="account-layout">
        <AccountSidebar showPromo />

        <div className="account-main">
          <div
            className="page-hero-banner sm page-banner-with-bg"
            style={{
              backgroundImage: "url(/assets/banners/orders-bg.svg)",
            }}
          >
            <div>
              <h1>My Orders</h1>
              <p>Track, manage and view all your orders in one place.</p>
            </div>
            <div className="banner-badge-box">
              <Package size={24} />
              <div>
                <b>24 Orders</b>
                <small>2 Active Shipments</small>
              </div>
            </div>
          </div>

          <div className="kpi-four">
            <div className="kpi-card"><Package size={20} className="blue" /><div><small>All Orders</small><b>24</b></div></div>
            <div className="kpi-card"><Truck size={20} className="orange" /><div><small>Active Orders</small><b>2</b></div></div>
            <div className="kpi-card"><CheckCircle2 size={20} className="green" /><div><small>Delivered</small><b>20</b></div></div>
            <div className="kpi-card"><RotateCcw size={20} className="blue" /><div><small>Cancelled / Returned</small><b>2</b></div></div>
          </div>

          <div className="tab-pills">
            {ORDER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-pill ${tab === t.id ? "on" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="orders-search-bar">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by Order ID, product name or brand..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <div className="orders-list">
            {filtered.map((o) => (
              <div className="order-card" key={o.id}>
                <div className="order-card-head">
                  <span>
                    Order ID: <b>{o.id}</b>{" "}
                    <button type="button" onClick={() => cart.showToast(`Copied ${o.id}`)} aria-label="Copy ID"><Copy size={12} /></button>
                    <small> · Placed on: {o.date}</small>
                  </span>
                  <span className={`status-pill ${o.status.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{o.status}</span>
                </div>
                <div className="order-card-body">
                  <div className="order-img"><ProductVisual type={o.visual} /></div>
                  <div className="order-info">
                    <b>{o.name}</b>
                    <small>{o.meta}</small>
                    <small>Sold by: {o.seller} <span className="trusted-badge">✓ Trusted Seller</span></small>
                  </div>
                  <div className="order-price">
                    <b className="red">{inr(o.price)}</b>
                    <s>{inr(o.mrp)}</s>
                    <span className="tag-green">{o.off}</span>
                  </div>
                  <div className="order-deliv">
                    <b>{o.deliveryText}</b>
                  </div>
                  <div className="order-actions">
                    <Link to="/orders/detail" className="btn-outline-blue sm">View Details →</Link>
                    <Link to="/orders/detail" className="btn-blue sm">Track Order</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
