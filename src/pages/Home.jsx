import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Zap,
  Sparkles,
  Camera,
  Mic,
  ArrowRight,
  CheckCircle2,
  Mail,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Award,
  Smartphone,
  Store,
} from "lucide-react";
import { ALL_PRODUCTS, CATEGORIES } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import { useCart } from "../cart.jsx";

const HERO_SLIDES = [
  {
    tag: "AXKART GREAT SHOPPING FESTIVAL",
    title: "Big Brands. Bigger Savings.",
    sub: "Up to 70% OFF on Mobiles, Electronics, Fashion & Home Appliances",
    badge: "Up to 70% OFF*",
    cta: "Shop Now",
    to: "/products",
    bgImage: "/assets/hero-showcase.jpg",
    overlay: "linear-gradient(95deg, rgba(11, 22, 44, 0.92) 0%, rgba(15, 76, 129, 0.78) 55%, rgba(255, 107, 0, 0.45) 100%)",
    showcase: [110, 101, 104],
  },
  {
    tag: "LATEST 5G SMARTPHONES",
    title: "Upgrade Your Smartphone.",
    sub: "No-Cost EMI · Extra Exchange Bonus · Instant Bank Discounts",
    badge: "Up to 40% OFF*",
    cta: "Explore Mobiles",
    to: "/products?cat=mobiles",
    bgImage: "/assets/promo-electronics.jpg",
    overlay: "linear-gradient(95deg, rgba(11, 22, 44, 0.94) 0%, rgba(29, 78, 216, 0.78) 60%, rgba(15, 23, 42, 0.5) 100%)",
    showcase: [109, 111, 112],
  },
  {
    tag: "FASHION & LIFESTYLE FIESTA",
    title: "Style That Defines You.",
    sub: "Running Shoes · Backpacks · Men's Apparel · Polarized Sunglasses",
    badge: "Min 40% OFF*",
    cta: "Shop Fashion",
    to: "/products?cat=fashion",
    bgImage: "/assets/promo-fashion.jpg",
    overlay: "linear-gradient(95deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 76, 129, 0.75) 55%, rgba(249, 115, 22, 0.45) 100%)",
    showcase: [102, 108, 114],
  },
];

const QUAD_CARDS = [
  {
    title: "Up to 60% off | Electronics & Audio",
    linkText: "See all offers",
    to: "/products?cat=electronics",
    items: [
      { id: 101, label: "Headphones" },
      { id: 104, label: "Smartwatches" },
      { id: 105, label: "TWS Earbuds" },
      { id: 106, label: "Speakers" },
    ],
  },
  {
    title: "Latest 5G Smartphones | No Cost EMI",
    linkText: "Explore mobiles",
    to: "/products?cat=mobiles",
    items: [
      { id: 110, label: "iPhone 15" },
      { id: 109, label: "Samsung 5G" },
      { id: 111, label: "OnePlus Nord" },
      { id: 112, label: "Redmi Note 13" },
    ],
  },
  {
    title: "Starting ₹399 | Fashion & Footwear",
    linkText: "Shop fashion",
    to: "/products?cat=fashion",
    items: [
      { id: 102, label: "Running Shoes" },
      { id: 108, label: "Backpacks" },
      { id: 114, label: "Polo T-Shirts" },
      { id: 118, label: "Sunglasses" },
    ],
  },
  {
    title: "Home, Kitchen & Computing Deals",
    linkText: "Shop home & tech",
    to: "/products?cat=home",
    items: [
      { id: 115, label: "Digital Air Fryer" },
      { id: 116, label: "Mixer Grinder" },
      { id: 117, label: "SlimBook Laptop" },
      { id: 103, label: "Power Banks" },
    ],
  },
];

const BUDGET_BLOCKS = [
  { label: "Under", price: "₹199", to: "/products?cat=electronics", visual: "earbuds", bg: "#e0f2fe" },
  { label: "Under", price: "₹499", to: "/products?cat=fashion", visual: "tshirt", bg: "#ffedd5" },
  { label: "Under", price: "₹999", to: "/products?cat=electronics", visual: "powerbank", bg: "#dcfce7" },
  { label: "Under", price: "₹1,999", to: "/products?cat=fashion", visual: "shoes", bg: "#fef3c7" },
];

