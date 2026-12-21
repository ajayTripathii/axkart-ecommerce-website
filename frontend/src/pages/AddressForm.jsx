import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, MapPin, Home, Briefcase, CheckCircle2, ShieldCheck } from "lucide-react";
import { useCart } from "../cart.jsx";

export default function AddressForm() {
  const cart = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("Suraj Kumar");
  const [phone, setPhone] = useState("+91 98XXXXXX10");
  const [pin, setPin] = useState("226010");
  const [state, setState] = useState("Uttar Pradesh");
  const [city, setCity] = useState("Lucknow");
  const [line, setLine] = useState("H.No. 45, A-Block");
  const [area, setArea] = useState("Gomti Nagar");
  const [landmark, setLandmark] = useState("Near City Mall");
  const [type, setType] = useState("Home");
  const [note, setNote] = useState("");
  const [primary, setPrimary] = useState(true);

  function save(e) {
    e.preventDefault();
    cart.addAddress({
      name,
      phone,
      pin,
      state,
      city,
      line: `${line}, ${area}${landmark ? `, ${landmark}` : ""}`,
      type,
      note,
      primary,
    });
    navigate("/addresses");
  }

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/addresses">My Addresses</Link> <ChevronRight size={14} />
        <span>Add New Address</span>
      </div>

      <div
        className="page-hero-banner sm page-banner-with-bg"
        style={{
          backgroundImage: "url(/assets/banners/addresses-bg.svg)",
        }}
      >
        <div>
          <h1>Add New Address</h1>
          <p>Add a delivery address to receive your orders at the right location, securely and faster.</p>
        </div>
        <div className="banner-badge-box">
          <MapPin size={24} />
          <div>
            <b>Fast Checkout</b>
            <small>Pin-Code Verified</small>
          </div>
        </div>
      </div>

      <div className="cart-layout">
        <form className="section-card" onSubmit={save}>
          <div className="sec-head">
            <h2><MapPin size={18} className="blue" /> Add Delivery Address</h2>
            <button type="button" className="btn-outline-blue sm" onClick={() => cart.showToast("Location detected: Lucknow 226010")}>
              Use My Current Location
            </button>
          </div>

          <div className="form-grid-two">
            <label className="field">
              <span>Full Name *</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="field">
              <span>Mobile Number *</span>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <label className="field">
              <span>PIN Code * <em className="green-txt">✓ Serviceable</em></span>
              <input required maxLength={6} value={pin} onChange={(e) => setPin(e.target.value)} />
            </label>
            <label className="field">
              <span>State *</span>
              <select value={state} onChange={(e) => setState(e.target.value)}>
                <option>Uttar Pradesh</option>
                <option>Delhi</option>
                <option>Maharashtra</option>
                <option>Karnataka</option>
              </select>
            </label>
            <label className="field">
              <span>City / District *</span>
              <input required value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
            <label className="field">
              <span>House / Flat / Building No. *</span>
              <input required value={line} onChange={(e) => setLine(e.target.value)} />
            </label>
            <label className="field full">
              <span>Street / Area / Locality *</span>
              <input required value={area} onChange={(e) => setArea(e.target.value)} />
            </label>
            <label className="field full">
              <span>Landmark (Optional)</span>
              <input value={landmark} onChange={(e) => setLandmark(e.target.value)} />
            </label>
          </div>

          <div className="field">
            <span>Address Type *</span>
            <div className="addr-type-grid">
              {[
                ["Home", <Home key="h" size={16} />],
                ["Office", <Briefcase key="o" size={16} />],
                ["Other", <MapPin key="m" size={16} />],
              ].map(([id, ico]) => (
                <button
                  key={id}
                  type="button"
                  className={`addr-type-btn ${type === id ? "on" : ""}`}
                  onClick={() => setType(id)}
                >
                  {ico} <span>{id}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span>Delivery Instructions (Optional)</span>
            <textarea
              rows={2}
              maxLength={200}
              placeholder="e.g., Leave at the doorstep, call before delivery, etc."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>

          <label className="check-row">
            <input type="checkbox" checked={primary} onChange={(e) => setPrimary(e.target.checked)} />
            <span>Make this my default address <em className="tag-green">Recommended</em></span>
          </label>

          <div className="form-btn-row">
            <Link to="/addresses" className="btn-outline-blue lg">Cancel</Link>
            <button type="submit" className="btn-orange lg">
              <MapPin size={16} /> Save Address &amp; Deliver Here →
            </button>
          </div>
        </form>

        <aside className="cart-right">
          <div className="section-card">
            <h4><CheckCircle2 size={16} className="green" /> Why Add an Address?</h4>
            <ul className="check-ul">
              <li>Faster and hassle-free checkout</li>
              <li>Get accurate delivery estimates</li>
              <li>Receive orders at your preferred location</li>
              <li>Save multiple addresses (Home, Office, etc.)</li>
            </ul>
          </div>

          <div className="section-card">
            <h4><ShieldCheck size={16} className="blue" /> Your Address is Secure</h4>
            <p className="muted-p">
              We keep your address information safe and only use it for order delivery and service-related updates.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
