import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Package, Truck, CheckCircle2, RotateCcw, Search, Copy } from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { inr } from "../data.js";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { apiFetch, getToken } from "../api.js";

const ACTIVE_STATUSES = ["Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery"];

export default function Orders() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const cart = useCart();
  const { isLoggedIn } = useAuth();

  const loadOrders = useCallback(async () => {
    if (!isLoggedIn || !getToken()) {
      setOrders([]);
      setLoading(false);
      return;
    }
    const res = await apiFetch("/api/orders");
    if (res.ok && Array.isArray(res.data?.orders)) {
      const mapped = res.data.orders.map((o) => {
        const first = o.items?.[0] || {};
        const extraCount = (o.items?.length || 1) - 1;
        return {
          id: o.orderId,
          date: o.date,
          status: o.status,
          deliveryText: o.deliveryText,
          name: extraCount > 0 ? `${first.name || "AXKART Order"} + ${extraCount} more` : first.name || "AXKART Order",
          meta: first.specs || `Qty: ${first.qty || 1}`,
          seller: first.seller || "AXKART Official",
          price: o.payable ?? first.price ?? 0,
          mrp: o.mrpTotal ?? first.mrp ?? 0,
          off: first.off || "",
          visual: first.visual || "headphones",
          raw: o,
        };
      });
      setOrders(mapped);
    }
    setLoading(false);
  }, [isLoggedIn]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    const handler = () => loadOrders();
    window.addEventListener("axkart:order-updated", handler);
    return () => window.removeEventListener("axkart:order-updated", handler);
  }, [loadOrders]);

  const counts = useMemo(() => {
    const active = orders.filter((o) => ACTIVE_STATUSES.includes(o.status)).length;
    const delivered = orders.filter((o) => o.status === "Delivered").length;
    const cancelled = orders.filter((o) => o.status === "Cancelled").length;
    const returned = orders.filter((o) => o.status.includes("Returned")).length;
    return { all: orders.length, active, delivered, cancelled, returned };
  }, [orders]);

  const orderTabs = [
    { id: "all", label: `All Orders (${counts.all})` },
    { id: "active", label: `Active (${counts.active})` },
    { id: "delivered", label: `Delivered (${counts.delivered})` },
    { id: "cancelled", label: `Cancelled (${counts.cancelled})` },
    { id: "returned", label: `Returned (${counts.returned})` },
  ];

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (tab === "active" && !ACTIVE_STATUSES.includes(o.status)) return false;
      if (tab === "delivered" && o.status !== "Delivered") return false;
      if (tab === "cancelled" && o.status !== "Cancelled") return false;
      if (tab === "returned" && !o.status.includes("Returned")) return false;
      if (q.trim()) {
        const hay = `${o.id} ${o.name} ${o.seller}`.toLowerCase();
        if (!hay.includes(q.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [orders, tab, q]);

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
                <b>{counts.all} {counts.all === 1 ? "Order" : "Orders"}</b>
                <small>{counts.active} Active {counts.active === 1 ? "Shipment" : "Shipments"}</small>
              </div>
            </div>
          </div>

          <div className="kpi-four">
            <div className="kpi-card"><Package size={20} className="blue" /><div><small>All Orders</small><b>{counts.all}</b></div></div>
            <div className="kpi-card"><Truck size={20} className="orange" /><div><small>Active Orders</small><b>{counts.active}</b></div></div>
            <div className="kpi-card"><CheckCircle2 size={20} className="green" /><div><small>Delivered</small><b>{counts.delivered}</b></div></div>
            <div className="kpi-card"><RotateCcw size={20} className="blue" /><div><small>Cancelled / Returned</small><b>{counts.cancelled + counts.returned}</b></div></div>
          </div>

          <div className="tab-pills">
            {orderTabs.map((t) => (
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

          {loading ? (
            <div className="section-card">
              <p className="muted-p">Loading your orders...</p>
            </div>
          ) : !isLoggedIn ? (
            <div className="section-card">
              <h3>Login to view your orders</h3>
              <p className="muted-p">Sign in to track your orders and view purchase history.</p>
              <Link to="/login" className="btn-blue sm">Login / Register</Link>
            </div>
          ) : filtered.length === 0 ? (
            <div className="section-card">
              <h3>No orders found</h3>
              <p className="muted-p">
                {orders.length === 0
                  ? "You haven't placed any orders yet. Start shopping to see your order history here!"
                  : "No orders match the selected filter."}
              </p>
              <Link to="/products" className="btn-orange sm">Shop Now →</Link>
            </div>
          ) : (
            <div className="orders-list">
              {filtered.map((o) => (
                <div className="order-card" key={o.id}>
                  <div className="order-card-head">
                    <span>
                      Order ID: <b>{o.id}</b>{" "}
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(o.id);
                          cart.showToast(`Copied ${o.id}`);
                        }}
                        aria-label="Copy ID"
                      >
                        <Copy size={12} />
                      </button>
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
                      {o.mrp > o.price && <s>{inr(o.mrp)}</s>}
                      {o.off && <span className="tag-green">{o.off}</span>}
                    </div>
                    <div className="order-deliv">
                      <b>{o.deliveryText}</b>
                    </div>
                    <div className="order-actions">
                      <Link to={`/orders/detail?id=${o.id}`} state={{ order: o.raw }} className="btn-outline-blue sm">View Details →</Link>
                      <Link to={`/orders/detail?id=${o.id}`} state={{ order: o.raw }} className="btn-blue sm">Track Order</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
