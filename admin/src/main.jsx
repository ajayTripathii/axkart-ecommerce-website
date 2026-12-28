import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import {
  Activity,
  ArrowLeft,
  Boxes,
  Check,
  ChevronDown,
  Headset,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Tags,
  TicketPercent,
  Users,
  Warehouse,
  X,
} from "lucide-react";
import "./styles.css";
import { API, request, tokenKey } from "./api.js";
import DashboardView from "./views/DashboardView.jsx";
import ProductsView from "./views/ProductsView.jsx";
import OrdersView from "./views/OrdersView.jsx";
import CustomersView from "./views/CustomersView.jsx";
import CategoriesView from "./views/CategoriesView.jsx";
import CouponsView from "./views/CouponsView.jsx";
import {
  InventoryView,
  ReviewsView,
  SupportView,
} from "./views/OperationsViews.jsx";
import AccountView from "./views/AccountView.jsx";

const NAV_ITEMS = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["products", "Products", Package],
  ["orders", "Orders", ShoppingBag],
  ["customers", "Customers", Users],
  ["categories", "Categories", Tags],
  ["coupons", "Coupons", TicketPercent],
  ["reviews", "Reviews", Star],
  ["support", "Support Tickets", Headset],
  ["inventory", "Inventory", Warehouse],
];

const LOGIN_FEATURES = [
  "Live order updates in real time",
  "Inventory controls with full history",
  "Protected, role-based operations",
  "Real business data, always in sync",
];

function Login({ onLogin }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const data = await request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      if (!["admin", "super_admin", "staff"].includes(data.user?.role)) {
        throw new Error("This account does not have admin access.");
      }
      localStorage.setItem(tokenKey, data.token);
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-hero">
        <div className="login-hero-glow" aria-hidden="true" />
        <div className="login-hero-top">
          <div className="login-brand-lockup">
            <img src="/axkart-logo.webp" alt="AXKART — Shop Smart. Live Better." />
            <span>ADMIN CONTROL CENTER</span>
          </div>
          <p className="login-hero-kicker">
            <Sparkles size={14} /> The private control room
          </p>
          <h2>
            Run your store
            <br />
            <em>with quiet confidence.</em>
          </h2>
          <p className="login-hero-copy">
            A refined control center for products, orders, customers and every
            daily operation behind AXKART.
          </p>
        </div>
        <div className="login-features">
          {LOGIN_FEATURES.map((item) => (
            <div className="login-feat" key={item}>
              <span className="login-feat-mark">
                <Check size={13} strokeWidth={3} />
              </span>
              {item}
            </div>
          ))}
        </div>
        <div className="login-hero-foot">
          <ShieldCheck size={15} />
          <span>AXKART • secure operations workspace</span>
        </div>
      </section>
      <section className="login-form-wrap">
        <form onSubmit={submit} className="login-card">
          <p className="eyebrow">Welcome back</p>
          <h1>Admin sign in</h1>
          <p className="sub">
            Sign in with your administrator account to continue.
          </p>
          <label className="login-field">
            <span>Email or phone</span>
            <div className="login-input">
              <Mail size={16} />
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="admin@axkart.in"
                autoComplete="username"
                required
              />
            </div>
          </label>
          <label className="login-field">
            <span>Password</span>
            <div className="login-input">
              <Lock size={16} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
              />
            </div>
          </label>
          {error && <div className="error">{error}</div>}
          <button className="login-submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in to control center"}
          </button>
          <p className="login-note">
            <ShieldCheck size={13} /> Protected access · authorised staff only
          </p>
        </form>
      </section>
    </main>
  );
}

