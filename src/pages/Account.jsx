import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Package,
  Truck,
  Heart,
  Gift,
  User,
  Shield,
  Bell,
  CreditCard,
  Copy,
  CheckCircle2,
  MapPin,
  RotateCcw,
  HelpCircle,
} from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { USER_ORDERS, inr } from "../data.js";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { LogOut } from "lucide-react";

export default function Account() {
  const [tab, setTab] = useState("profile");
  const cart = useCart();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    cart.showToast("You have been logged out successfully");
    window.location.href = "/";
  }

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>My Account</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          {/* Welcome Banner */}
          <div
            className="welcome-card welcome-card-photo page-banner-with-bg"
            style={{
              backgroundImage: "url(/assets/banners/account-bg.svg)",
            }}
          >
            <div>
              <h1>Welcome back, <span>{user?.name?.split(" ")[0] || "Suraj"}!</span></h1>
              <p>Manage your account, orders, rewards and more in one place.</p>
              <div className="member-meta">
                <span className="tag-green">✓ Verified Customer</span>
                <span>Member since: <b>15 Jan 2024</b></span>
                <span>
                  Customer ID: <b>AXK10045872</b>{" "}
                  <button type="button" onClick={() => cart.showToast("Customer ID copied!")}><Copy size={12} /></button>
                </span>
              </div>
            </div>
            <div className="banner-badge-box">
              <Shield size={26} />
              <div>
                <b>AXKART Prime</b>
                <small>450 Reward Points</small>
              </div>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="kpi-four">
            <div className="kpi-card">
              <Package size={20} className="blue" />
              <div><small>Total Orders</small><b>24</b><Link to="/orders">View Orders →</Link></div>
            </div>
            <div className="kpi-card">
              <Truck size={20} className="orange" />
              <div><small>Active Orders</small><b>2</b><Link to="/orders">Track Orders →</Link></div>
            </div>
            <div className="kpi-card">
              <Heart size={20} className="red" />
              <div><small>Wishlist Items</small><b>{cart.wishlist.length}</b><Link to="/wishlist">View Wishlist →</Link></div>
            </div>
            <div className="kpi-card">
              <Gift size={20} className="green" />
              <div><small>Reward Points</small><b>450</b><Link to="/rewards">Redeem Now →</Link></div>
            </div>
          </div>

          {/* Tabs */}
          <div className="acc-tabs">
            {[
              ["profile", "Profile", <User key="u" size={15} />],
              ["security", "Security", <Shield key="s" size={15} />],
              ["prefs", "Preferences", <Bell key="b" size={15} />],
              ["payments", "Payments", <CreditCard key="c" size={15} />],
            ].map(([id, label, ico]) => (
              <button
                key={id}
                type="button"
                className={`acc-tab ${tab === id ? "on" : ""}`}
                onClick={() => setTab(id)}
              >
                {ico} {label}
              </button>
            ))}
          </div>

          {/* Personal Info + Account Health */}
          <div className="split-two-wide">
            <div className="section-card">
              <div className="sec-head">
                <div>
                  <h3>Personal Information</h3>
                  <small>Keep your personal details up to date.</small>
                </div>
                <Link to="/complete-profile" className="btn-outline-blue sm">Edit Profile</Link>
              </div>
              <div className="detail-kv">
                <div><span>Full Name</span><b>{user?.name || "Suraj Kumar"}</b></div>
                <div><span>Mobile Number</span><b>+91 {user?.phone || "98XXXXXX10"} <span className="tag-green">Verified</span></b></div>
                <div><span>Email Address</span><b>{user?.email || "suraj.kumar@example.com"} <span className="tag-green">Verified</span></b></div>
                <div><span>Date of Birth</span><b>15 Mar 1996</b></div>
                <div><span>Gender</span><b>Male</b></div>
                <div><span>Preferred Language</span><b>English (India)</b></div>
              </div>
            </div>

            <div className="section-card health-card">
              <h3><Shield size={16} className="green" /> Account Health</h3>
              <div className="health-ring">
                <b>100%</b>
                <small>Secure</small>
              </div>
              <ul className="health-list">
                <li><CheckCircle2 size={14} className="green" /> Mobile number verified</li>
                <li><CheckCircle2 size={14} className="green" /> Email address verified</li>
                <li><CheckCircle2 size={14} className="green" /> Strong password set</li>
                <li><CheckCircle2 size={14} className="green" /> Account is secure</li>
              </ul>
            </div>
          </div>

          {/* Logout Action */}
          <div className="section-card logout-card">
            <div>
              <h3>Session</h3>
              <p className="muted-p">Logging out will clear your session on this device.</p>
            </div>
            <button type="button" className="btn-outline-red" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </div>

          {/* Recent Orders + Default Address */}
          <div className="split-two-wide">
            <div className="section-card">
              <div className="sec-head">
                <h3>Recent Orders</h3>
                <Link to="/orders" className="sec-link">View All Orders →</Link>
              </div>
              <div className="recent-orders-list">
                {USER_ORDERS.slice(0, 3).map((o) => (
                  <Link key={o.id} to="/orders/detail" className="recent-order-row">
                    <div className="ro-img"><ProductVisual type={o.visual} /></div>
                    <div className="ro-info">
                      <b>{o.name}</b>
                      <small>Order ID: {o.id} | {o.date}</small>
                    </div>
                    <b>{inr(o.price)}</b>
                    <span className={`status-pill ${o.status.toLowerCase().replace(/\s+/g, "-")}`}>{o.status}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="section-card">
              <div className="sec-head">
                <h3>Default Address</h3>
                <Link to="/addresses" className="btn-outline-blue sm">Change</Link>
              </div>
              <b>Home <span className="tag-green">Default</span></b>
              <p className="muted-p"><b>Suraj Kumar</b><br />H.No. 45, Gomti Nagar, Lucknow, Uttar Pradesh – 226010</p>
              <p className="muted-p">📞 +91 98XXXXXX10</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="section-card">
            <h3>⚡ Quick Actions</h3>
            <div className="quick-six">
              <Link to="/orders"><Package size={20} /><b>My Orders</b><small>Track, cancel or manage</small></Link>
              <Link to="/addresses"><MapPin size={20} /><b>Manage Addresses</b><small>Add, edit or remove</small></Link>
              <Link to="/wishlist"><Heart size={20} /><b>My Wishlist</b><small>View saved products</small></Link>
              <Link to="/rewards"><Gift size={20} /><b>Rewards &amp; Credits</b><small>Check balance &amp; redeem</small></Link>
              <Link to="/orders/detail"><RotateCcw size={20} /><b>Returns &amp; Refunds</b><small>Check refund status</small></Link>
              <Link to="/contact"><HelpCircle size={20} /><b>Help &amp; Support</b><small>Get assistance</small></Link>
            </div>
          </div>

          {/* Rewards Banner */}
          <div className="rewards-banner">
            <div>
              <h3>👑 AXKART Rewards</h3>
              <p>Shop more, earn more and unlock exciting benefits!</p>
            </div>
            <div className="rewards-banner-right">
              <span><b>450</b> Points</span>
              <span><b>₹150</b> AXKART Credits</span>
              <Link to="/rewards" className="btn-orange">Redeem Now →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
