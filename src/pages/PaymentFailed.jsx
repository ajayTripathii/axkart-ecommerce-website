import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  AlertCircle,
  RotateCcw,
  CreditCard,
  ShoppingCart,
  ChevronDown,
  Copy,
} from "lucide-react";
import { ALL_PRODUCTS, inr } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import ProductCard from "../components/ProductCard.jsx";

const FAQS = [
  ["Why did my payment fail?", "Payments can fail due to bank server downtime, incorrect UPI PIN, or daily transaction limit."],
  ["My money was deducted but the order is not confirmed. What should I do?", "Do not worry! Any deducted amount for an unconfirmed order is auto-refunded within 3–7 business days."],
  ["How long will it take to get a refund?", "UPI refunds usually reflect within 24–48 hours; card/netbanking refunds take 3–7 business days."],
  ["Can I try another payment method?", "Yes, click 'Change Payment Method' to use another UPI app, card, or Cash on Delivery."],
];

export default function PaymentFailed() {
  const navigate = useNavigate();
  const cart = useCart();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/cart">Cart</Link> <ChevronRight size={14} />
        <Link to="/checkout">Checkout</Link> <ChevronRight size={14} />
        <span>Payment Failed</span>
      </div>

      {/* Failed Hero */}
      <div className="status-hero failed status-hero-split">
        <img src="/assets/banner-payment-failed.jpg" alt="Payment Failed" className="status-hero-art" />
        <div className="status-hero-copy">
          <h1>Payment <span>Failed!</span></h1>
          <p>Oops! We couldn&apos;t complete your payment. Don&apos;t worry, your order is not confirmed yet.</p>
          <div className="hero-cta-row">
            <button type="button" className="btn-orange lg" onClick={() => navigate("/checkout")}>
              <RotateCcw size={16} /> Retry Payment (₹4,356)
            </button>
            <button type="button" className="btn-outline-blue lg" onClick={() => navigate("/checkout")}>
              <CreditCard size={16} /> Change Payment Method
            </button>
          </div>
          <div className="refund-note">
            ⓘ <b>Note:</b> If any amount has been deducted from your account, it will be automatically refunded by your bank within 3–7 business days.
          </div>
        </div>
      </div>

      {/* Attempt Details & What Next */}
      <div className="split-two">
        <div className="section-card">
          <h3>Payment Attempt Details</h3>
          <div className="detail-kv">
            <div><span>Order ID</span><b>AXK26873942 <button type="button" onClick={() => cart.showToast("Copied Order ID")}><Copy size={13} /></button></b></div>
            <div><span>Attempt Time</span><b>06 Dec 2026, 11:24 AM</b></div>
            <div><span>Payment Method</span><b>UPI (Google Pay)</b></div>
            <div><span>Amount</span><b>₹4,356</b></div>
            <div><span>Transaction ID</span><b>GPAY17440292456</b></div>
            <div><span>Status</span><span className="tag-red">Failed</span></div>
            <div><span>Failure Reason</span><b>Payment declined by bank / UPI</b></div>
          </div>
        </div>

        <div className="section-card">
          <h3>What Can You Do Next?</h3>
          <div className="next-links">
            <Link to="/checkout" className="next-link-card">
              <RotateCcw size={18} className="blue" />
              <div><b>Retry the Payment</b><small>Try again using the same or a different payment method.</small></div>
              <ChevronRight size={16} />
            </Link>
            <Link to="/checkout" className="next-link-card">
              <CreditCard size={18} className="blue" />
              <div><b>Use Another Payment Method</b><small>Pay via Card, Net Banking, Wallet or COD (if available).</small></div>
              <ChevronRight size={16} />
            </Link>
            <Link to="/cart" className="next-link-card">
              <ShoppingCart size={18} className="blue" />
              <div><b>Return to Cart</b><small>Review your items or make changes before payment.</small></div>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Summary & Price */}
      <div className="split-two">
        <div className="section-card">
          <h3>Your Order Summary <span className="red-txt">(Not Confirmed)</span></h3>
          <div className="chk-items">
            {ALL_PRODUCTS.slice(0, 3).map((item) => (
              <div className="chk-item-row" key={item.id}>
                <div className="chk-item-img"><ProductVisual type={item.visual} /></div>
                <div className="chk-item-info">
                  <b>{item.name}</b>
                  <small>{item.specs}</small>
                </div>
                <div className="chk-item-right">
                  <b className="red">{inr(item.price)}</b>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <h3>Price Details</h3>
          <div className="sum-row"><span>Total MRP (3 Items)</span><b>₹8,397</b></div>
          <div className="sum-row"><span>Product Discount</span><b className="green">−₹3,900</b></div>
          <div className="sum-row"><span>Coupon Discount (AX200)</span><b className="green">−₹200</b></div>
          <div className="sum-row"><span>Delivery Charges</span><b>₹40</b></div>
          <div className="sum-row"><span>Platform Fee</span><b>₹19</b></div>
          <div className="sum-total"><span>Total Payable</span><b className="red">₹4,356</b></div>
        </div>
      </div>

      {/* FAQs */}
      <div className="section-card">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="faq-item">
              <button type="button" className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <span>Q. {q}</span>
                <ChevronDown size={16} />
              </button>
              {openFaq === i && <p className="faq-a">{a}</p>}
            </div>
          ))}
        </div>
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
