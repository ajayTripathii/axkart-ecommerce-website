import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Copy,
  Truck,
  Package,
  Download,
  HelpCircle,
  CreditCard,
  Calendar,
} from "lucide-react";
import { ALL_PRODUCTS, inr } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function OrderSuccess() {
  const cart = useCart();

  return (
    <div className="container page-stack">
      {/* Success Hero */}
      <div className="status-hero success status-hero-split">
        <img src="/assets/banner-order-success.jpg" alt="Order Placed Successfully" className="status-hero-art" />
        <div className="status-hero-copy">
          <div className="status-icon green"><CheckCircle2 size={36} /></div>
          <h1>Order Placed <span>Successfully!</span></h1>
          <p>Thank you for shopping with AXKART. Your order has been confirmed and is now being processed.</p>
          <div className="order-id-pill">
            <span>Order ID: <b>AXK26873942</b></span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText("AXK26873942");
                cart.showToast("Order ID copied!");
              }}
              aria-label="Copy order ID"
            >
              <Copy size={14} />
            </button>
            <span className="sep">|</span>
            <span>Order Date: <b>06 Dec 2026, 11:24 AM</b></span>
          </div>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="kpi-four">
        <div className="kpi-card">
          <CreditCard size={20} className="blue" />
          <div><small>Total Amount Paid</small><b className="red">₹4,356</b></div>
        </div>
        <div className="kpi-card">
          <CreditCard size={20} className="green" />
          <div><small>Payment Method</small><b>UPI (Google Pay)</b></div>
        </div>
        <div className="kpi-card">
          <Calendar size={20} className="blue" />
          <div><small>Expected Delivery</small><b>10 – 13 Dec 2026</b></div>
        </div>
        <div className="kpi-card">
          <CheckCircle2 size={20} className="green" />
          <div><small>Payment Status</small><span className="tag-green">Payment Successful</span></div>
        </div>
      </div>

      {/* Order Journey + Delivery Details */}
      <div className="split-two-wide">
        <div className="section-card">
          <h3>Your Order Journey</h3>
          <div className="journey-row">
            <div className="j-step done"><span>✓</span><b>Order Confirmed</b><small>06 Dec, 11:24 AM</small></div>
            <div className="j-line" />
            <div className="j-step active"><span>⚙</span><b>Processing</b><small>Preparing order</small></div>
            <div className="j-line" />
            <div className="j-step"><span>📦</span><b>Packed</b><small>Will be packed soon</small></div>
            <div className="j-line" />
            <div className="j-step"><span>🚚</span><b>Shipped</b><small>On the way</small></div>
            <div className="j-line" />
            <div className="j-step"><span>🛡</span><b>Delivered</b><small>Enjoy purchase</small></div>
          </div>
        </div>

        <div className="section-card">
          <div className="sec-head">
            <h3>Delivery Details</h3>
            <Link to="/addresses" className="btn-outline-blue sm">Change</Link>
          </div>
          <b>Suraj Kumar <span className="tag-green">Default</span></b>
          <p className="muted-p">H.No. 45, Gomti Nagar, Lucknow, Uttar Pradesh – 226010</p>
          <p className="muted-p">📞 +91 98XXXXXX10</p>
        </div>
      </div>

      {/* Order Items & Summary */}
      <div className="split-two-wide">
        <div className="section-card">
          <h3>Order Items (3 Products)</h3>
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
        </div>

        <div className="section-card">
          <h3>Order Summary</h3>
          <div className="sum-row"><span>Total MRP (3 Items)</span><b>₹8,397</b></div>
          <div className="sum-row"><span>Product Discount</span><b className="green">−₹3,900</b></div>
          <div className="sum-row"><span>Subtotal</span><b>₹4,497</b></div>
          <div className="sum-row"><span>Coupon Discount (AX200)</span><b className="green">−₹200</b></div>
          <div className="sum-row"><span>Delivery Charges</span><b>₹40</b></div>
          <div className="sum-row"><span>Platform Fee</span><b>₹19</b></div>
          <div className="sum-total"><span>Total Amount Paid</span><b className="red">₹4,356</b></div>
          <div className="save-banner">🎁 You saved <b>₹4,041</b> on this order!</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-action-strip">
        <Link to="/orders/detail" className="btn-blue"><Truck size={15} /> Track Order</Link>
        <Link to="/orders/detail" className="btn-outline-blue"><Package size={15} /> View Order Details</Link>
        <button type="button" className="btn-outline-blue" onClick={() => cart.showToast("Invoice downloaded (AXK26873942.pdf)")}>
          <Download size={15} /> Download Invoice
        </button>
        <Link to="/contact" className="btn-outline-blue"><HelpCircle size={15} /> Need Help?</Link>
      </div>

      {/* You May Also Like */}
      <div className="section-card">
        <div className="sec-head">
          <h2>You May Also Like</h2>
          <Link to="/products" className="sec-link">View More →</Link>
        </div>
        <div className="prod-grid five">
          {ALL_PRODUCTS.slice(3, 8).map((p) => (
            <ProductCard key={p.id} p={p} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
