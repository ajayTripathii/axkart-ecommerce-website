import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ShoppingCart,
  CreditCard,
  CheckCircle2,
  Lock,
  Truck,
  Zap,
  Tag,
  Plus,
  Building2,
  Banknote,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ALL_PRODUCTS, inr } from "../data.js";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { apiFetch, getToken } from "../api.js";
import ProductVisual from "../components/ProductVisual.jsx";
import ProductCard from "../components/ProductCard.jsx";

function UpiLogo() {
  return (
    <svg width="46" height="24" viewBox="0 0 72 28" aria-label="UPI" style={{ flexShrink: 0 }}>
      <text
        x="4"
        y="21"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="19"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="-0.5"
        fill="#097939"
      >
        UPI
      </text>
      <path d="M52 6l7 8-9.5 8 2.5-16z" fill="#f37021" />
      <path d="M47 6l7 8-9.5 8 2.5-16z" fill="#097939" opacity="0.92" />
    </svg>
  );
}

function GPayLogo({ compact = false }) {
  const s = compact ? 22 : 32;
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

function PhonePeLogo({ compact = false }) {
  const s = compact ? 22 : 32;
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="24" cy="24" r="22" fill="#5f259f" />
      <text x="24" y="31" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="sans-serif">पे</text>
    </svg>
  );
}

function PaytmLogo({ compact = false }) {
  const w = compact ? 44 : 58;
  const h = compact ? 22 : 32;
  return (
    <svg width={w} height={h} viewBox="0 0 80 32" aria-hidden="true" style={{ flexShrink: 0 }}>
      <text x="40" y="22" textAnchor="middle" fontSize="19" fontWeight="900" fontFamily="sans-serif">
        <tspan fill="#002970">Pay</tspan>
        <tspan fill="#00baf2">tm</tspan>
      </text>
    </svg>
  );
}

function BhimLogo({ compact = false }) {
  const s = compact ? 22 : 32;
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M14 8l14 16-14 16V8z" fill="#f37021" />
      <path d="M23 8l14 16-14 16V8z" fill="#097939" />
    </svg>
  );
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

function getInitials(name) {
  const parts = String(name || "AX").trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("") || "AX";
}

function formatDeliveryRange(minDays, maxDays) {
  const fmt = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  };
  return `${fmt(minDays)} – ${fmt(maxDays)}`;
}