const BRAND_TILES = [
  { name: "SAMSUNG", query: "Samsung" },
  { name: "boAt", query: "boAt" },
  { name: "Apple", query: "iPhone" },
  { name: "OnePlus", query: "OnePlus" },
  { name: "JBL", query: "JBL" },
  { name: "Noise", query: "Noise" },
  { name: "Redmi", query: "Redmi" },
  { name: "AXKART", query: "AXKART" },
];

const TREND_TABS = [
  { id: "all", label: "All Products" },
  { id: "fashion", label: "Fashion" },
  { id: "electronics", label: "Electronics" },
  { id: "mobiles", label: "Mobiles" },
  { id: "home", label: "Home & Kitchen" },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState("all");
  const [email, setEmail] = useState("");
  const [secsLeft, setSecsLeft] = useState(8 * 3600 + 24 * 60 + 56);
  const [quadSpot, setQuadSpot] = useState(0);
  const [hoveredQuadCard, setHoveredQuadCard] = useState(null);
  const navigate = useNavigate();
  const cart = useCart();

  useEffect(() => {
    const t = window.setInterval(
      () => setSlide((s) => (s + 1) % HERO_SLIDES.length),
      5500,
    );
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(
      () => setQuadSpot((s) => (s + 1) % 4),
      2200,
    );
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(
      () => setSecsLeft((s) => (s > 0 ? s - 1 : 0)),
      1000,
    );
    return () => window.clearInterval(t);
  }, []);

  const hh = String(Math.floor(secsLeft / 3600)).padStart(2, "0");
  const mm = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, "0");
  const ss = String(secsLeft % 60).padStart(2, "0");

  const todaysDeals = ALL_PRODUCTS.slice(0, 6);
  const flashSale = [
    ALL_PRODUCTS[14],
    ALL_PRODUCTS[15],
    ALL_PRODUCTS[16],
    ALL_PRODUCTS[3],
    ALL_PRODUCTS[0],
  ].filter(Boolean);
  const trending =
    tab === "all"
      ? ALL_PRODUCTS.slice(6, 12)
      : ALL_PRODUCTS.filter((p) => p.cat === tab).slice(0, 6);
  const s = HERO_SLIDES[slide];
  const showcaseProducts = s.showcase
    .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="home-page">
      {/* Amazon.in-style Full-Width Hero Banner Carousel with Real Background Images */}
      <section className="hero-amazon-wrap">
        <div
          className="hero-banner amz-hero-full"
          style={{
            backgroundImage: `${s.overlay}, url(${s.bgImage})`,
          }}
        >
          <div className="container hero-inner-flex">
            <button
              type="button"
              className="hero-arrow left"
              onClick={() =>
                setSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous slide"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="hero-content">
              <span className="hero-pill">{s.tag}</span>
              <h1>{s.title}</h1>
              <p>{s.sub}</p>
              <div className="hero-cta-row">
                <span className="hero-off-tag">{s.badge}</span>
                <Link to={s.to} className="btn-orange">
                  {s.cta} <ArrowRight size={15} />
                </Link>
                <Link to="/categories" className="btn-glass">
                  Explore Deals
                </Link>
              </div>
            </div>

            <div className="hero-product-collage">
              {showcaseProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product?id=${p.id}`}
                  className="hero-mini-prod"
                  title={p.name}
                >
                  <div className="hero-mini-img">
                    <ProductVisual type={p.visual} alt={p.name} />
                  </div>
                  <span>{p.brand}</span>
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="hero-arrow right"
              onClick={() => setSlide((slide + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="hero-dots">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={slide === idx ? "on" : ""}
                onClick={() => setSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="hero-bottom-fade" />
        </div>
      </section>

      {/* Amazon.in-style Overlapping 4-Column Quad Cards */}
      <section className="container amazon-quad-section">
        <div className="amazon-quad-grid">
          {QUAD_CARDS.map((card, cardIdx) => (
            <div
              className="amazon-quad-card"
              key={card.title}
              style={{ "--card-idx": cardIdx }}
              onMouseEnter={() => setHoveredQuadCard(cardIdx)}
              onMouseLeave={() => setHoveredQuadCard(null)}
            >
              <h3>{card.title}</h3>
              <div className="quad-items-2x2">
                {card.items.map((item, itemIdx) => {
                  const prod = ALL_PRODUCTS.find((p) => p.id === item.id);
                  if (!prod) return null;
                  const isSpot = hoveredQuadCard === null && quadSpot === itemIdx;
                  return (
                    <Link
                      key={prod.id}
                      to={`/product?id=${prod.id}`}
                      className={`quad-item${isSpot ? " is-spotlight" : ""}`}
                    >
                      <div className="quad-item-img">
                        <ProductVisual type={prod.visual} alt={prod.name} />
                        <span className="quad-price-pill">
                          ₹{prod.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
              <Link to={card.to} className="quad-see-more">
                {card.linkText} <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Top Trust Strip */}
      <section className="container">
        <div className="home-trust-strip">
          <div className="home-trust-item">
            <span className="trust-ico orange"><Truck size={18} /></span>
            <div>
              <b>Fast Delivery</b>
              <small>Free above ₹499</small>
            </div>
          </div>
          <div className="home-trust-item">
            <span className="trust-ico blue"><ShieldCheck size={18} /></span>
            <div>
              <b>Secure Payments</b>
              <small>100% Safe &amp; Encrypted</small>
            </div>
          </div>
          <div className="home-trust-item">
            <span className="trust-ico orange"><RotateCcw size={18} /></span>
            <div>
              <b>Easy Returns</b>
              <small>7 Days Replacement</small>
            </div>
          </div>
          <div className="home-trust-item">
            <span className="trust-ico blue"><Headphones size={18} /></span>
            <div>
              <b>24×7 Support</b>
              <small>We&apos;re here to help</small>
            </div>
          </div>
          <div className="home-trust-item">
            <span className="trust-ico orange"><Award size={18} /></span>
            <div>
              <b>Trusted Sellers</b>
              <small>Verified &amp; Reliable</small>
            </div>
          </div>
        </div>
      </section>

      {/* Bank & UPI Instant Offer Strip (Amazon/Flipkart Style) */}
      <section className="container">
        <div className="bank-offers-strip">
          <div className="bank-offer-pill hdfc">
            <span className="bank-badge">HDFC BANK</span>
            <div>
              <b>10% Instant Discount</b>
              <small>On Credit &amp; Debit Cards up to ₹1,500</small>
            </div>
          </div>
          <div className="bank-offer-pill sbi">
            <span className="bank-badge">SBI CARD</span>
            <div>
              <b>Flat ₹1,250 Off</b>
              <small>On Mobiles &amp; Electronics EMI</small>
            </div>
          </div>
          <div className="bank-offer-pill icici">
            <span className="bank-badge">ICICI BANK</span>
            <div>
              <b>No-Cost EMI</b>
              <small>Up to 9 Months on Top Brands</small>
            </div>
          </div>
          <div className="bank-offer-pill upi">
            <span className="bank-badge">AXKART UPI</span>
            <div>
              <b>₹100 Cashback</b>
              <small>On First UPI Order Above ₹999</small>
            </div>
          </div>
        </div>
      </section>

      {/* Wide Mega Festival Offer Banner with Background Image */}
      <section className="container">
        <Link
          to="/products?cat=offers"
          className="mega-offer-banner"
          style={{
            backgroundImage:
              "linear-gradient(95deg, rgba(11, 22, 44, 0.92) 0%, rgba(15, 76, 129, 0.78) 52%, rgba(255, 107, 0, 0.62) 100%), url(/assets/hero-showcase.jpg)",
          }}
        >
          <div className="mega-offer-left">
            <span className="mega-offer-pill">LIMITED TIME FESTIVAL OFFER</span>
            <h2>Blockbuster Deals · Up to 70% OFF + Extra 10% Bank Discount</h2>
            <p>Shop Smartphones, Audio Gear, Fashion &amp; Home Essentials with FREE Next-Day Delivery</p>
          </div>
          <span className="btn-orange">Grab Offer Now →</span>
        </Link>
      </section>

      {/* Today's Deals */}
      <section className="container section-card">
        <div className="sec-head">
          <div>
            <h2>Today&apos;s Deals</h2>
            <p>Handpicked products at unbeatable prices with live cart controls</p>
          </div>
          <Link to="/products" className="sec-link">
            View All Deals <ArrowRight size={14} />
          </Link>
        </div>
        <div className="prod-grid six">
          {todaysDeals.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="container flash-section">
        <div className="flash-left">
          <span className="flash-pill">
            <Zap size={14} fill="currentColor" /> Flash Sale
          </span>
          <h3>Limited Time Offer</h3>
          <small>Ends In</small>
          <div className="flash-timer">
            <div>
              <b>{hh}</b>
              <span>Hours</span>
            </div>
            <div>
              <b>{mm}</b>
              <span>Minutes</span>
            </div>
            <div>
              <b>{ss}</b>
              <span>Seconds</span>
            </div>
          </div>
          <Link to="/products?cat=electronics" className="btn-white sm">
            Shop Now <ArrowRight size={14} />
          </Link>
        </div>
        <div className="flash-right">
          {flashSale.map((p) => (
            <ProductCard key={p.id} p={p} compact />
          ))}
        </div>
      </section>

      {/* 3-Column Background-Image Promo Banners (Amazon-style Lifestyle Cards) */}
      <section className="container promo-tri-grid">
        <Link
          to="/products?cat=fashion"
          className="promo-bg-card"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(11, 22, 44, 0.88) 0%, rgba(11, 22, 44, 0.45) 100%), url(/assets/promo-fashion.jpg)",
          }}
        >
          <span className="promo-tag">Fashion Fiesta</span>
          <h3>Latest Styles for Everyone</h3>
          <p>Up to 60% OFF on Footwear &amp; Apparel</p>
          <span className="btn-orange sm">Shop Fashion →</span>
        </Link>

        <Link
          to="/products?cat=electronics"
          className="promo-bg-card"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(15, 76, 129, 0.90) 0%, rgba(11, 22, 44, 0.48) 100%), url(/assets/promo-electronics.jpg)",
          }}
        >
          <span className="promo-tag blue">Tech Upgrade</span>
          <h3>Smart Gadgets at Best Prices</h3>
          <p>Headphones, Laptops &amp; Smartwatches</p>
          <span className="btn-orange sm">Shop Electronics →</span>
        </Link>

        <Link
          to="/products?cat=home"
          className="promo-bg-card"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(11, 22, 44, 0.88) 0%, rgba(15, 76, 129, 0.48) 100%), url(/assets/promo-home.svg)",
          }}
        >
          <span className="promo-tag">Beautiful Homes</span>
          <h3>Home &amp; Kitchen Essentials</h3>
          <p>Air Fryers, Mixers &amp; Daily Comfort</p>
          <span className="btn-orange sm">Shop Home →</span>
        </Link>
      </section>

      {/* Shop by Category */}
      <section className="container section-card">
        <div className="sec-head">
          <div>
            <h2>Shop by Category</h2>
            <p>Curated collections across top categories — pick a category and start shopping</p>
          </div>
          <Link to="/categories" className="sec-link">
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>
        <div className="cat-grid-premium">
          {CATEGORIES.slice(0, 10).map((c) => (
            <Link key={c.id} to={`/products?cat=${c.id}`} className="cat-card-premium">
              <span className="cat-card-img">
                <ProductVisual type={c.visual} alt={c.name} />
              </span>
              <span className="cat-card-info">
                <b>{c.name}</b>
                <small>{c.count}</small>
              </span>
              <span className="cat-card-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="container section-card">
        <div className="sec-head wrap">
          <div>
            <h2>Trending Now</h2>
            <p>Discover what&apos;s popular and in demand across India</p>
          </div>
          <div className="tab-pills">
            {TREND_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-pill ${tab === t.id ? "on" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="prod-grid six">
          {trending.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Shop by Budget + Favourite Brands */}
      <section className="container budget-brands-grid">
        <div className="section-card">
          <div className="sec-head">
            <div>
              <h2>Shop by Budget</h2>
              <p>Big savings for every pocket</p>
            </div>
            <Link to="/products" className="sec-link">View All →</Link>
          </div>
          <div className="budget-four-grid">
            {BUDGET_BLOCKS.map((b) => (
              <Link
                key={b.price}
                to={b.to}
                className="budget-tile"
                style={{ background: b.bg }}
              >
                <div className="budget-copy">
                  <small>{b.label}</small>
                  <b>{b.price}</b>
                </div>
                <div className="budget-img">
                  <ProductVisual type={b.visual} alt={b.price} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="sec-head">
            <div>
              <h2>Shop Your Favourite Brands</h2>
              <p>100% Genuine products from top brands</p>
            </div>
            <Link to="/products" className="sec-link">View All →</Link>
          </div>
          <div className="brand-tiles-grid">
            {BRAND_TILES.map((b) => (
              <Link
                key={b.name}
                to={`/search?q=${encodeURIComponent(b.query)}`}
                className="brand-tile"
              >
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AXKART AI Shopping Assistant (with real AI Robot image) */}
      <section className="container ai-banner-rich">
        <div className="ai-banner-left">
          <img src="/assets/ai-robot.jpg" alt="AXKART AI Assistant" className="ai-robot-img" />
          <div>
            <span className="ai-badge-light">
              <Sparkles size={12} /> AXKART AI SHOPPING
            </span>
            <h3>Find, Compare &amp; Shop Smarter with AI</h3>
            <p>
              Use visual search, voice commands, or instant smart compare to
              pick the best product in seconds.
            </p>
          </div>
        </div>
        <div className="ai-banner-actions">
          <button
            type="button"
            className="btn-glass"
            onClick={() => navigate("/search?q=headphones")}
          >
            <Camera size={15} /> Visual Search
          </button>
          <button
            type="button"
            className="btn-glass"
            onClick={() => navigate("/search?q=smartwatch")}
          >
            <Mic size={15} /> Voice Search
          </button>
          <Link to="/products" className="btn-orange">
            Try AXKART AI <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Premium App Showcase & Seller Growth Hub */}
      <section className="container app-seller-grid">
        <div className="app-promo-card">
          <div className="app-promo-copy">
            <span className="promo-pill-badge">
              <Smartphone size={12} /> AXKART APP · 4.8★
            </span>
            <h3>Shop Smarter on the AXKART App</h3>
            <p>Unlock app-only flash deals, 1-tap UPI checkout &amp; live order tracking.</p>
            <div className="app-promo-bottom">
              <div className="app-qr-box">
                <img src="/assets/app-qr.jpg" alt="Scan QR" className="app-qr-mini" />
                <span>Scan QR</span>
              </div>
              <div className="app-store-btns">
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="promo-btn-orange"
                >
                  Google Play →
                </a>
                <a
                  href="https://www.apple.com/in/app-store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="promo-btn-glass"
                >
                  App Store →
                </a>
              </div>
            </div>
          </div>
          <div className="ax-phone-mockup" aria-hidden="true">
            <div className="ax-phone-notch" />
            <div className="ax-phone-screen">
              <div className="ax-phone-top">
                <span className="ax-phone-logo">AXKART</span>
                <span className="ax-phone-tag">APP</span>
              </div>
              <div className="ax-phone-banner">
                <small>APP EXCLUSIVE</small>
                <strong>Extra 20% OFF</strong>
              </div>
              <div className="ax-phone-tiles">
                <div className="ax-phone-tile">
                  <span>5G Phones</span>
                  <b>₹12,999</b>
                </div>
                <div className="ax-phone-tile">
                  <span>Audio Fest</span>
                  <b>60% OFF</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="seller-promo-card">
          <div className="seller-promo-copy">
            <span className="promo-pill-badge warm">
              <Store size={12} /> SELLER HUB · 0% PENALTY
            </span>
            <h3>Grow Your Business with AXKART</h3>
            <p>Reach crores of buyers across India with low commission &amp; 7-day payouts.</p>
            <div className="seller-stats-row">
              <div>
                <strong>50K+</strong>
                <span>Active Sellers</span>
              </div>
              <div>
                <strong>19,000+</strong>
                <span>Pin Codes</span>
              </div>
              <div>
                <strong>7-Day</strong>
                <span>Fast Payouts</span>
              </div>
            </div>
            <Link to="/about" className="promo-btn-white">
              Become a Seller →
            </Link>
          </div>
          <div className="seller-portrait-wrap">
            <img src="/assets/seller-man.jpg" alt="Sell on AXKART" className="seller-man-img" />
            <span className="seller-verified-pill">
              <CheckCircle2 size={11} /> Verified Partner
            </span>
          </div>
        </div>
      </section>

      {/* Recently Viewed (Amazon-style browsing history) */}
      {cart.recentlyViewed.length > 0 && (
        <section className="container section-card">
          <div className="sec-head">
            <div>
              <h2>Your Browsing History</h2>
              <p>Pick up where you left off</p>
            </div>
            <Link to="/products" className="sec-link">
              Explore More →
            </Link>
          </div>
          <div className="prod-grid six">
            {cart.recentlyViewed.slice(0, 6).map((p) => (
              <ProductCard key={p.id} p={p} compact />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="container newsletter-bar">
        <div className="news-copy">
          <span className="news-ico">
            <Mail size={20} />
          </span>
          <div>
            <b>Never Miss a Great Deal!</b>
            <small>
              Get updates on exclusive offers, new arrivals and shopping festivals.
            </small>
          </div>
        </div>
        <form
          className="news-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) {
              cart.showToast("Subscribed to AXKART deal alerts!");
              setEmail("");
            }
          }}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn-orange">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
