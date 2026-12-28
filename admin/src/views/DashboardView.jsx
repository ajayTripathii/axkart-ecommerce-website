import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CircleDollarSign,
  Package,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { money, formatDate } from "../api.js";

function statusTone(status) {
  if (status === "Delivered") return "badge-green";
  if (status === "Cancelled" || status === "Returned & Refunded")
    return "badge-red";
  if (status === "Shipped" || status === "Out for Delivery")
    return "badge-blue";
  return "badge-amber";
}

const icons = [
  CircleDollarSign,
  ShoppingBag,
  ArrowRight,
  Users,
  Package,
  Boxes,
];
const tones = ["blue", "purple", "amber", "green", "cyan", "red"];

export default function DashboardView({ data, onNavigate, user }) {
  if (!data) {
    return (
      <div className="loading loading-screen">
        <span className="loading-ring" aria-hidden="true" />
        Loading live metrics...
      </div>
    );
  }
  const m = data.metrics || {};
  const recentOrders = data.recentOrders || [];
  const firstName = (user?.name || "Admin").split(" ")[0];
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const cards = [
    ["Total Revenue", money(m.revenue), "Lifetime store sales"],
    ["Total Orders", m.orders ?? 0, "All-time orders placed"],
    ["Pending Orders", m.pendingOrders ?? 0, "Awaiting fulfilment"],
    ["Customers", m.customers ?? 0, "Registered shoppers"],
    ["Total Products", m.products ?? 0, "Live in catalogue"],
    ["Low / Out of Stock", m.lowStock ?? 0, "Needs attention"],
  ];

  return (
    <>
      <section className="dash-hero">
        <div className="dash-hero-glow" aria-hidden="true" />
        <div className="dash-hero-main">
          <p className="dash-hero-kicker">
            <Sparkles size={14} /> Executive overview
          </p>
          <h2>
            Good to see you, {firstName}.<em> Here&apos;s your store today.</em>
          </h2>
          <p className="dash-hero-copy">
            A calm, clear view of revenue, orders and inventory — updated live
            as your customers shop.
          </p>
        </div>
        <div className="dash-hero-side">
          <span className="dash-date">{today}</span>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => onNavigate("products")}
          >
            Manage catalogue <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      <div className="kpi-grid">
        {cards.map(([label, value, hint], index) => {
          const Icon = icons[index];
          return (
            <div
              className={`kpi-card ${index === 0 ? "featured" : ""}`}
              key={label}
            >
              <div className="kpi-meta">
                <span>{label}</span>
                <strong>{value}</strong>
                <small>{hint}</small>
              </div>
              <span className={`kpi-icon ${tones[index]}`} aria-hidden="true">
                <Icon size={21} />
              </span>
            </div>
          );
        })}
      </div>

      <div className="section-label">
        <span>Quick actions</span>
        <i />
      </div>
      <div className="quick-grid" aria-label="Quick actions">
        <button
          type="button"
          className="quick-btn"
          onClick={() => onNavigate("products")}
        >
          <Package size={17} />
          <span className="quick-meta">
            <strong>Products</strong>
            <small>Add or manage items</small>
          </span>
          <ArrowUpRight size={16} className="quick-arrow" />
        </button>
        <button
          type="button"
          className="quick-btn"
          onClick={() => onNavigate("orders")}
        >
          <ShoppingBag size={17} />
          <span className="quick-meta">
            <strong>Orders</strong>
            <small>Review latest orders</small>
          </span>
          <ArrowUpRight size={16} className="quick-arrow" />
        </button>
        <button
          type="button"
          className="quick-btn"
          onClick={() => onNavigate("inventory")}
        >
          <Boxes size={17} />
          <span className="quick-meta">
            <strong>Inventory</strong>
            <small>Check stock levels</small>
          </span>
          <ArrowUpRight size={16} className="quick-arrow" />
        </button>
        <button
          type="button"
          className="quick-btn"
          onClick={() => onNavigate("customers")}
        >
          <Users size={17} />
          <span className="quick-meta">
            <strong>Customers</strong>
            <small>View your shoppers</small>
          </span>
          <ArrowUpRight size={16} className="quick-arrow" />
        </button>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div>
            <h2>Recent orders</h2>
            <span>Latest activity from your store</span>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate("orders")}
          >
            Manage all orders <ArrowRight size={15} />
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => {
                const name = o.user?.name || "Guest";
                return (
                  <tr key={o._id || o.orderId}>
                    <td>
                      <span className="order-id">{o.orderId}</span>
                    </td>
                    <td>
                      <div className="person-cell">
                        <span className="avatar">
                          {name.slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                          <strong>{name}</strong>
                          <small className="secondary-text">
                            {o.user?.email || ""}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>{o.items?.length || 0} item(s)</td>
                    <td>
                      <span className="pay-tag">{o.paymentMethod || "—"}</span>
                    </td>
                    <td>
                      <span className={`badge ${statusTone(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <strong className="money">{money(o.payable)}</strong>
                    </td>
                    <td className="secondary-text">
                      {formatDate(o.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {recentOrders.length === 0 && (
            <div className="empty">No orders placed yet.</div>
          )}
        </div>
      </div>
    </>
  );
}
