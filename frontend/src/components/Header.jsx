import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  User,
  MapPin,
  Mic,
  Camera,
  Heart,
  ChevronDown,
  Truck,
  HelpCircle,
  Package,
  Smartphone,
  Flame,
  Star,
  Check,
  Globe,
  Upload,
  Sparkles,
  LogOut,
  Tag,
  Shirt,
  Headphones,
  Home,
  ShoppingBag,
  Trophy,
  BookOpen,
  Car,
} from "lucide-react";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { useLang } from "../i18n.jsx";
import { ALL_PRODUCTS, inr } from "../data.js";
import AxkartLogo from "./AxkartLogo.jsx";
import ProductVisual from "./ProductVisual.jsx";

const CAT_BAR = [
  { id: "mobiles", label: "Mobiles", Icon: Smartphone },
  { id: "fashion", label: "Fashion", Icon: Shirt },
  { id: "electronics", label: "Electronics", Icon: Headphones },
  { id: "home", label: "Home & Kitchen", Icon: Home },
  { id: "beauty", label: "Beauty & Personal Care", Icon: Sparkles },
  { id: "grocery", label: "Grocery", Icon: ShoppingBag },
  { id: "sports", label: "Sports", Icon: Trophy },
  { id: "books", label: "Books", Icon: BookOpen },
  { id: "automotive", label: "Automotive", Icon: Car },
];

const QUICK_CITIES = [
  { city: "Lucknow, UP", pin: "226010" },
  { city: "New Delhi, DL", pin: "110001" },
  { city: "Mumbai, MH", pin: "400001" },
  { city: "Bengaluru, KA", pin: "560001" },
];

const VOICE_SAMPLES = [
  "Wireless Headphones",
  "iPhone 15",
  "Running Shoes",
  "Smartwatch",
  "Air Fryer",
];

const VISUAL_SAMPLES = [
  { label: "Headphones", query: "headphones", visual: "headphones" },
  { label: "Smartwatch", query: "smartwatch", visual: "smartwatch" },
  { label: "Running Shoes", query: "shoes", visual: "shoes" },
  { label: "5G Smartphone", query: "iPhone", visual: "iphone" },
];

