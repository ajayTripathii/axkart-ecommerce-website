import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import {
  ChevronRight,
  Copy,
  CheckCircle2,
  Truck,
  XCircle,
  Download,
  RotateCcw,
  ShoppingCart,
  MapPin,
  Phone,
  CreditCard,
  Package,
  HelpCircle,
  Check,
} from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { inr } from "../data.js";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { apiFetch, getToken } from "../api.js";

const STEPS = [
  { key: "Confirmed", label: "Order Confirmed" },
  { key: "Processing", label: "Processing" },
  { key: "Packed", label: "Packed" },
  { key: "Shipped", label: "Shipped" },
  { key: "Delivered", label: "Delivered" },
];

const PAYMENT_LABELS = {
  upi: "UPI (Google Pay / PhonePe / Paytm)",
  card: "Credit / Debit Card",
  net: "Net Banking",
  cod: "Cash on Delivery",
};

export default function OrderDetail() {
  const cart = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const targetOrderId = params.orderId || searchParams.get("id") || location.state?.order?.orderId || "";

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    let active = true;
    const url = targetOrderId ? `/api/orders/${targetOrderId}` : "/api/orders";
    apiFetch(url).then((res) => {
      if (!active) return;
      if (res.ok) {
        if (res.data?.order) setOrder(res.data.order);
        else if (Array.isArray(res.data?.orders) && res.data.orders.length > 0) setOrder(res.data.orders[0]);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [targetOrderId]);

  async function handleCancel() {
    if (!order || cancelling) return;
    setCancelling(true);
    const res = await apiFetch(`/api/orders/${order.orderId}/cancel`, { method: "PATCH" });
    setCancelling(false);
    if (!res.ok) {
      cart.showToast(res.error || "Unable to cancel order");
      return;
    }
    setOrder(res.data.order);
    cart.showToast(`Order ${order.orderId} cancelled.`);
  }

  if (loading) {
    return (
      <div className="container page-stack">
        <div className="account-layout">
          <AccountSidebar />
          <div className="account-main">
            <div className="fk-card"><p className="muted-p">Loading order details...</p></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container page-stack">
        <div className="account-layout">
          <AccountSidebar />
          <div className="account-main">
            <div className="fk-card">
              <h2>Order not found</h2>
              <p className="muted-p">Please select an order from your order history.</p>
              <Link to="/orders" className="btn-blue sm">Go to My Orders</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const addr = order.address || {};
  const stepIdx = STEPS.findIndex((s) => s.key === (order.status === "Out for Delivery" ? "Shipped" : order.status));
  const canCancel = !["Delivered", "Cancelled", "Returned & Refunded"].includes(order.status);
  const payLabel = PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod || "Online";
  const mrpTotal = Number(order.mrpTotal || 0);
  const subtotal = Number(order.subtotal || 0);
  const productDiscount = Math.max(0, mrpTotal - subtotal);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/orders">My Orders</Link> <ChevronRight size={14} />
        <span>{order.orderId}</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          {/* Flipkart-style Order Header */}
          <div className="fk-order-hero">
            <div className="fk-order-hero-left">
              <span className="fk-order-hero-icon"><CheckCircle2 size={22} /></span>
              <div>
                <h1>Order {order.status}</h1>
                <p>
                  Order ID: <b>{order.orderId}</b>{" "}
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(order.orderId);
                      cart.showToast("Copied Order ID");
                    }}
                    style={{ background: "none", border: "none", color: "var(--blue)", cursor: "pointer", verticalAlign: "middle" }}
                  >
                    <Copy size={13} />
                  </button>
                  {" · "}Placed on: <b>{order.date}</b>
                </p>
              </div>
            </div>
            <div className="fk-order-hero-right">
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast(`Invoice downloaded (${order.orderId}.pdf)`)}>
                <Download size={14} /> Download Invoice
              </button>
              <Link to="/contact" className="btn-outline-blue sm"><HelpCircle size={14} /> Need Help?</Link>
            </div>
          </div>

          {/* Flipkart 2-Column Layout */}
          <div className="fk-order-grid">
            {/* Left Column: Items & Vertical Tracking Timeline */}
            <div className="fk-order-col">
              <div className="fk-card">
                <div className="fk-card-title">
                  <span className="fk-inline-ico"><Package size={16} className="blue" /> Order Items ({items.length})</span>
                  <span className="tag-green">{order.deliveryText}</span>
                </div>
                {items.map((item, idx) => (
                  <div className="fk-prod-item" key={`${item.id}-${idx}`}>
                    <div className="fk-prod-thumb"><ProductVisual type={item.visual} /></div>
                    <div className="fk-prod-meta">
                      <Link to={`/product?id=${item.id}`}><b>{item.name}</b></Link>
                      <small>{item.specs}</small>
                      <small>Seller: {item.seller || "AXKART Official"} · Qty: {item.qty || 1}</small>
                    </div>
                    <div className="fk-prod-price">
                      <b>{inr(item.price)}</b>
                      {item.mrp > item.price && <s>{inr(item.mrp)}</s>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="fk-card">
                <div className="fk-card-title">
                  <span className="fk-inline-ico"><Truck size={16} className="green" /> Order Status</span>
                  <span className={`status-pill ${order.status.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{order.status}</span>
                </div>

                {order.status === "Cancelled" ? (
                  <p className="muted-p" style={{ color: "var(--red)", fontWeight: 600 }}>
                    {order.deliveryText || "This order was cancelled."}
                  </p>
                ) : (
                  <div className="fk-stepper-v">
                    {STEPS.map((st, idx) => {
                      const isDone = stepIdx > idx || order.status === "Delivered";
                      const isActive = stepIdx === idx && order.status !== "Delivered";
                      return (
                        <div key={st.key} className={`fk-step-v ${isDone ? "done" : isActive ? "active" : ""}`}>
                          <span className="fk-step-dot">{isDone ? <Check size={12} /> : idx + 1}</span>
                          <div className="fk-step-info">
                            <b>{st.label}</b>
                            <small>{idx === 0 ? order.date : isDone ? "Completed" : isActive ? "In progress" : "Pending"}</small>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="quick-action-strip" style={{ marginTop: 16 }}>
                  <button type="button" className="btn-blue sm" onClick={() => cart.showToast(`Status: ${order.status} (${order.deliveryText})`)}><Truck size={14} /> Track Order</button>
                  {canCancel && (
                    <button type="button" className="btn-outline-blue sm" disabled={cancelling} onClick={handleCancel}>
                      <XCircle size={14} /> {cancelling ? "Cancelling..." : "Cancel Order"}
                    </button>
                  )}
                  <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Return window is active for 7 days after delivery")}><RotateCcw size={14} /> Return / Replace</button>
                  <button
                    type="button"
                    className="btn-outline-blue sm"
                    onClick={() => items.forEach((it) => cart.add(it, it.qty || 1))}
                  >
                    <ShoppingCart size={14} /> Buy Again
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Delivery Details & Price Details */}
            <div className="fk-order-col">
              <div className="fk-card">
                <div className="fk-card-title">
                  <span className="fk-inline-ico"><MapPin size={16} className="blue" /> Delivery details</span>
                  {addr.type && <span className="tag-green">{addr.type}</span>}
                </div>
                <b style={{ fontSize: 14.5 }}>{addr.name || user?.name || "Customer"}</b>
                <p className="fk-addr-line">
                  {[addr.line, addr.city, addr.state].filter(Boolean).join(", ")}
                  {addr.pin ? ` – ${addr.pin}` : ""}
                </p>
                <p className="fk-addr-line fk-inline-ico">
                  <Phone size={13} className="blue" />
                  <span>{addr.phone || user?.phone || "Not provided"}</span>
                </p>
              </div>

              <div className="fk-card">
                <div className="fk-card-title">
                  <span className="fk-inline-ico"><CreditCard size={16} className="blue" /> Price details</span>
                  <span className={order.paymentStatus === "paid" ? "tag-green" : "tag-red"}>
                    {order.paymentStatus === "paid" ? "Paid" : order.paymentStatus}
                  </span>
                </div>
                <div className="sum-row"><span>List Price</span><b>{inr(mrpTotal)}</b></div>
                <div className="sum-row"><span>Selling Price</span><b>{inr(subtotal)}</b></div>
                {productDiscount > 0 && <div className="sum-row"><span>Product Discount</span><b className="green">−{inr(productDiscount)}</b></div>}
                {Number(order.couponOff || 0) > 0 && <div className="sum-row"><span>Coupon Discount</span><b className="green">−{inr(order.couponOff)}</b></div>}
                {Number(order.walletOff || 0) > 0 && <div className="sum-row"><span>AXKART Wallet</span><b className="green">−{inr(order.walletOff)}</b></div>}
                {Number(order.rewardOff || 0) > 0 && <div className="sum-row"><span>Reward Points</span><b className="green">−{inr(order.rewardOff)}</b></div>}
                <div className="sum-row"><span>Delivery Fee</span><b className={Number(order.deliveryFee || 0) === 0 ? "green" : ""}>{Number(order.deliveryFee || 0) === 0 ? "FREE" : inr(order.deliveryFee)}</b></div>
                <div className="sum-row"><span>Platform Fee</span><b>{inr(order.platformFee ?? 19)}</b></div>
                <div className="sum-total"><span>Total Amount</span><b className="red">{inr(order.payable)}</b></div>
                <div className="sum-row" style={{ marginTop: 8 }}><span>Payment Method</span><b>{payLabel}</b></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
