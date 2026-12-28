import React from "react";
import { NavLink, Link } from "react-router-dom";
import {
  User,
  MapPin,
  Shield,
  Bell,
  Package,
  Heart,
  RotateCcw,
  Gift,
  CreditCard,
  HelpCircle,
  LogOut,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../auth.jsx";
import { useCart } from "../cart.jsx";

export default function AccountSidebar({ showPromo = false }) {
  const { user } = useAuth();
  const cart = useCart();

  return (
    <aside className="acc-sidebar">
      <div className="acc-user-card">
        <img src="/assets/avatar-suraj.jpg" alt={user?.name || "Customer"} className="acc-avatar-img" />
        <div>
          <small>Hello,</small>
          <b>{user?.name || "AXKART User"}</b>
          <span className="acc-verified">
            <CheckCircle2 size={12} /> Verified Account
          </span>
        </div>
      </div>

      <div className="acc-nav-card">
        <div className="acc-nav-group">
          <h5>ACCOUNT SETTINGS</h5>
          <NavLink to="/account" className="acc-nav-link">
            <User size={16} /> <span>My Account</span> <ChevronRight size={14} />
          </NavLink>
          <NavLink to="/addresses" className="acc-nav-link">
            <MapPin size={16} /> <span>Manage Addresses</span> <ChevronRight size={14} />
          </NavLink>
          <NavLink to="/complete-profile" className="acc-nav-link">
            <Shield size={16} /> <span>Security &amp; Profile</span> <ChevronRight size={14} />
          </NavLink>
          <NavLink to="/account#prefs" className="acc-nav-link">
            <Bell size={16} /> <span>Notification Preferences</span> <ChevronRight size={14} />
          </NavLink>
        </div>

        <div className="acc-nav-group">
          <h5>MY SHOPPING</h5>
          <NavLink to="/orders" className="acc-nav-link">
            <Package size={16} /> <span>My Orders</span> <ChevronRight size={14} />
          </NavLink>
          <NavLink to="/wishlist" className="acc-nav-link">
            <Heart size={16} /> <span>My Wishlist</span> <em className="acc-count">{cart.wishlist.length}</em>
          </NavLink>
          <NavLink to="/orders/detail" className="acc-nav-link">
            <RotateCcw size={16} /> <span>Returns &amp; Refunds</span> <ChevronRight size={14} />
          </NavLink>
        </div>

        <div className="acc-nav-group">
          <h5>PAYMENTS &amp; REWARDS</h5>
          <NavLink to="/rewards" className="acc-nav-link">
            <Gift size={16} /> <span>Rewards &amp; Credits</span> <em className="acc-pts">{user?.rewardPoints ?? 0} pts</em>
          </NavLink>
          <NavLink to="/checkout" className="acc-nav-link">
            <CreditCard size={16} /> <span>Saved Payment Methods</span> <ChevronRight size={14} />
          </NavLink>
        </div>

        <div className="acc-nav-group">
          <h5>SUPPORT</h5>
          <NavLink to="/contact" className="acc-nav-link">
            <HelpCircle size={16} /> <span>Help &amp; Support</span> <ChevronRight size={14} />
          </NavLink>
          <Link to="/login" className="acc-nav-link logout">
            <LogOut size={16} /> <span>Logout</span>
          </Link>
        </div>
      </div>

      {showPromo && (
        <div className="acc-promo-card">
          <b>Shop More, Save More!</b>
          <p>Explore exclusive offers just for you.</p>
          <Link to="/products" className="btn-blue sm">Shop Now →</Link>
        </div>
      )}
    </aside>
  );
}
