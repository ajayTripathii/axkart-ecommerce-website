import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Copy,
  CheckCircle2,
  Truck,
  XCircle,
  Download,
  RotateCcw,
  ShoppingCart,
} from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { ALL_PRODUCTS, inr } from "../data.js";
import { useCart } from "../cart.jsx";

export default function OrderDetail() {
  const cart = useCart();

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/orders">My Orders</Link> <ChevronRight size={14} />
        <span>Order Details</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          <div className="order-detail-banner">
            <div>
              <h1>Order Details</h1>
              <p>
                Order ID: <b>AXK26873942</b>{" "}
                <button type="button" onClick={() => cart.showToast("Copied Order ID")}><Copy size={13} /></button>
              </p>
              <small>Placed on: 06 Dec 2026, 11:24 AM</small>
            </div>
            <div className="confirmed-pill">
              <CheckCircle2 size={20} className="green" />
              <div>
                <b>Order Confirmed</b>
                <small>Your order has been confirmed and is being processed.</small>
              </div>
            </div>
          </div>

          <div className="kpi-four">
            <div className="kpi-card"><div><small>Total Amount Paid</small><b className="red">₹4,356</b></div></div>
            <div className="kpi-card"><div><small>Payment Method</small><b>UPI (Google Pay)</b></div></div>
            <div className="kpi-card"><div><small>Shipments</small><b>2 Packages</b></div></div>
            <div className="kpi-card"><div><small>Expected Delivery</small><b>10 – 13 Dec 2026</b></div></div>
          </div>

          {/* 6-step Order Status */}
          <div className="section-card">
            <h3>Order Status</h3>
            <div className="journey-row">
              <div className="j-step done"><span>✓</span><b>Order Placed</b><small>06 Dec, 11:24 AM</small></div>
              <div className="j-line" />
              <div className="j-step done"><span>✓</span><b>Confirmed</b><small>06 Dec, 11:28 AM</small></div>
              <div className="j-line" />
              <div className="j-step active"><span>⚙</span><b>Processing</b><small>Preparing order</small></div>
              <div className="j-line" />
              <div className="j-step"><span>📦</span><b>Packed</b><small>Soon</small></div>
              <div className="j-line" />
              <div className="j-step"><span>🚚</span><b>Shipped</b><small>On the way</small></div>
              <div className="j-line" />
              <div className="j-step"><span>🛡</span><b>Delivered</b><small>Enjoy</small></div>
            </div>
          </div>

          {/* Purchased Items */}
          <div className="section-card">
            <h3>Purchased Items (3 Products)</h3>
            <div className="chk-items">
              {ALL_PRODUCTS.slice(0, 3).map((item) => (
                <div className="chk-item-row" key={item.id}>
                  <div className="chk-item-img"><ProductVisual type={item.visual} /></div>
                  <div className="chk-item-info">
                    <b>{item.name}</b>
                    <small>{item.specs} · Qty: 1</small>
                  </div>
                  <div className="chk-item-right">
                    <b className="red">{inr(item.price)}</b>
                    <s>{inr(item.mrp)}</s>
                  </div>
                </div>
              ))}
            </div>

            <div className="quick-action-strip">
              <button type="button" className="btn-blue sm" onClick={() => cart.showToast("Shipment is in Lucknow Hub")}><Truck size={14} /> Track Order</button>
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Cancel request submitted")}><XCircle size={14} /> Cancel Order</button>
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Invoice downloaded")}><Download size={14} /> Download Invoice</button>
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Return window is active for 7 days")}><RotateCcw size={14} /> Return / Replace</button>
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.add(ALL_PRODUCTS[0])}><ShoppingCart size={14} /> Buy Again</button>
            </div>
          </div>

          {/* Address, Billing, Payment */}
          <div className="promo-trio">
            <div className="section-card">
              <h4>Delivery Address</h4>
              <b>Suraj Kumar (Home) <span className="tag-green">Default</span></b>
              <p className="muted-p">H.No. 45, Gomti Nagar, Lucknow, Uttar Pradesh – 226010</p>
              <p className="muted-p">📞 +91 98XXXXXX10</p>
            </div>
            <div className="section-card">
              <h4>Billing Details</h4>
              <b>Same as Delivery Address</b>
              <p className="muted-p">Billing Name: Suraj Kumar<br />GST: Not Provided</p>
            </div>
            <div className="section-card">
              <h4>Payment Information</h4>
              <b>UPI (Google Pay) <span className="tag-green">✓ Paid</span></b>
              <p className="muted-p">Transaction ID: GPAY268739420126<br />Payment Amount: ₹4,356</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
