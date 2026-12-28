import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  CheckCircle2,
  Gift,
  Zap,
  Heart,
  Package,
  ShieldCheck,
  User,
  Upload,
} from "lucide-react";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { getToken } from "../api.js";

export default function CompleteProfile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "Suraj Kumar");
  const [email, setEmail] = useState(user?.email || "suraj@axkart.in");
  const [lang, setLang] = useState(user?.language || "en");
  const [ref, setRef] = useState("");
  const [optIn, setOptIn] = useState(true);
  const navigate = useNavigate();
  const cart = useCart();

  async function submit(e) {
    e.preventDefault();
    if (getToken()) {
      const res = await updateProfile({ name, email, language: lang });
      if (!res.ok) {
        cart.showToast(res.error || "Could not update profile");
        return;
      }
    }
    cart.showToast("Profile completed! Welcome to AXKART.");
    navigate("/account");
  }

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/login">Registration</Link> <ChevronRight size={14} />
        <span>Complete Profile</span>
      </div>

      {/* 3-Step Registration Tracker */}
      <div className="step-tracker">
        <div className="step-node done">
          <span className="step-circle"><CheckCircle2 size={16} /></span>
          <b>1. Verification</b>
          <small>Completed</small>
        </div>
        <div className="step-line done" />
        <div className="step-node active">
          <span className="step-circle">2</span>
          <b>2. Complete Profile</b>
          <small>In Progress</small>
        </div>
        <div className="step-line" />
        <div className="step-node">
          <span className="step-circle">3</span>
          <b>3. Start Shopping</b>
          <small>Next Step</small>
        </div>
      </div>

      <div className="profile-split">
        <div className="profile-left-banner profile-left-visual">
          <h2>Complete Your Profile &amp; Get a Better <span>Shopping Experience</span></h2>
          <p>Just a few details and you&apos;re ready to explore millions of products, exclusive deals and personalized offers.</p>
          <ul>
            <li><Gift size={16} /> <div><b>Exclusive Member Offers</b><small>Get special discounts &amp; early access</small></div></li>
            <li><Zap size={16} /> <div><b>Faster Checkout</b><small>Save time on every order</small></div></li>
            <li><Heart size={16} /> <div><b>Personalized Recommendations</b><small>Discover products you&apos;ll love</small></div></li>
            <li><Package size={16} /> <div><b>Easy Order Management</b><small>Track, return and manage orders</small></div></li>
            <li><ShieldCheck size={16} /> <div><b>Safe &amp; Secure</b><small>Your data is always protected</small></div></li>
          </ul>
          <img src="/assets/login-hero.jpg" alt="Complete Your Profile" className="profile-hero-img" />
        </div>

        <form className="profile-form-card" onSubmit={submit}>
          <h2>Complete Your Profile</h2>
          <p className="muted-p">Let&apos;s get to know you better</p>

          <div className="verified-banner">
            <CheckCircle2 size={18} className="green" />
            <div>
              <b>Mobile Number Verified</b>
              <small>Your mobile number ({user?.phone ? `+91 ${user.phone}` : "Not set"}) has been successfully verified.</small>
            </div>
          </div>

          <div className="photo-row">
            <div className="photo-circle"><User size={28} /></div>
            <div>
              <b>Add Profile Photo <span className="muted-txt">(Optional)</span></b>
              <small>JPG, PNG or WebP · Max 5 MB</small>
              <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Photo picker opened")}>
                <Upload size={13} /> Upload Photo
              </button>
            </div>
          </div>

          <div className="form-grid-two">
            <label className="field full">
              <span>Full Name *</span>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" />
            </label>
            <label className="field">
              <span>Mobile Number</span>
              <input type="text" readOnly value={user?.phone ? `+91 ${user.phone} (Verified)` : "Not provided"} />
            </label>
            <label className="field">
              <span>Email Address (Optional)</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" />
            </label>
          </div>

          <div className="field">
            <span>Preferred Language</span>
            <div className="lang-radios">
              <label className={`lang-opt ${lang === "en" ? "on" : ""}`}>
                <input type="radio" name="lang" checked={lang === "en"} onChange={() => setLang("en")} /> English
              </label>
              <label className={`lang-opt ${lang === "hi" ? "on" : ""}`}>
                <input type="radio" name="lang" checked={lang === "hi"} onChange={() => setLang("hi")} /> हिन्दी
              </label>
            </div>
          </div>

          <label className="field">
            <span>Have a Referral Code? (Optional)</span>
            <input type="text" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="Enter referral code (e.g. AX12345)" />
          </label>

          <label className="check-row">
            <input type="checkbox" checked={optIn} onChange={(e) => setOptIn(e.target.checked)} />
            <span>Send me exclusive offers, deals, new arrivals and personalized shopping updates on WhatsApp/SMS/Email.</span>
          </label>

          <button type="submit" className="btn-orange block lg">
            Complete Profile &amp; Start Shopping →
          </button>
        </form>
      </div>
    </div>
  );
}