function ProfileMenu({ user, onLogout, onOpenAccount }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const initial = user.name?.slice(0, 1).toUpperCase() || "A";
  const roleLabel = String(user.role || "admin").replace("_", " ");

  return (
    <div className="profile-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`admin-chip ${open ? "is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open account menu"
      >
        <span className="admin-brand-mark"><img src="/axkart-bag-mark.png" alt="AXKART bag mark" /></span>
        <span className="admin-chip-meta">
          <span className="admin-chip-name">AXKART Administrator</span>
          <span className="admin-chip-role">{roleLabel === "super admin" ? "Super Admin" : roleLabel.replace(/\b\w/g, (c) => c.toUpperCase())}</span>
        </span>
        <ChevronDown size={15} className="admin-chip-caret" />
      </button>

      {open && (
        <div className="profile-menu" role="menu" aria-label="Account menu">
          <div className="profile-menu-head">
            <span className="profile-menu-avatar logo-avatar"><img src="/axkart-bag-mark.png" alt="AXKART bag mark" /></span>
            <div>
              <strong>AXKART Administrator</strong>
              <span>{user.name || user.email || user.phone || "Authorized admin account"}</span>
            </div>
          </div>
          <div className="profile-menu-role">
            <ShieldCheck size={14} />
            <span>Signed in as</span>
            <span className="role-tag">{roleLabel === "super admin" ? "Super Admin" : roleLabel}</span>
          </div>
          <div className="profile-menu-divider" />
          <div className="profile-menu-section-label">ACCOUNT & SECURITY</div>
          <button type="button" className="profile-menu-item" role="menuitem" onClick={() => { setOpen(false); onOpenAccount("profile"); }}>
            <Users size={16} /> <span><strong>Administrator profile</strong><small>Identity and contact details</small></span>
          </button>
          <button type="button" className="profile-menu-item" role="menuitem" onClick={() => { setOpen(false); onOpenAccount("security"); }}>
            <Lock size={16} /> <span><strong>Security & access</strong><small>Protected admin workspace</small></span>
          </button>
          <button type="button" className="profile-menu-item" role="menuitem" onClick={() => { setOpen(false); onOpenAccount("activity"); }}>
            <Activity size={16} /> <span><strong>Recent activity</strong><small>Account and session overview</small></span>
          </button>
          <div className="profile-menu-divider" />
          <button
            type="button"
            className="profile-menu-item danger"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

function App() {
  const location = useLocation();
  const routerNavigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() =>
    Boolean(localStorage.getItem(tokenKey)),
  );
  const [dashData, setDashData] = useState(null);
  const [liveConnected, setLiveConnected] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const view = location.pathname.replace(/^\/+/, "").split("/")[0] || "dashboard";
  const safeView = NAV_ITEMS.some(([id]) => id === view) || view === "account" ? view : "dashboard";
  const accountSection = new URLSearchParams(location.search).get("section") || "profile";

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    window.clearTimeout(window.__axAdminToast);
    window.__axAdminToast = window.setTimeout(() => setToastMsg(""), 2800);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem(tokenKey)) return;
    request("/api/auth/me")
      .then((d) => {
        if (["admin", "super_admin", "staff"].includes(d.user?.role)) {
          setUser(d.user);
        } else {
          localStorage.removeItem(tokenKey);
        }
      })
      .catch(() => localStorage.removeItem(tokenKey))
      .finally(() => setCheckingAuth(false));
  }, []);

  const loadDashboard = useCallback(() => {
    request("/api/admin/dashboard")
      .then(setDashData)
      .catch((err) => toast(err.message));
  }, [toast]);

  useEffect(() => {
    if (user && safeView === "dashboard") {
      loadDashboard();
    }
  }, [user, safeView, loadDashboard]);

  useEffect(() => {
    if (!user || import.meta.env.VITE_ENABLE_SOCKET === "false") return undefined;
    const socket = io(API, {
      auth: { token: localStorage.getItem(tokenKey) },
      transports: ["websocket", "polling"],
      reconnectionAttempts: 2,
    });
    socket.on("connect", () => setLiveConnected(true));
    socket.on("disconnect", () => setLiveConnected(false));
    socket.on("order:created", () => {
      toast("New order received!");
      if (safeView === "dashboard") loadDashboard();
    });
    socket.on("order:updated", () => {
      if (safeView === "dashboard") loadDashboard();
    });
    return () => socket.disconnect();
  }, [user, safeView, loadDashboard, toast]);

  if (checkingAuth) {
    return (
      <div className="loading loading-screen">
        <span className="loading-ring" aria-hidden="true" />
        Verifying admin session…
      </div>
    );
  }

  if (!user) return <Login onLogin={setUser} />;

  const logout = () => {
    localStorage.removeItem(tokenKey);
    setUser(null);
  };

  const navigate = (nextView) => {
    routerNavigate(nextView === "dashboard" ? "/" : `/${nextView}`);
    setSidebarOpen(false);
  };

  const openAccount = (section = "profile") => {
    routerNavigate(`/account?section=${section}`);
    setSidebarOpen(false);
  };

  const currentLabel =
    safeView === "account" ? "Account & security" : NAV_ITEMS.find(([id]) => id === safeView)?.[1] || "Dashboard";

  return (
    <div className="shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <div className="sidebar-brand-lockup">
            <img src="/axkart-logo.webp" alt="AXKART — Shop Smart. Live Better." />
          </div>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={17} />
          </button>
        </div>
        <div className="nav-group-label">Workspace</div>
        <nav className="nav-list" aria-label="Admin navigation">
          {NAV_ITEMS.map(([id, label, Icon]) => (
            <button
              type="button"
              key={id}
              className={`nav-link ${safeView === id ? "active" : ""}`}
              onClick={() => navigate(id)}
              aria-current={safeView === id ? "page" : undefined}
            >
              <span className="nav-mark">
                <Icon size={17} strokeWidth={2} />
              </span>
              <span className="nav-label">{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <Activity size={15} />
          <div>
            <strong>Realtime sync</strong>
            <span>
              {liveConnected ? "Connected to store" : "Reconnecting…"}
            </span>
          </div>
        </div>
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <span className="admin-avatar sidebar-logo-avatar">
              <img src="/axkart-bag-mark.png" alt="AXKART logo" />
            </span>
            <div>
              <strong>{user.name || "Administrator"}</strong>
              <span>{String(user.role || "admin").replace("_", " ")}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>

      <section className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </button>
            <div className="topbar-title">
              <p className="eyebrow">AXKART Control Center</p>
              <h1>{currentLabel}</h1>
            </div>
          </div>
          <div className="topbar-right">
            <button
              type="button"
              className={`live-pill ${liveConnected ? "" : "offline"}`}
              onClick={() =>
                toast(
                  liveConnected
                    ? "Realtime updates are connected."
                    : "Reconnecting to live updates…",
                )
              }
              title={
                liveConnected
                  ? "Realtime updates connected"
                  : "Reconnecting to live updates"
              }
            >
              <span className="live-dot" />
              <span className="live-text">
                {liveConnected ? "Live updates on" : "Connecting..."}
              </span>
            </button>
            <ProfileMenu user={user} onLogout={logout} onOpenAccount={openAccount} />
          </div>
        </header>
        <main className="page-body">
          {safeView !== "dashboard" && (
            <div className="admin-back-bar">
              <button
                type="button"
                className="admin-back-btn"
                onClick={() => (window.history.length > 1 ? routerNavigate(-1) : navigate("dashboard"))}
                aria-label="Go back"
              >
                <ArrowLeft size={15} />
                <span>Back</span>
              </button>
            </div>
          )}
          {safeView === "dashboard" && (
            <DashboardView data={dashData} onNavigate={navigate} user={user} />
          )}
          {safeView === "products" && <ProductsView toast={toast} />}
          {safeView === "orders" && <OrdersView toast={toast} />}
          {safeView === "customers" && <CustomersView toast={toast} />}
          {safeView === "categories" && <CategoriesView toast={toast} />}
          {safeView === "coupons" && <CouponsView toast={toast} />}
          {safeView === "reviews" && <ReviewsView toast={toast} />}
          {safeView === "support" && <SupportView toast={toast} />}
          {safeView === "inventory" && <InventoryView toast={toast} />}
          {safeView === "account" && <AccountView toast={toast} user={user} onUserChange={setUser} initialSection={accountSection} />}
        </main>
      </section>

      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
