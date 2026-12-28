import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Headphones, Mail, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useCart } from "../cart.jsx";

export function Contact() {
  const cart = useCart();
  const [msg, setMsg] = useState("");
  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>Help &amp; Support</span>
      </div>
      <div
        className="page-hero-banner sm page-banner-with-bg"
        style={{
          backgroundImage: "url(/assets/banners/support-bg.svg)",
        }}
      >
        <div>
          <h1>24×7 Help &amp; Support</h1>
          <p>We&apos;re here to help with orders, returns, payments and seller queries.</p>
        </div>
        <div className="banner-badge-box">
          <CheckCircle2 size={24} />
          <div>
            <b>24×7 Support</b>
            <small>Avg. Reply &lt; 2 mins</small>
          </div>
        </div>
      </div>
      <div className="split-two">
        <form
          className="section-card"
          onSubmit={(e) => {
            e.preventDefault();
            cart.showToast("Support ticket created! We'll respond shortly.");
            setMsg("");
          }}
        >
          <h3>Raise a Support Request</h3>
          <label className="field"><span>Order ID (Optional)</span><input placeholder="e.g. AXK26873942" /></label>
          <label className="field"><span>Your Message *</span><textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe your issue..." /></label>
          <button type="submit" className="btn-orange">Submit Request →</button>
        </form>
        <div className="section-card">
          <h3>Contact Channels</h3>
          <div className="deliv-list">
            <div><Headphones size={18} className="blue" /><span><b>Customer Care</b><small>1800-102-AXKART (24×7)</small></span></div>
            <div><Mail size={18} className="blue" /><span><b>Email Support</b><small>care@axkart.in</small></span></div>
            <div><MapPin size={18} className="blue" /><span><b>Registered Office</b><small>AXSEM SOFTWARES PRIVATE LIMITED, Gomti Nagar, Lucknow 226010</small></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>About &amp; Sell on AXKART</span>
      </div>
      <div className="page-hero-banner soft-blue sm">
        <div>
          <h1>About AXKART — Shop Smart. Live Better.</h1>
          <p>A Brand by AXSEM SOFTWARES PRIVATE LIMITED. Serving 2,500+ cities across India.</p>
        </div>
      </div>
      <div className="section-card">
        <h3>Why Partner with AXKART?</h3>
        <ul className="check-ul">
          <li><CheckCircle2 size={15} /> Low commission &amp; transparent fee structure</li>
          <li><CheckCircle2 size={15} /> Fast 7-day settlement cycles</li>
          <li><CheckCircle2 size={15} /> Pan-India logistics &amp; seller protection</li>
        </ul>
      </div>
    </div>
  );
}

export function LegalDocuments() {
  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>Policies &amp; Legal Documents</span>
      </div>
      <div className="section-card">
        <h1><ShieldCheck size={22} className="blue" /> AXKART Policies</h1>
        <p className="muted-p">Terms &amp; Conditions · Privacy Policy · Shipping Policy · Cancellation &amp; Refund · Warranty Policy</p>
        <ul className="check-ul">
          <li><CheckCircle2 size={15} /> Free delivery on eligible orders above ₹499.</li>
          <li><CheckCircle2 size={15} /> 7-day easy replacement/return on eligible products.</li>
          <li><CheckCircle2 size={15} /> 100% encrypted payments via UPI, Cards, NetBanking &amp; COD.</li>
        </ul>
      </div>
    </div>
  );
}