export default function Checkout() {
  const cart = useCart();
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [selectedAddr, setSelectedAddr] = useState(
    () => cart.addresses.find((a) => a.primary)?.id || cart.addresses[0]?.id || "",
  );
  const [deliveryOpt, setDeliveryOpt] = useState("standard");
  const [payMethod, setPayMethod] = useState("upi");
  const [upiApp, setUpiApp] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [useWallet, setUseWallet] = useState(false);
  const [useRewards, setUseRewards] = useState(false);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!cart.addresses.length) return;
    const exists = cart.addresses.some((a) => a.id === selectedAddr);
    if (!exists) {
      const def = cart.addresses.find((a) => a.primary) || cart.addresses[0];
      if (def) setSelectedAddr(def.id);
    }
  }, [cart.addresses, selectedAddr]);

  const subtotal = cart.selectedTotal;
  const mrpTotal = cart.selectedMrpTotal;
  const productDiscount = Math.max(0, mrpTotal - subtotal);
  const couponOff = subtotal >= 500 ? 200 : 0;
  const deliveryFee = deliveryOpt === "express" ? 79 : 0;
  const platformFee = subtotal > 0 ? 19 : 0;
  const walletOff = useWallet ? Math.min(Number(user?.walletCredit || 0), subtotal) : 0;
  const rewardOff = useRewards ? Math.floor(Math.min(Number(user?.rewardPoints || 0), 450) / 10) : 0;
  const payable = Math.max(0, subtotal - couponOff + deliveryFee + platformFee - walletOff - rewardOff);

  if (cart.selectedItems.length === 0) {
    return (
      <div className="container page-stack">
        <div className="breadcrumb">
          <Link to="/">Home</Link> <ChevronRight size={14} />
          <Link to="/cart">Cart</Link> <ChevronRight size={14} />
          <span>Checkout</span>
        </div>

        {/* Amazon.in-style Empty Cart / Checkout Section */}
        <div className="amz-empty-checkout">
          <div className="amz-empty-ico">
            <ShoppingCart size={44} strokeWidth={1.6} />
          </div>
          <div className="amz-empty-copy">
            <h1>Your AXKART Cart is empty.</h1>
            <p>
              Add items to your cart or select items in your cart before proceeding to checkout.
              You can also check your Saved for later items in your Cart.
            </p>
            <div className="amz-empty-actions">
              <Link to="/products" className="btn-orange lg">
                Continue shopping <ArrowRight size={16} />
              </Link>
              <Link to="/cart" className="btn-outline-blue lg">
                Go to Cart
              </Link>
            </div>
          </div>
        </div>

        <div className="section-card">
          <div className="sec-head">
            <h2>Recommended for You</h2>
            <Link to="/products" className="sec-link">View All →</Link>
          </div>
          <div className="prod-grid five">
            {ALL_PRODUCTS.slice(0, 5).map((p) => (
              <ProductCard key={p.id} p={p} compact />
            ))}
          </div>
        </div>
      </div>
    );
  }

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
              <div className="acc-avatar sm">{getInitials(user?.name)}</div>
              <div>
                <b>{user?.name || "Guest User"}</b>
                <small>
                  {user?.phone ? `+91 ${normalizePhone(user.phone)}` : "No mobile added"}{" "}
                  {user?.phone && <span className="verified-pill sm">✓ Verified</span>}
                  {user?.email ? ` · ${user.email}` : ""}
                </small>
              </div>
            </div>
          </div>

          {/* 2. Delivery Address */}
          <div className="checkout-card">
            <div className="chk-head">
              <b>2. Delivery Address</b>
            </div>
            {cart.addresses.length === 0 ? (
              <p className="muted-p">No saved delivery address found. Please add one to place your order.</p>
            ) : (
              <div className="addr-radio-list">
                {cart.addresses.map((a) => (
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
                      <small>{a.name} | {String(a.phone || "").includes("X") ? (user?.phone || "9876543210") : a.phone}</small>
                    </div>
                  </label>
                ))}
              </div>
            )}
            <Link to="/address-form" state={{ from: "/checkout" }} className="add-addr-dashed">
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
                  <small>Estimated delivery: {formatDeliveryRange(3, 5)}</small>
                </div>
              </label>
              <label className={`deliv-opt ${deliveryOpt === "express" ? "on" : ""}`}>
                <input type="radio" name="deliv" checked={deliveryOpt === "express"} onChange={() => setDeliveryOpt("express")} />
                <Zap size={18} className="orange" />
                <div>
                  <b>Express Delivery <span className="orange">₹79</span></b>
                  <small>Get it by: {formatDeliveryRange(1, 2)}</small>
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
                <div><b>AXKART Wallet</b><small>Available: {inr(user?.walletCredit ?? 0)}</small></div>
              </label>
              <label className="wallet-box">
                <input type="checkbox" checked={useRewards} onChange={(e) => setUseRewards(e.target.checked)} />
                <div><b>Reward Points</b><small>Available: {user?.rewardPoints ?? 0} Points = {inr(Math.floor(Math.min(Number(user?.rewardPoints || 0), 450) / 10))}</small></div>
              </label>
            </div>

            <div className="pay-methods">
              {/* UPI Premium Option */}
              <div
                className={`pay-opt pay-opt-col ${payMethod === "upi" ? "on" : ""}`}
                onClick={() => setPayMethod("upi")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setPayMethod("upi"); }}
              >
                <div className="pay-opt-head">
                  <div className="pay-opt-left">
                    <input
                      type="radio"
                      name="pay"
                      checked={payMethod === "upi"}
                      onChange={() => setPayMethod("upi")}
                    />
                    <UpiLogo />
                    <div className="pay-opt-title">
                      <b>UPI (Google Pay / PhonePe / Paytm / BHIM)</b>
                      <small>Instant payment via any UPI app or UPI ID</small>
                    </div>
                  </div>
                  <div className="pay-brand-badges">
                    <GPayLogo compact />
                    <PhonePeLogo compact />
                    <PaytmLogo compact />
                    <BhimLogo compact />
                  </div>
                </div>

                {payMethod === "upi" && (
                  <div className="upi-premium-box" onClick={(e) => e.stopPropagation()}>
                    <div className="upi-apps-grid">
                      {[
                        { id: "gpay", label: "Google Pay", icon: <GPayLogo /> },
                        { id: "phonepe", label: "PhonePe", icon: <PhonePeLogo /> },
                        { id: "paytm", label: "Paytm", icon: <PaytmLogo /> },
                        { id: "bhim", label: "BHIM / Other", icon: <BhimLogo /> },
                      ].map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          className={`upi-app-btn ${upiApp === app.id ? "on" : ""}`}
                          onClick={() => setUpiApp(app.id)}
                        >
                          {app.icon}
                          <span>{app.label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="upi-id-row">
                      <input
                        type="text"
                        placeholder="Optional: Enter UPI ID (e.g. name@okaxis)"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                    <div className="upi-secure-note">
                      <ShieldCheck size={14} /> 100% Secure NPCI UPI Gateway · Zero extra charges
                    </div>
                  </div>
                )}
              </div>

              {/* Card */}
              <label className={`pay-opt ${payMethod === "card" ? "on" : ""}`}>
                <input type="radio" name="pay" checked={payMethod === "card"} onChange={() => setPayMethod("card")} />
                <CreditCard size={20} className="blue" />
                <div className="pay-opt-title" style={{ flex: 1 }}>
                  <b>Credit / Debit / ATM Card</b>
                  <small>Visa, Mastercard, RuPay &amp; Maestro supported</small>
                </div>
              </label>

              {/* Net Banking */}
              <label className={`pay-opt ${payMethod === "net" ? "on" : ""}`}>
                <input type="radio" name="pay" checked={payMethod === "net"} onChange={() => setPayMethod("net")} />
                <Building2 size={20} className="blue" />
                <div className="pay-opt-title" style={{ flex: 1 }}>
                  <b>Net Banking</b>
                  <small>HDFC, ICICI, SBI, Axis &amp; 50+ Indian banks</small>
                </div>
              </label>

              {/* COD */}
              <label className={`pay-opt ${payMethod === "cod" ? "on" : ""}`}>
                <input type="radio" name="pay" checked={payMethod === "cod"} onChange={() => setPayMethod("cod")} />
                <Banknote size={20} className="green" />
                <div className="pay-opt-title" style={{ flex: 1 }}>
                  <b>Cash on Delivery</b>
                  <small>Pay via cash or UPI QR at your doorstep</small>
                </div>
              </label>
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

            <div className="save-banner" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Sparkles size={15} /> You will save {inr(productDiscount + couponOff + walletOff + rewardOff)} on this order!
            </div>

            <button
              type="button"
              className="btn-orange block lg"
              disabled={placing}
              onClick={async () => {
                if (placing) return;
                if (!getToken()) {
                  navigate("/login", { state: { from: "/checkout" } });
                  return;
                }
                if (!cart.selectedItems.length) {
                  cart.showToast("Select at least one item to continue.");
                  return;
                }
                const addr = cart.addresses.find((a) => a.id === selectedAddr) || cart.addresses[0];
                if (!addr || !addr.line || !addr.city || !addr.pin) {
                  cart.showToast("Please add a delivery address before placing your order.");
                  return;
                }
                const addrPhone = normalizePhone(addr.phone);
                const cleanContact = normalizePhone(user?.phone || addr?.phone || "");
                if (cleanContact.length !== 10) {
                  cart.showToast("Please ensure a valid 10-digit mobile number is on your account or address.");
                  return;
                }

                setPlacing(true);
                const orderRes = await apiFetch("/api/orders", {
                  method: "POST",
                  body: JSON.stringify({
                    items: cart.selectedItems,
                    address: { ...addr, phone: addrPhone.length === 10 ? addrPhone : cleanContact },
                    deliveryOption: deliveryOpt,
                    paymentMethod: payMethod,
                    useWallet,
                    useRewards,
                    couponCode: "AX200",
                  }),
                });

                if (!orderRes.ok) {
                  setPlacing(false);
                  cart.showToast(orderRes.error || "Order placement failed");
                  return;
                }

                const order = orderRes.data.order;
                if (payMethod === "cod") {
                  await Promise.all([cart.refreshStore(), refreshUser()]);
                  setPlacing(false);
                  navigate(`/order-success?orderId=${encodeURIComponent(order.orderId)}`, { state: { order } });
                  return;
                }

                const paymentRes = await apiFetch("/api/payments/razorpay/order", {
                  method: "POST",
                  body: JSON.stringify({ orderId: order.orderId }),
                });
                if (!paymentRes.ok) {
                  setPlacing(false);
                  cart.showToast(paymentRes.error || "Unable to start secure payment.");
                  return;
                }

                const scriptReady = await loadRazorpay();
                if (!scriptReady) {
                  setPlacing(false);
                  cart.showToast("Payment checkout could not load. Check your connection and try again.");
                  return;
                }

                let paymentVerificationStarted = false;
                const checkout = new window.Razorpay({
                  key: paymentRes.data.keyId,
                  amount: paymentRes.data.providerOrder.amount,
                  currency: paymentRes.data.providerOrder.currency,
                  name: "AXKART",
                  description: `Order ${order.orderId}`,
                  order_id: paymentRes.data.providerOrder.id,
                  prefill: {
                    name: user?.name || addr?.name || "",
                    email: user?.email || "",
                    contact: cleanContact,
                  },
                  theme: { color: "#e85d2a" },
                  handler: async (response) => {
                    if (paymentVerificationStarted) return;
                    paymentVerificationStarted = true;
                    try {
                      const verifyRes = await apiFetch("/api/payments/razorpay/verify", {
                        method: "POST",
                        body: JSON.stringify(response),
                      });
                      setPlacing(false);
                      if (!verifyRes.ok) {
                        navigate(`/payment-failed?orderId=${encodeURIComponent(order.orderId)}&status=pending`, { state: { order, reason: verifyRes.error || "We could not verify the payment with the provider." } });
                        return;
                      }
                      await Promise.all([cart.refreshStore(), refreshUser()]);
                      navigate(`/order-success?orderId=${encodeURIComponent(order.orderId)}`);
                    } catch {
                      setPlacing(false);
                      navigate(`/payment-failed?orderId=${encodeURIComponent(order.orderId)}&status=pending`, { state: { order, reason: "Payment verification could not reach the server. Please retry or contact support before paying again." } });
                    }
                  },
                  modal: {
                    ondismiss: async () => {
                      await apiFetch("/api/payments/razorpay/fail", {
                        method: "POST",
                        body: JSON.stringify({ razorpay_order_id: paymentRes.data.providerOrder.id, status: "cancelled", reason: "You cancelled or closed the Razorpay checkout before completing payment." }),
                      });
                      setPlacing(false);
                      navigate(`/payment-failed?orderId=${encodeURIComponent(order.orderId)}&status=cancelled`, { state: { order, status: "cancelled", reason: "You cancelled or closed the payment window before completing the transaction." } });
                    },
                  },
                });
                checkout.on("payment.failed", async (event) => {
                  await apiFetch("/api/payments/razorpay/fail", {
                    method: "POST",
                    body: JSON.stringify({ razorpay_order_id: paymentRes.data.providerOrder.id, status: "failed", reason: event?.error?.description || event?.error?.reason || "The bank or payment provider declined this transaction." }),
                  });
                  await cart.refreshStore();
                  setPlacing(false);
                  navigate(`/payment-failed?orderId=${encodeURIComponent(order.orderId)}&status=failed`, { state: { order, reason: event?.error?.description || "The bank or payment provider declined this transaction." } });
                });
                checkout.open();
              }}
            >
              <Lock size={15} /> {placing ? "Opening secure checkout..." : payMethod === "cod" ? "Place order with COD →" : `Pay ${inr(payable)} securely →`}
            </button>

          </div>
        </aside>
      </div>
    </div>
  );
}
