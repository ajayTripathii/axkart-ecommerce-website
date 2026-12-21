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
  {
    label: "Under",
    price: "₹199",
    tag: "FAST MOVING",
    sub: "Accessories & Daily Picks",
    to: "/products?maxPrice=199",
    visual: "earbuds",
    bg: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
    accent: "#1d4ed8",
  },
  {
    label: "Under",
    price: "₹499",
    tag: "TRENDING",
    sub: "Tees, Books & Skincare",
    to: "/products?maxPrice=499",
    visual: "tshirt",
    bg: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)",
    accent: "#c2410c",
  },
  {
    label: "Under",
    price: "₹999",
    tag: "VALUE DEALS",
    sub: "Power Banks & Shades",
    to: "/products?maxPrice=999",
    visual: "powerbank",
    bg: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
    accent: "#15803d",
  },
  {
    label: "Under",
    price: "₹1,999",
    tag: "TOP RATED",
    sub: "Shoes, Watches & Audio",
    to: "/products?maxPrice=1999",
    visual: "shoes",
    bg: "linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)",
    accent: "#b45309",
  },
];

const BRAND_TILES = [
  {
    name: "SAMSUNG",
    query: "Samsung",
    sub: "Galaxy 5G & Audio",
    accent: "#1428a0",
    glow: "rgba(20, 40, 160, 0.14)",
    logo: (
      <svg viewBox="0 0 140 42" className="brand-svg" aria-hidden="true">
        <text
          x="70"
          y="27"
          textAnchor="middle"
          fill="#1428a0"
          fontSize="20"
          fontWeight="900"
          letterSpacing="2.4"
          fontFamily="'Arial Black', 'Segoe UI', sans-serif"
        >
          SAMSUNG
        </text>
      </svg>
    ),
  },
  {
    name: "boAt",
    query: "boAt",
    sub: "Headphones & TWS",
    accent: "#dc2626",
    glow: "rgba(220, 38, 38, 0.14)",
    logo: (
      <svg viewBox="0 0 130 42" className="brand-svg" aria-hidden="true">
        <text x="18" y="30" fill="#0f172a" fontSize="25" fontWeight="900" fontFamily="'Segoe UI', Arial, sans-serif">
          bo
        </text>
        <path d="M59 9L49 30h6.2l3.8-8.6L62.8 30H69L59 9z" fill="#dc2626" />
        <polygon points="59,17 56.5,24 61.5,24" fill="#ffffff" />
        <text x="70" y="30" fill="#0f172a" fontSize="25" fontWeight="900" fontFamily="'Segoe UI', Arial, sans-serif">
          t
        </text>
      </svg>
    ),
  },
  {
    name: "Apple",
    query: "iPhone",
    sub: "iPhone 15 & Flagships",
    accent: "#111827",
    glow: "rgba(17, 24, 39, 0.12)",
    logo: (
      <svg viewBox="0 0 120 42" className="brand-svg" aria-hidden="true">
        <path
          d="M36.5 22.1c0-3.8 3.1-5.6 3.2-5.7-1.7-2.5-4.4-2.9-5.4-2.9-2.3-.2-4.5 1.4-5.7 1.4-1.2 0-3-1.3-4.9-1.3-2.5 0-4.8 1.5-6.1 3.7-2.6 4.5-.7 11.2 1.9 14.9 1.2 1.8 2.7 3.8 4.7 3.7 1.9-.1 2.6-1.2 4.8-1.2 2.2 0 2.9 1.2 4.8 1.2 2 0 3.3-1.8 4.5-3.6 1.4-2.1 2-4.1 2-4.2-.1 0-3.8-1.5-3.8-5.9zM32.8 11.1c1-1.2 1.7-2.9 1.5-4.6-1.5.1-3.3 1-4.3 2.2-.9 1.1-1.7 2.8-1.5 4.5 1.6.1 3.3-.9 4.3-2.1z"
          fill="#111827"
        />
        <text x="48" y="29" fill="#111827" fontSize="19" fontWeight="700" fontFamily="-apple-system, 'Segoe UI', Arial, sans-serif">
          Apple
        </text>
      </svg>
    ),
  },
  {
    name: "OnePlus",
    query: "OnePlus",
    sub: "Nord 5G Series",
    accent: "#eb0028",
    glow: "rgba(235, 0, 40, 0.14)",
    logo: (
      <svg viewBox="0 0 140 42" className="brand-svg" aria-hidden="true">
        <rect x="8" y="8" width="24" height="24" fill="none" stroke="#eb0028" strokeWidth="2.8" />
        <rect x="26" y="5" width="9" height="9" fill="#ffffff" />
        <path d="M30.5 6v7M27 9.5h7" stroke="#eb0028" strokeWidth="2.4" strokeLinecap="square" />
        <text x="20" y="25.5" textAnchor="middle" fill="#eb0028" fontSize="14.5" fontWeight="900" fontFamily="Arial, sans-serif">
          1
        </text>
        <text x="43" y="27.5" fill="#111827" fontSize="18" fontWeight="700" letterSpacing="-0.3" fontFamily="'Segoe UI', Arial, sans-serif">
          OnePlus
        </text>
      </svg>
    ),
  },
  {
    name: "JBL",
    query: "JBL",
    sub: "Pro Sound Speakers",
    accent: "#ff5500",
    glow: "rgba(255, 85, 0, 0.15)",
    logo: (
      <svg viewBox="0 0 110 42" className="brand-svg" aria-hidden="true">
        <rect x="20" y="5" width="70" height="32" rx="6" fill="#ff5500" />
        <circle cx="35" cy="12" r="2.2" fill="#ffffff" />
        <text
          x="55"
          y="29"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="21"
          fontWeight="900"
          letterSpacing="1.4"
          fontFamily="'Arial Black', sans-serif"
        >
          JBL
        </text>
      </svg>
    ),
  },
  {
    name: "Noise",
    query: "Noise",
    sub: "Smartwatches & Bands",
    accent: "#0f172a",
    glow: "rgba(15, 23, 42, 0.12)",
    logo: (
      <svg viewBox="0 0 130 42" className="brand-svg" aria-hidden="true">
        <circle cx="23" cy="21" r="12.5" fill="#0f172a" />
        <path
          d="M17.5 26V16l11 10V16"
          stroke="#ffffff"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="42"
          y="27.5"
          fill="#0f172a"
          fontSize="20"
          fontWeight="900"
          letterSpacing="2.2"
          fontFamily="'Segoe UI', Arial, sans-serif"
        >
          NOISE
        </text>
      </svg>
    ),
  },
  {
    name: "Xiaomi",
    query: "Redmi",
    sub: "Redmi & Xiaomi 5G",
    accent: "#ff6900",
    glow: "rgba(255, 105, 0, 0.15)",
    logo: (
      <img
        src="/assets/xiaomi-logo.svg"
        alt="Xiaomi Redmi"
        className="brand-svg"
        style={{ objectFit: "contain", maxWidth: "118px", height: "34px" }}
      />
    ),
  },
  {
    name: "AXKART",
    query: "AXKART",
    sub: "AXKART Originals",
    accent: "#5b21b6",
    glow: "rgba(91, 33, 182, 0.15)",
    logo: (
      <svg viewBox="0 0 136 42" className="brand-svg" aria-hidden="true">
        <defs>
          <linearGradient id="axBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="55%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#ff6b00" />
          </linearGradient>
        </defs>
        <rect x="6" y="7" width="28" height="28" rx="9" fill="url(#axBrandGrad)" />
        <text x="20" y="26" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="900" fontFamily="Arial, sans-serif">
          AX
        </text>
        <text x="41" y="27.5" fill="#2e1065" fontSize="17.5" fontWeight="900" letterSpacing="0.8" fontFamily="'Segoe UI', Arial, sans-serif">
          AXKART
        </text>
      </svg>
    ),
  },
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
            >
              <h3>{card.title}</h3>
              <div className="quad-items-2x2">
                {card.items.map((item) => {
                  const prod = ALL_PRODUCTS.find((p) => p.id === item.id);
                  if (!prod) return null;
                  return (
                    <Link
                      key={prod.id}
                      to={`/product?id=${prod.id}`}
                      className="quad-item"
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
            <div className="bank-logo-box bank-logo-wide" aria-hidden="true">
              <img src="/assets/hdfc-logo.svg" alt="HDFC Bank" className="bank-img-logo" />
            </div>
            <div className="bank-offer-copy">
              <span className="bank-name-tag">HDFC BANK</span>
              <b>10% Instant Discount</b>
              <small>On Credit &amp; Debit Cards up to ₹1,500</small>
            </div>
          </div>

          <div className="bank-offer-pill sbi">
            <div className="bank-logo-box bank-logo-sbi" aria-hidden="true">
              <img src="/assets/sbi-logo.svg" alt="SBI Card" className="bank-img-logo" />
            </div>
            <div className="bank-offer-copy">
              <span className="bank-name-tag">SBI CARD</span>
              <b>Flat ₹1,250 Off</b>
              <small>On Mobiles &amp; Electronics EMI</small>
            </div>
          </div>

          <div className="bank-offer-pill icici">
            <div className="bank-logo-box bank-logo-wide" aria-hidden="true">
              <img src="/assets/icici-logo.svg" alt="ICICI Bank" className="bank-img-logo" />
            </div>
            <div className="bank-offer-copy">
              <span className="bank-name-tag">ICICI BANK</span>
              <b>No-Cost EMI</b>
              <small>Up to 9 Months on Top Brands</small>
            </div>
          </div>

          <div className="bank-offer-pill upi">
            <div className="bank-logo-box upi-logo" aria-hidden="true">
              <svg viewBox="0 0 44 44" className="bank-svg">
                <defs>
                  <linearGradient id="axUpiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2e1065" />
                    <stop offset="55%" stopColor="#6d28d9" />
                    <stop offset="100%" stopColor="#ff6b00" />
                  </linearGradient>
                </defs>
                <rect width="44" height="44" rx="10" fill="url(#axUpiGrad)" />
                <path d="M13 13l8 9-8 9" stroke="#ffffff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 13l8 9-8 9" stroke="#ffb347" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bank-offer-copy">
              <span className="bank-name-tag">AXKART UPI</span>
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
                style={{ background: b.bg, "--budget-accent": b.accent }}
              >
                <div className="budget-copy">
                  <span className="budget-pill-tag">{b.tag}</span>
                  <small>{b.label}</small>
                  <b>{b.price}</b>
                  <span className="budget-sub">{b.sub}</span>
                  <span className="budget-cta">Explore Deals →</span>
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
                style={{ "--brand-accent": b.accent, "--brand-glow": b.glow }}
              >
                <div className="brand-logo-wrap">{b.logo}</div>
                <small className="brand-sub">{b.sub}</small>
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
