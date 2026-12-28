import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ShoppingCart,
  MapPin,
  CreditCard,
  CheckCircle2,
  Lock,
  Truck,
  Zap,
  Tag,
  Plus,
} from "lucide-react";
import { inr } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "../components/ProductVisual.jsx";

export default function Checkout() {
  const cart = useCart();
  const navigate = useNavigate();

  const [selectedAddr, setSelectedAddr] = useState(cart.addresses[0]?.id || 1);
  const [deliveryOpt, setDeliveryOpt] = useState("standard");
  const [payMethod, setPayMethod] = useState("upi");
  const [useWallet, setUseWallet] = useState(false);
  const [useRewards, setUseRewards] = useState(false);

  const subtotal = cart.total || 4497;
  const mrpTotal = cart.mrpTotal || 8397;
  const productDiscount = Math.max(0, mrpTotal - subtotal);
  const couponOff = 200;
  const deliveryFee = deliveryOpt === "express" ? 79 : 0;
  const platformFee = 19;
  const walletOff = useWallet ? 150 : 0;
  const rewardOff = useRewards ? 45 : 0;
  const payable = Math.max(0, subtotal - couponOff + deliveryFee + platformFee - walletOff - rewardOff);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/cart">Cart</Link> <ChevronRight size={14} />
        <span>Checkout</span>
      </div>

      {/* 4-Step Progress */}
      <div className="step-tracker">
        <div className="step-node done">
          <span className="step-circle"><CheckCircle2 size={16} /></span>
          <b>1. Cart</b>
          <small>{cart.count} Items</small>
        </div>
        <div className="step-line done" />
        <div className="step-node done">
          <span className="step-circle"><CheckCircle2 size={16} /></span>
          <b>2. Address</b>
          <small>Selected</small>
        </div>
        <div className="step-line done" />
        <div className="step-node active">
          <span className="step-circle"><CreditCard size={16} /></span>
          <b>3. Payment</b>
          <small>Complete Your Order</small>
        </div>
        <div className="step-line" />
        <div className="step-node">
          <span className="step-circle"><ShoppingCart size={16} /></span>
          <b>4. Order Confirmation</b>
        </div>
      </div>

      <div className="page-title-row">
        <div>
          <h1>Checkout</h1>
          <p>Review your order, confirm address and make a secure payment.</p>
        </div>
        <span className="secure-pill"><Lock size={14} /> 100% Secure Checkout</span>
      </div>

      <div className="cart-layout">
        <div className="cart-left">
          {/* 1. Contact Info */}
          <div className="checkout-card">
            <div className="chk-head">
              <b>1. Contact Information</b>
              <Link to="/complete-profile" className="link-blue">Edit</Link>
            </div>
            <div className="contact-box">
              <div className="acc-avatar sm">SK</div>
              <div>
                <b>Suraj Kumar</b>
                <small>+91 98XXXXXX10 <span className="verified-pill sm">✓ Verified</span> · suraj@axsemai.in</small>
              </div>
            </div>
          </div>

          {/* 2. Delivery Address */}
          <div className="checkout-card">
            <div className="chk-head">
              <b>2. Delivery Address</b>
            </div>
            <div className="addr-radio-list">
              {cart.addresses.slice(0, 2).map((a) => (
                <label key={a.id} className={`addr-radio ${selectedAddr === a.id ? "on" : ""}`}>
                  <input
                    type="radio"
                    name="addr"
                    checked={selectedAddr === a.id}
                    onChange={() => setSelectedAddr(a.id)}
                  />
                  <div>
                    <b>{a.type} {a.primary && <span className="tag-green">Default</span>}</b>
                    <small>{a.line}, {a.city}, {a.state} – {a.pin}</small>
                    <small>{a.name} | {a.phone}</small>
                  </div>
                </label>
              ))}
            </div>
            <Link to="/address-form" className="add-addr-dashed">
              <Plus size={15} /> Add New Delivery Address
            </Link>
          </div>

          {/* 3. Delivery Options */}
          <div className="checkout-card">
            <div className="chk-head"><b>3. Delivery Options</b></div>
            <div className="deliv-opt-grid">
              <label className={`deliv-opt ${deliveryOpt === "standard" ? "on" : ""}`}>
                <input type="radio" name="deliv" checked={deliveryOpt === "standard"} onChange={() => setDeliveryOpt("standard")} />
                <Truck size={18} className="orange" />
                <div>
                  <b>Standard Delivery <span className="green">FREE</span></b>
                  <small>Estimated delivery: 09 – 11 Dec 2026</small>
                </div>
              </label>
              <label className={`deliv-opt ${deliveryOpt === "express" ? "on" : ""}`}>
                <input type="radio" name="deliv" checked={deliveryOpt === "express"} onChange={() => setDeliveryOpt("express")} />
                <Zap size={18} className="orange" />
                <div>
                  <b>Express Delivery <span className="orange">₹79</span></b>
                  <small>Get it by: 08 – 09 Dec 2026</small>
                </div>
              </label>
            </div>
          </div>

          {/* 4. Order Review */}
          <div className="checkout-card">
            <div className="chk-head"><b>4. Order Review ({cart.count} Items)</b></div>
            <div className="chk-items">
              {cart.items.map((item) => (
                <div className="chk-item-row" key={item.id}>
                  <div className="chk-item-img"><ProductVisual type={item.visual} /></div>
                  <div className="chk-item-info">
                    <b>{item.name}</b>
                    <small>{item.specs}</small>
                  </div>
                  <div className="chk-item-right">
                    <b>{inr(item.price)}</b>
                    <small>Qty: {item.qty || 1}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Offers & Payment */}
          <div className="checkout-card">
            <div className="chk-head"><b>5. Offers, Wallet &amp; Payment Method</b></div>
            <div className="coupon-applied-box">
              <span><Tag size={15} /> <b>AX200</b> Coupon Applied Successfully! You saved ₹200.</span>
            </div>
            <div className="wallet-checks">
              <label className="wallet-box">
                <input type="checkbox" checked={useWallet} onChange={(e) => setUseWallet(e.target.checked)} />
                <div><b>AXKART Wallet</b><small>Available: ₹150</small></div>
              </label>
              <label className="wallet-box">
                <input type="checkbox" checked={useRewards} onChange={(e) => setUseRewards(e.target.checked)} />
                <div><b>Reward Points</b><small>Available: 450 Points = ₹45</small></div>
              </label>
            </div>

            <div className="pay-methods">
              {[
                ["upi", "UPI (Google Pay / PhonePe / Paytm)"],
                ["card", "Credit / Debit / ATM Card"],
                ["net", "Net Banking"],
                ["cod", "Cash on Delivery"],
              ].map(([id, label]) => (
                <label key={id} className={`pay-opt ${payMethod === id ? "on" : ""}`}>
                  <input type="radio" name="pay" checked={payMethod === id} onChange={() => setPayMethod(id)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Summary */}
        <aside className="cart-right">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="sum-row"><span>Total MRP ({cart.count} Items)</span><b>{inr(mrpTotal)}</b></div>
            <div className="sum-row"><span>Product Discount</span><b className="green">−{inr(productDiscount)}</b></div>
            <div className="sum-row"><span>Subtotal</span><b>{inr(subtotal)}</b></div>
            <div className="sum-row"><span>Coupon Discount (AX200)</span><b className="green">−{inr(couponOff)}</b></div>
            {walletOff > 0 && <div className="sum-row"><span>AXKART Wallet</span><b className="green">−{inr(walletOff)}</b></div>}
            {rewardOff > 0 && <div className="sum-row"><span>Reward Points</span><b className="green">−{inr(rewardOff)}</b></div>}
            <div className="sum-row"><span>Delivery Charges</span><b className={deliveryFee === 0 ? "green" : ""}>{deliveryFee === 0 ? "FREE" : inr(deliveryFee)}</b></div>
            <div className="sum-row"><span>Platform Fee</span><b>{inr(platformFee)}</b></div>

            <div className="sum-total">
              <span>Total Payable</span>
              <b>{inr(payable)}</b>
            </div>

            <div className="save-banner">🎉 You will save {inr(productDiscount + couponOff + walletOff + rewardOff)} on this order!</div>

            <button
              type="button"
              className="btn-orange block lg"
              onClick={() => navigate("/order-success")}
            >
              <Lock size={15} /> Pay {inr(payable)} Securely →
            </button>

            <button
              type="button"
              className="btn-outline-red block sm"
              onClick={() => navigate("/payment-failed")}
            >
              Simulate Payment Failure
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
