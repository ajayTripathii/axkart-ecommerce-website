import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, X, ChevronRight, Sparkles, Flame, ArrowRight } from "lucide-react";
import { CATEGORIES, CATEGORY_TREE } from "../data.js";
import ProductVisual from "../components/ProductVisual.jsx";

const POPULAR_TAGS = ["Mobiles", "Fashion", "Electronics", "Furniture", "Beauty", "Grocery", "Sports", "Books"];

const TRENDING_COLLECTIONS = [
  { title: "Summer Essentials", visual: "sunglasses", cat: "fashion" },
  { title: "Smart Gadgets", visual: "headphones", cat: "electronics" },
  { title: "Work From Home", visual: "laptop", cat: "electronics" },
  { title: "Wedding Collection", visual: "tshirt", cat: "fashion" },
  { title: "Home Makeover", visual: "airfryer", cat: "home" },
  { title: "Fitness Essentials", visual: "smartwatch", cat: "electronics" },
  { title: "Travel Essentials", visual: "backpack", cat: "fashion" },
  { title: "Everyday Essentials", visual: "charger", cat: "electronics" },
];

export default function Categories() {
  const [filterQ, setFilterQ] = useState("");
  const [activeId, setActiveId] = useState("mobiles");
  const [aiPrompt, setAiPrompt] = useState("");
  const navigate = useNavigate();

  const activeCat = CATEGORY_TREE.find((c) => c.id === activeId) || CATEGORY_TREE[0];

  const filteredCats = CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(filterQ.trim().toLowerCase()),
  );

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>All Categories</span>
      </div>

      {/* Hero Banner */}
      <div
        className="plp-banner plp-banner-bg"
        style={{
          background:
            "linear-gradient(120deg, #2e1065 0%, #5b21b6 56%, #ff6b00 100%)",
        }}
      >
        <svg className="plp-banner-waves" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,70 C220,115 420,25 680,75 C900,118 1060,40 1200,72 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.12)" />
          <path d="M0,88 C260,45 520,125 820,82 C1000,56 1110,95 1200,84 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.16)" />
        </svg>
        <span className="plp-banner-shimmer" aria-hidden="true" />
        <div className="plp-banner-copy">
          <h1>
            Explore <span>All Categories</span>
          </h1>
          <p>Discover everything you need, from everyday essentials to the latest trends — all in one place.</p>
        </div>
        <div className="plp-collage">
          {[
            { vis: "iphone", src: "/assets/prod-iphone.jpg", alt: "Smartphones" },
            { vis: "shoes", src: "/assets/prod-shoes.jpg", alt: "Fashion & Footwear" },
            { vis: "headphones", src: "/assets/prod-headphones.jpg", alt: "Electronics & Audio" },
            { vis: "airfryer", src: "/assets/prod-airfryer.jpg", alt: "Home & Kitchen" },
          ].map((item, idx) => (
            <div key={item.vis} className={`plp-collage-cutout card-${idx + 1}`}>
              <img src={item.src} alt={item.alt} />
            </div>
          ))}
        </div>
      </div>

      {/* Find Your Category */}
      <div className="section-card">
        <div className="find-cat-row">
          <div>
            <b>Find Your Category</b>
            <small>Search for a category or subcategory</small>
          </div>
          <div className="find-cat-right">
            <div className="find-input">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search categories, e.g. Fashion, Mobiles, Home & Kitchen..."
                value={filterQ}
                onChange={(e) => setFilterQ(e.target.value)}
              />
              {filterQ && (
                <button type="button" onClick={() => setFilterQ("")} aria-label="Clear">
                  <X size={15} />
                </button>
              )}
            </div>
            <div className="pop-searches">
              <span>Popular Searches:</span>
              {POPULAR_TAGS.map((t) => (
                <Link key={t} to={`/products?cat=${t.toLowerCase()}`} className="pop-chip">
                  <Flame size={12} /> {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Popular Categories Grid */}
      <div className="section-card">
        <div className="sec-head">
          <div>
            <h2>Popular Categories</h2>
            <p>Explore our most loved shopping categories.</p>
          </div>
          <Link to="/products" className="sec-link">View All Categories →</Link>
        </div>
        <div className="pop-cat-grid">
          {filteredCats.map((c) => (
            <Link key={c.id} to={`/products?cat=${c.id}`} className="pop-cat-tile">
              <span className="pop-cat-img">
                <ProductVisual type={c.visual} color={c.color} />
              </span>
              <b>{c.name}</b>
            </Link>
          ))}
        </div>
      </div>

      {/* All Categories & Subcategories */}
      <div className="section-card">
        <div className="sec-head">
          <div>
            <h2>All Categories &amp; Subcategories</h2>
            <p>Browse through all our categories and explore a wide range of subcategories.</p>
          </div>
        </div>
        <div className="cat-explorer">
          <div className="cat-explorer-side">
            {CATEGORY_TREE.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`cat-side-btn ${activeId === c.id ? "on" : ""}`}
                onClick={() => setActiveId(c.id)}
              >
                <span>{c.name}</span>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>

          <div className="cat-explorer-main">
            <div className="cat-exp-head">
              <h3>{activeCat.name}</h3>
              <p>{activeCat.sub}</p>
            </div>
            <div className="cat-exp-banner">
              <div>
                <h4>{activeCat.bannerTitle}</h4>
                <p>{activeCat.bannerSub}</p>
                <Link to={`/products?cat=${activeCat.id}`} className="btn-orange sm">
                  {activeCat.bannerCta} →
                </Link>
              </div>
              <div className="cat-exp-art">
                <ProductVisual type={activeCat.items[0].visual} />
              </div>
            </div>

            <h4 className="subcat-title">Explore Subcategories</h4>
            <div className="subcat-grid">
              {activeCat.items.map((item) => (
                <Link key={item.name} to={`/search?q=${encodeURIComponent(item.name)}`} className="subcat-card">
                  <div className="subcat-art"><ProductVisual type={item.visual} /></div>
                  <b>{item.name}</b>
                </Link>
              ))}
            </div>

            <div className="center-cta">
              <Link to={`/products?cat=${activeCat.id}`} className="btn-blue">
                View All {activeCat.name} Products <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Collections */}
      <div className="section-card">
        <div className="sec-head">
          <div>
            <h2>Trending Collections</h2>
            <p>Discover handpicked collections for every need and occasion.</p>
          </div>
          <Link to="/products" className="sec-link">View All Collections →</Link>
        </div>
        <div className="trend-col-grid">
          {TRENDING_COLLECTIONS.map((t) => (
            <Link key={t.title} to={`/products?cat=${t.cat}`} className="trend-col-card">
              <div className="trend-col-art"><ProductVisual type={t.visual} /></div>
              <div className="trend-col-foot">
                <b>{t.title}</b>
                <span className="circle-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* AI Category Finder */}
      <div className="ai-banner">
        <div className="ai-left">
          <img src="/assets/ai-robot.jpg" alt="AXKART AI Assistant" className="ai-bot-img" />
          <div>
            <h3>AXKART AI Category Finder</h3>
            <p>Not sure what to shop? Let AXKART AI find the right products and categories.</p>
          </div>
        </div>
        <form
          className="ai-finder-form"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(`/search?q=${encodeURIComponent(aiPrompt || "gift")}`);
          }}
        >
          <input
            type="text"
            placeholder='Tell us what you are looking for, e.g. "a gift under ₹1,000"...'
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
          />
          <button type="submit" className="btn-orange">
            <Sparkles size={15} /> Ask AI
          </button>
        </form>
      </div>
    </div>
  );
}
