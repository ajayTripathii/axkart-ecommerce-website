import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Plus, Home, Briefcase, MapPin, Trash2, CheckCircle2, Truck, Phone } from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import { useCart } from "../cart.jsx";

export default function Addresses() {
  const cart = useCart();

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/account">My Account</Link> <ChevronRight size={14} />
        <span>Manage Addresses</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          <div
            className="page-hero-banner sm page-banner-with-bg"
            style={{
              backgroundImage: "url(/assets/banners/addresses-bg.svg)",
            }}
          >
            <div>
              <h1>Manage Addresses</h1>
              <p>Save and manage your delivery addresses for a faster, smoother shopping experience.</p>
            </div>
            <div className="banner-badge-box">
              <MapPin size={24} />
              <div>
                <b>{cart.addresses.length} Saved</b>
                <small>Fast Delivery Locations</small>
              </div>
            </div>
          </div>

          <div className="section-card">
            <div className="sec-head">
              <div>
                <h2>Your Saved Addresses ({cart.addresses.length})</h2>
                <p>Add, edit, or remove delivery addresses. Set a default address for a faster checkout.</p>
              </div>
              <Link to="/address-form" className="btn-blue sm">
                <Plus size={15} /> Add New Address
              </Link>
            </div>

            <div className="addr-cards-list">
              {cart.addresses.map((a) => (
                <div key={a.id} className="saved-addr-card">
                  <div className="saved-addr-ico">
                    {a.type === "Home" ? <Home size={18} /> : a.type === "Office" ? <Briefcase size={18} /> : <MapPin size={18} />}
                  </div>
                  <div className="saved-addr-main">
                    <div className="addr-title-row">
                      <b>{a.type}</b>
                      {a.primary && <span className="tag-green">Default Address</span>}
                      <span className="tag-green-soft fk-inline-ico"><Truck size={12} /> Delivery Serviceable</span>
                    </div>
                    <p><b>{a.name}</b></p>
                    <p>{a.line}, {a.city}, {a.state} – {a.pin}</p>
                    <small className="fk-inline-ico"><Phone size={12} /> {a.phone}</small>
                  </div>
                  <div className="saved-addr-actions">
                    {!a.primary && (
                      <button type="button" className="btn-outline-blue sm" onClick={() => cart.setDefaultAddress(a.id)}>
                        <CheckCircle2 size={13} /> Set as Default
                      </button>
                    )}
                    <button type="button" className="btn-outline-red sm" onClick={() => cart.removeAddress(a.id)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/address-form" className="add-addr-dashed">
              <Plus size={16} /> Add Another Address (Home, Office, Family, etc.)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