const DRAWER_NAV = [
  ["/", "Home"],
  ["/categories", "All Categories"],
  ["/products", "All Products"],
  ["/search?q=wireless+headphones", "Search Products"],
  ["/account", "My Account"],
  ["/orders", "My Orders"],
  ["/wishlist", "My Wishlist"],
  ["/cart", "Shopping Cart"],
  ["/addresses", "Manage Addresses"],
  ["/rewards", "Rewards & Credits"],
  ["/login", "Login / Register"],
  ["/complete-profile", "Complete Profile"],
  ["/contact", "Help & Support"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searchCat, setSearchCat] = useState("all");
  const [searchFocused, setSearchFocused] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [deliveryLoc, setDeliveryLoc] = useState({
    city: "Lucknow, UP",
    pin: "226010",
  });
  const [pinInput, setPinInput] = useState("");
  const { lang, setLang } = useLang();
  const [langOpen, setLangOpen] = useState(false);
  const langWrapRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Voice & Visual Search Modals
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [visualOpen, setVisualOpen] = useState(false);
  const [visualPreview, setVisualPreview] = useState(null);
  const recognitionRef = useRef(null);

  const cart = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const activeCat = new URLSearchParams(location.search).get("cat") || "";
  const isProductsPage = location.pathname === "/products";
  const [accMenuOpen, setAccMenuOpen] = useState(false);
  const userName = isLoggedIn ? (user.name || "User").split(" ")[0] : "Sign In";

  function handleLogout() {
    logout();
    setAccMenuOpen(false);
    setOpen(false);
    cart.showToast("You have been logged out successfully");
    navigate("/");
  }

  const suggestions = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return ALL_PRODUCTS.filter((p) => {
      if (searchCat !== "all" && p.cat !== searchCat) return false;
      const hay = `${p.name} ${p.brand} ${p.cat} ${p.specs}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    }).slice(0, 6);
  }, [q, searchCat]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  function runSearch(queryText) {
    const query = (queryText || q).trim() || "wireless headphones";
    const catQuery =
      searchCat !== "all" ? `&cat=${encodeURIComponent(searchCat)}` : "";
    setQ(query);
    navigate(`/search?q=${encodeURIComponent(query)}${catQuery}`);
    setSearchFocused(false);
    setOpen(false);
  }

  function submitSearch(e) {
    e.preventDefault();
    runSearch(q);
  }

  function startVoiceSearch() {
    setVoiceOpen(true);
    setVoiceTranscript("");
    const SpeechRec =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceListening(false);
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = lang === "HI" ? "hi-IN" : "en-IN";
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;
      setVoiceListening(true);

      rec.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((r) => r[0].transcript)
          .join(" ");
        setVoiceTranscript(transcript);
        if (event.results[0]?.isFinal) {
          setVoiceListening(false);
          window.setTimeout(() => {
            setVoiceOpen(false);
            runSearch(transcript);
          }, 450);
        }
      };
      rec.onerror = () => setVoiceListening(false);
      rec.onend = () => setVoiceListening(false);
      rec.start();
    } catch {
      setVoiceListening(false);
    }
  }

  function closeVoiceModal() {
    setVoiceOpen(false);
    setVoiceListening(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
  }

  function handleVisualUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVisualPreview(url);

    const nameGuess = file.name.toLowerCase().replace(/[^a-z0-9]+/g, " ");
    const tokens = nameGuess.split(/\s+/).filter((w) => w.length >= 3);

    // 1. Try matching filename against all products (name, brand, category, visual)
    const directMatch = ALL_PRODUCTS.find((p) => {
      const hay = `${p.name} ${p.brand} ${p.cat} ${p.visual} ${p.specs || ""}`.toLowerCase();
      return tokens.some((t) => hay.includes(t));
    });

    if (directMatch) {
      cart.showToast(`Matched "${directMatch.name}" from image!`);
      window.setTimeout(() => {
        setVisualOpen(false);
        setVisualPreview(null);
        runSearch(directMatch.name);
      }, 800);
      return;
    }

    // 2. Analyze dominant non-white color & brightness via offscreen canvas
    const img = new Image();
    img.onload = () => {
      let matchedQuery = "iPhone";
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 32, 32);
        const { data } = ctx.getImageData(0, 0, 32, 32);
        let rSum = 0, gSum = 0, bSum = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          if (a < 128 || (r > 235 && g > 235 && b > 235)) continue;
          rSum += r; gSum += g; bSum += b; count++;
        }
        if (count > 0) {
          const r = rSum / count, g = gSum / count, b = bSum / count;
          if (r > g + 35 && r > b + 35) matchedQuery = "shoes";
          else if (b > r + 25 && b > g + 15) matchedQuery = "Samsung";
          else if (g > r + 20 && g > b + 15) matchedQuery = "OnePlus";
          else if (r > 170 && g > 140 && b < 120) matchedQuery = "watch";
          else if (r < 75 && g < 75 && b < 75) matchedQuery = "smartwatch";
          else matchedQuery = "t-shirt";
        }
      } catch {}

      cart.showToast(`Visual match found: "${matchedQuery}"`);
      window.setTimeout(() => {
        setVisualOpen(false);
        setVisualPreview(null);
        runSearch(matchedQuery);
      }, 850);
    };
    img.onerror = () => {
      setVisualOpen(false);
      setVisualPreview(null);
      runSearch("t-shirt");
    };
    img.src = url;
  }

  function applyPin(e) {
    e.preventDefault();
    const clean = pinInput.replace(/\D/g, "").slice(0, 6);
    if (clean.length === 6) {
      setDeliveryLoc({ city: `PIN ${clean}`, pin: clean });
      setPinInput("");
      setLocOpen(false);
      cart.showToast(`Delivery location updated to ${clean}`);
    } else {
      cart.showToast("Please enter a valid 6-digit PIN code");
    }
  }

  return (
    <>
      {/* Top Utility Bar (Amazon-style #131921) */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-left">
            <span className="top-welcome">
              Welcome to <b>AXKART</b>
            </span>
            <span className="top-sep" aria-hidden="true">|</span>
            <span className="top-delivery">
              <Truck size={13} /> Free Delivery on Orders Above <b>₹499</b>
            </span>
          </div>
          <div className="top-links">
            <Link to="/about">Sell on AXKART</Link>
            <Link to="/contact">
              <HelpCircle size={12} /> Customer Service
            </Link>
            <Link to="/orders">
              <Package size={12} /> Track Order
            </Link>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Smartphone size={12} /> Get the App
            </a>

            <div className="lang-drop-wrap" ref={langWrapRef} data-no-i18n="true">
              <button
                type="button"
                className="lang-pill"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label="Choose language"
              >
                <svg className="in-flag-svg" viewBox="0 0 21 15" width="18" height="13" aria-hidden="true">
                  <rect width="21" height="5" fill="#FF9933" />
                  <rect y="5" width="21" height="5" fill="#FFFFFF" />
                  <rect y="10" width="21" height="5" fill="#138808" />
                  <circle cx="10.5" cy="7.5" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
                </svg>
                <span>{lang === "EN" ? "EN" : "HI"}</span>
                <ChevronDown size={11} />
              </button>
              {langOpen && (
                <div className="lang-menu">
                  <button
                    type="button"
                    className={lang === "EN" ? "on" : ""}
                    onClick={() => {
                      setLang("EN");
                      setLangOpen(false);
                      cart.showToast("Language set to English");
                    }}
                  >
                    <span>English - EN</span> {lang === "EN" && <Check size={12} />}
                  </button>
                  <button
                    type="button"
                    className={lang === "HI" ? "on" : ""}
                    onClick={() => {
                      setLang("HI");
                      setLangOpen(false);
                      cart.showToast("भाषा हिन्दी चुनी गई");
                    }}
                  >
                    <span>हिन्दी - HI</span> {lang === "HI" && <Check size={12} />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Crisp White Header (AXKART Logo + Amazon-style Controls) */}
      <header className="header ax-header-white">
        <div className="container nav-wrap">
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="brand-link" aria-label="AXKART Home">
            <AxkartLogo dark={false} size="md" animated />
          </Link>

          {/* Interactive Deliver-to Location Pill */}
          <div className="deliver-wrap">
            <button
              type="button"
              className="deliver-box"
              onClick={() => setLocOpen((v) => !v)}
              title="Change delivery location"
            >
              <MapPin size={17} className="deliver-ico" />
              <span>
                <small>Deliver to</small>
                <b>
                  {deliveryLoc.city} <ChevronDown size={12} />
                </b>
              </span>
            </button>

            {locOpen && (
              <div className="loc-popover">
                <div className="loc-pop-head">
                  <b>Choose your location</b>
                  <button
                    type="button"
                    onClick={() => setLocOpen(false)}
                    aria-label="Close"
                  >
                    <X size={15} />
                  </button>
                </div>
                <p className="loc-pop-sub">
                  Delivery options and speeds may vary for different locations
                </p>
                <div className="loc-cities">
                  {QUICK_CITIES.map((c) => (
                    <button
                      key={c.pin}
                      type="button"
                      className={`loc-city-btn ${deliveryLoc.pin === c.pin ? "on" : ""}`}
                      onClick={() => {
                        setDeliveryLoc(c);
                        setLocOpen(false);
                        cart.showToast(`Delivering to ${c.city} (${c.pin})`);
                      }}
                    >
                      <span>{c.city}</span>
                      <small>{c.pin}</small>
                    </button>
                  ))}
                </div>
                <form className="loc-pin-form" onSubmit={applyPin}>
                  <input
                    type="text"
                    placeholder="Enter 6-digit PIN code"
                    value={pinInput}
                    maxLength={6}
                    onChange={(e) => setPinInput(e.target.value)}
                  />
                  <button type="submit" className="btn-blue sm">
                    Apply
                  </button>
                </form>
                <Link
                  to="/addresses"
                  className="loc-manage-link"
                  onClick={() => setLocOpen(false)}
                >
                  Manage Saved Addresses →
                </Link>
              </div>
            )}
          </div>

          {/* Amazon-style Unified Search Bar */}
          <form
            className="search-bar amz-search"
            onSubmit={submitSearch}
            role="search"
          >
            <select
              className="search-cat-select"
              value={searchCat}
              onChange={(e) => setSearchCat(e.target.value)}
              aria-label="Search category"
            >
              <option value="all">All</option>
              <option value="mobiles">Mobiles</option>
              <option value="fashion">Fashion</option>
              <option value="electronics">Electronics</option>
              <option value="home">Home &amp; Kitchen</option>
            </select>
            <input
              type="text"
              placeholder="Search AXKART.in for products, brands & more..."
              value={q}
              onFocus={() => setSearchFocused(true)}
              onBlur={() =>
                window.setTimeout(() => setSearchFocused(false), 180)
              }
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
            {q && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQ("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
            <button
              type="button"
              className="search-tool"
              onClick={() => setVisualOpen(true)}
              aria-label="Visual search"
              title="Visual Search (Upload Photo)"
            >
              <Camera size={17} />
            </button>
            <button
              type="button"
              className="search-tool"
              onClick={startVoiceSearch}
              aria-label="Voice search"
              title="Voice Search (Speak)"
            >
              <Mic size={17} />
            </button>
            <button type="submit" className="search-submit" aria-label="Search">
              <Search size={18} />
            </button>

            {searchFocused && suggestions.length > 0 && (
              <div className="search-suggest-box">
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="suggest-row"
                    onMouseDown={() => {
                      setSearchFocused(false);
                      navigate(`/product?id=${p.id}`);
                    }}
                  >
                    <span className="suggest-thumb">
                      <ProductVisual type={p.visual} alt={p.name} />
                    </span>
                    <span className="suggest-info">
                      <b>{p.name}</b>
                      <small>
                        <Star size={11} fill="#f59e0b" color="#f59e0b" />{" "}
                        {p.rating} · {inr(p.price)}
                      </small>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Right Nav Actions */}
          <div className="nav-actions">
            <div className="hdr-acc-wrap">
              <NavLink
                to={isLoggedIn ? "/account" : "/login"}
                className="hdr-action hdr-account"
                onClick={(e) => {
                  if (isLoggedIn) {
                    e.preventDefault();
                    setAccMenuOpen((v) => !v);
                  }
                }}
              >
                <User size={20} />
                <span className="hdr-action-txt">
                  <small>
                    {isLoggedIn ? `Hello, ${userName}` : "Hello, Guest"}
                  </small>
                  <b>
                    {isLoggedIn ? "Account & Lists" : "Login / Register"}{" "}
                    <ChevronDown size={11} />
                  </b>
                </span>
              </NavLink>
              {isLoggedIn && accMenuOpen && (
                <div className="hdr-acc-menu on">
                  <div className="acc-menu-top">
                    <b>{user.name}</b>
                    <small>AXKART Verified Member</small>
                  </div>
                  <Link to="/account" onClick={() => setAccMenuOpen(false)}>
                    Your Account
                  </Link>
                  <Link to="/orders" onClick={() => setAccMenuOpen(false)}>
                    Your Orders
                  </Link>
                  <Link to="/wishlist" onClick={() => setAccMenuOpen(false)}>
                    Your Favourites ({cart.wishlist.length})
                  </Link>
                  <Link to="/addresses" onClick={() => setAccMenuOpen(false)}>
                    Your Addresses
                  </Link>
                  <Link to="/rewards" onClick={() => setAccMenuOpen(false)}>
                    AXKART Rewards
                  </Link>
                  <button
                    type="button"
                    className="acc-menu-logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>

            <NavLink
              to="/orders"
              className="hdr-action hdr-orders"
              aria-label="Returns and Orders"
            >
              <span className="hdr-action-txt">
                <small>Returns</small>
                <b>&amp; Orders</b>
              </span>
            </NavLink>

            <NavLink
              to="/wishlist"
              className="hdr-action hdr-wish"
              aria-label={`Favourites, ${cart.wishlist.length} items`}
            >
              <span className="hdr-ico-wrap">
                <Heart size={20} />
                <em className="hdr-badge">{cart.wishlist.length}</em>
              </span>
              <span className="hdr-action-label">Wishlist</span>
            </NavLink>

            <NavLink
              to="/cart"
              className="hdr-action hdr-cart"
              aria-label={`Cart, ${cart.count} items`}
            >
              <span className="hdr-ico-wrap">
                <ShoppingCart size={23} />
                <em className="hdr-badge orange">{cart.count}</em>
              </span>
              <span className="hdr-action-label">Cart</span>
            </NavLink>
          </div>
        </div>

        {/* Mobile Search Row (With Working Camera & Mic Icons) */}
        <div className="container mobile-search-row">
          <form
            className="search-bar mobile amz-search-mobile"
            onSubmit={submitSearch}
            role="search"
          >
            <Search size={16} className="m-search-ico" />
            <input
              type="text"
              placeholder="Search AXKART.in for products, brands..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products mobile"
            />
            {q && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQ("")}
                aria-label="Clear mobile search"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="button"
              className="search-tool"
              onClick={() => setVisualOpen(true)}
              aria-label="Visual search mobile"
            >
              <Camera size={16} />
            </button>
            <button
              type="button"
              className="search-tool"
              onClick={startVoiceSearch}
              aria-label="Voice search mobile"
            >
              <Mic size={16} />
            </button>
            <button type="submit" className="search-submit">
              Go
            </button>
          </form>
        </div>

        {/* Category Navigation Strip */}
        <nav className="cat-nav" aria-label="Category navigation">
          <div className="container cat-nav-inner">
            <button type="button" className="cat-all-btn" onClick={() => setOpen(true)}>
              <Menu size={15} /> All Categories
            </button>
            <div className="cat-nav-links">
              <Link to="/products?cat=offers" className="cat-nav-item">
                Today&apos;s Deals
              </Link>
              <Link to="/products" className="cat-nav-item">
                Best Sellers
              </Link>
              {CAT_BAR.map(({ id, label }) => (
                <Link key={id} to={`/products?cat=${id}`} className="cat-nav-item">
                  {label}
                </Link>
              ))}
            </div>
            <Link to="/products?cat=offers" className="best-offers-btn">
              <Flame size={14} /> Best Offers
            </Link>
          </div>
        </nav>
      </header>

      {/* Voice Search Modal */}
      {voiceOpen && (
        <div className="ax-modal-backdrop" onClick={closeVoiceModal}>
          <div
            className="ax-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Voice Search"
          >
            <div className="ax-modal-head">
              <b>
                <Mic size={17} /> AXKART Voice Search
              </b>
              <button
                type="button"
                onClick={closeVoiceModal}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="voice-modal-body">
              <button
                type="button"
                className={`voice-mic-circle ${voiceListening ? "listening" : ""}`}
                onClick={startVoiceSearch}
                aria-label="Toggle microphone"
              >
                <Mic size={32} />
              </button>
              <p className="voice-status">
                {voiceListening
                  ? "Listening... Speak product name now"
                  : voiceTranscript
                    ? `Heard: "${voiceTranscript}"`
                    : "Tap the mic to speak, or try a quick voice command below:"}
              </p>
              <div className="voice-chips">
                {VOICE_SAMPLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="voice-chip"
                    onClick={() => {
                      closeVoiceModal();
                      runSearch(s);
                    }}
                  >
                    &quot;{s}&quot;
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Visual Search Modal */}
      {visualOpen && (
        <div className="ax-modal-backdrop" onClick={() => setVisualOpen(false)}>
          <div
            className="ax-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Visual Search"
          >
            <div className="ax-modal-head">
              <b>
                <Camera size={17} /> AXKART Visual Search
              </b>
              <button
                type="button"
                onClick={() => setVisualOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="visual-modal-body">
              <label className="visual-dropzone">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleVisualUpload}
                  hidden
                />
                {visualPreview ? (
                  <img
                    src={visualPreview}
                    alt="Uploaded preview"
                    className="visual-preview-img"
                  />
                ) : (
                  <>
                    <Upload size={28} className="blue-ico" />
                    <b>Upload a product photo to find similar items</b>
                    <small>Supports JPG, PNG, WebP</small>
                  </>
                )}
              </label>

              <div className="visual-sample-head">
                <Sparkles size={13} /> Or test Visual Search with a sample
                image:
              </div>
              <div className="visual-sample-grid">
                {VISUAL_SAMPLES.map((v) => (
                  <button
                    key={v.label}
                    type="button"
                    className="visual-sample-btn"
                    onClick={() => {
                      setVisualOpen(false);
                      runSearch(v.query);
                    }}
                  >
                    <span className="visual-sample-img">
                      <ProductVisual type={v.visual} alt={v.label} />
                    </span>
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Slide-out Drawer */}
      <div
        className={`drawer-backdrop ${open ? "on" : ""}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`drawer ${open ? "on" : ""}`}
        aria-hidden={!open}
        aria-label="Mobile menu"
      >
        <div className="drawer-head">
          <Link to="/" onClick={() => setOpen(false)}>
            <AxkartLogo dark={false} size="sm" />
          </Link>
          <button
            type="button"
            className="drawer-close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <div className="drawer-user">
          <div className="drawer-avatar">
            {isLoggedIn ? (user.name || "U").slice(0, 2).toUpperCase() : "AX"}
          </div>
          <div>
            <b>{isLoggedIn ? `Hello, ${user.name}` : "Welcome, Guest"}</b>
            <small>
              {isLoggedIn
                ? `Verified Customer · ${deliveryLoc.city}`
                : "Login to access your account"}
            </small>
          </div>
        </div>
        <nav className="drawer-links">
          {DRAWER_NAV.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="drawer-auth-cta">
          {isLoggedIn ? (
            <button
              type="button"
              className="btn-outline-red block"
              onClick={handleLogout}
            >
              <LogOut size={15} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="btn-blue block"
              onClick={() => setOpen(false)}
            >
              Login / Register
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
