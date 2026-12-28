import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  Star,
  Truck,
  ShieldCheck,
  Tag,
  Banknote,
  Search,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ALL_PRODUCTS, inr } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";
import ProductVisual from "../components/ProductVisual.jsx";

const CAT_LABELS = {
  all: {
    title: "All Products",
    variant: "bbd-fest",
    tag: "BIG BILLION DEALS",
    slides: [
      { bg: "/assets/navbg/bestsellers.jpg", bgPos: "center center", offerBig: "UP TO 55% OFF", offerSub: "Bestsellers", promo: "Extra 10% Instant Discount on HDFC & ICICI Cards", cta: "Shop Now", to: "/product?id=110" },
    ],
    grad: "linear-gradient(120deg, #2e1065 0%, #5b21b6 56%, #ff6b00 100%)",
  },
  mobiles: {
    title: "Mobiles & Smartphones",
    variant: "bbd-split",
    tag: "5G EXCHANGE FEST",
    slides: [
      { bg: "/assets/hero-showcase.jpg", bgPos: "center center", offerBig: "NO COST EMI", offerSub: "From ₹2,499/mo*", promo: "iPhone 15 & Galaxy 5G · ₹4,000 Instant Bank Off", cta: "Shop iPhone 15", to: "/product?id=110" },
    ],
    grad: "linear-gradient(120deg, #1e1b4b 0%, #4c1d95 56%, #2563eb 100%)",
  },
  fashion: {
    title: "Fashion & T-Shirts",
    variant: "bbd-editorial",
    tag: "STYLE FIESTA",
    slides: [
      { bg: "/assets/promo-fashion.jpg", bgPos: "center 14%", offerBig: "MIN 40% OFF", offerSub: "New Season", promo: "Streetwear, Polos & Sneakers · Easy 14-Day Returns", cta: "Shop Fashion", to: "/product?id=113" },
    ],
    grad: "linear-gradient(120deg, #3b0764 0%, #9d174d 56%, #ff6b00 100%)",
  },
  electronics: {
    title: "Electronics & Audio",
    variant: "bbd-split",
    tag: "TECH DHAMAKA",
    slides: [
      { bg: "/assets/promo-electronics.jpg", bgPos: "center center", offerBig: "UP TO 60% OFF", offerSub: "Audio & Laptops", promo: "Wireless Headphones, Laptops & Smartwatches", cta: "Shop Audio", to: "/product?id=101" },
    ],
    grad: "linear-gradient(120deg, #1e1b4b 0%, #4c1d95 58%, #0284c7 100%)",
  },
  home: {
    title: "Home & Kitchen",
    variant: "bbd-fresh",
    tag: "HOME SAVER DAYS",
    slides: [
      { bg: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "SAVE 45%", offerSub: "Kitchen Sale", promo: "Digital Air Fryers & 750W Mixer Grinders", cta: "Shop Air Fryer", to: "/product?id=115" },
    ],
    grad: "linear-gradient(120deg, #2e1065 0%, #0f766e 58%, #ff6b00 100%)",
  },
  beauty: {
    title: "Beauty & Personal Care",
    variant: "bbd-editorial",
    tag: "GLOW BBD SALE",
    slides: [
      { bg: "https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "UP TO 50% OFF", offerSub: "Makeup & Glow", promo: "Makeup Kits, Facewash, Creams & Vitamin C Serums", cta: "Shop Beauty", to: "/product?id=129" },
    ],
    grad: "linear-gradient(120deg, #4c0519 0%, #be185d 56%, #ff6b00 100%)",
  },
  grocery: {
    title: "Grocery & Fresh Mart",
    variant: "bbd-fresh",
    tag: "SUPER MART BBD",
    slides: [
      { bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "FRESH & PURE", offerSub: "Express Mart", promo: "Organic Produce, Dry Fruits & Daily Pantry Staples", cta: "Shop Grocery", to: "/product?id=132" },
    ],
    grad: "linear-gradient(120deg, #052e16 0%, #15803d 58%, #ff6b00 100%)",
  },
  sports: {
    title: "Sports & Fitness",
    variant: "bbd-arcade",
    tag: "FIT INDIA BBD",
    slides: [
      { bg: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "40% OFF", offerSub: "Playing Kits", promo: "Cricket, Basketball, Running Shoes & Pro Gym Kits", cta: "Shop Sports", to: "/product?id=134" },
    ],
    grad: "linear-gradient(120deg, #2e1065 0%, #c2410c 56%, #ff6b00 100%)",
  },
  books: {
    title: "Books & Stationery",
    variant: "bbd-arcade",
    tag: "READERS BBD FEST",
    slides: [
      { bg: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "UP TO 45% OFF", offerSub: "Bestsellers", promo: "Startup Strategy, Self-Growth & Collector's Books", cta: "Shop Books", to: "/product?id=137" },
    ],
    grad: "linear-gradient(120deg, #1e1b4b 0%, #5b21b6 58%, #f59e0b 100%)",
  },
  automotive: {
    title: "Automotive & Riding Gear",
    variant: "bbd-split",
    tag: "RIDE SAFE BBD",
    slides: [
      { bg: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "SAVE 44%", offerSub: "Riding Gear", promo: "ISI Helmets, Riding Jackets, Gloves & Polarized Goggles", cta: "Shop Riding Gear", to: "/product?id=140" },
    ],
    grad: "linear-gradient(120deg, #0f172a 0%, #4c1d95 56%, #ff6b00 100%)",
  },
  toys: {
    title: "Kids & Toys",
    variant: "bbd-arcade",
    tag: "KIDS CARNIVAL",
    slides: [
      { bg: "/assets/cat-toys.jpg", bgPos: "center center", offerBig: "UP TO 45% OFF", offerSub: "Safe & Fun", promo: "Soft Plush Toys & Alphabet Learning Kits", cta: "Shop Toys", to: "/product?id=126" },
    ],
    grad: "linear-gradient(120deg, #2e1065 0%, #0284c7 56%, #f59e0b 100%)",
  },
  furniture: {
    title: "Furniture & Decor",
    variant: "bbd-fresh",
    tag: "LIVING UPGRADE",
    slides: [
      { bg: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "SAVE 38%", offerSub: "3-Yr Warranty", promo: "Modern Accent Sofas with Solid Wood Legs", cta: "Shop Sofas", to: "/product?id=127" },
    ],
    grad: "linear-gradient(120deg, #27150a 0%, #92400e 58%, #ff6b00 100%)",
  },
  accessories: {
    title: "Watches & Accessories",
    variant: "bbd-editorial",
    tag: "LUXE PICKS",
    slides: [
      { bg: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&h=380&q=90", bgPos: "center center", offerBig: "UP TO 50% OFF", offerSub: "2-Yr Warranty", promo: "Fastrack Analog Watches & Polarized Sunglasses", cta: "Shop Watches", to: "/product?id=128" },
    ],
    grad: "linear-gradient(120deg, #1e1b4b 0%, #4c1d95 56%, #d97706 100%)",
  },
  offers: {
    title: "Best Offers & Deals",
    variant: "bbd-fest",
    tag: "BIG BILLION DAYS",
    slides: [
      { bg: "/assets/navbg/deals.jpg", bgPos: "center center", offerBig: "UP TO 70% OFF", offerSub: "Festival Sale", promo: "Flash Deals Live · Extra 10% Instant Bank Off", cta: "Shop iPhone Deal", to: "/product?id=110" },
    ],
    grad: "linear-gradient(120deg, #2e1065 0%, #6d28d9 52%, #ff6b00 100%)",
  },
};

const PRICE_PRESETS = [
  { label: "Under ₹1,000", min: 0, max: 1000 },
  { label: "₹1,000 – ₹5,000", min: 1000, max: 5000 },
  { label: "₹5,000 – ₹20,000", min: 5000, max: 20000 },
  { label: "Above ₹20,000", min: 20000, max: 70000 },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const catParam = (params.get("cat") || "all").toLowerCase();
  const maxPriceParam = Number(params.get("maxPrice"));

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [brandQuery, setBrandQuery] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(
    Number.isFinite(maxPriceParam) && maxPriceParam > 0 ? maxPriceParam : 70000,
  );

  useEffect(() => {
    if (Number.isFinite(maxPriceParam) && maxPriceParam > 0) {
      setMaxPrice(maxPriceParam);
    }
  }, [maxPriceParam]);
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [primeOnly, setPrimeOnly] = useState(false);
  const [freeShipOnly, setFreeShipOnly] = useState(false);
  const [codOnly, setCodOnly] = useState(false);
  const [sortBy, setSortBy] = useState("pop");
  const [viewMode, setViewMode] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [adIdx, setAdIdx] = useState(0);
  const [adPaused, setAdPaused] = useState(false);

  const meta = CAT_LABELS[catParam] || CAT_LABELS.all;
  const bgSlides = meta.slides || [];

  useEffect(() => {
    setAdIdx(0);
  }, [catParam]);

  useEffect(() => {
    if (adPaused || bgSlides.length <= 1) return;
    const t = window.setInterval(() => {
      setAdIdx((prev) => (prev + 1) % bgSlides.length);
    }, 3500);
    return () => window.clearInterval(t);
  }, [adPaused, bgSlides.length]);

  const activeSlide = bgSlides[adIdx % bgSlides.length] || {
    bg: "/assets/navbg/deals.jpg",
    bgPos: "center center",
    promo: meta.sub,
    cta: "Explore Deals",
    to: "/products",
  };
  const brandCounts = useMemo(() => {
    const map = {};
    ALL_PRODUCTS.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return map;
  }, []);

  const brands = useMemo(
    () =>
      Object.keys(brandCounts).filter((b) =>
        b.toLowerCase().includes(brandQuery.trim().toLowerCase()),
      ),
    [brandCounts, brandQuery],
  );

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => {
      if (catParam !== "all" && catParam !== "offers" && p.cat !== catParam) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (minDiscount > 0) {
        const disc = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
        if (disc < minDiscount) return false;
      }
      if (freeShipOnly && p.price < 499) return false;
      return true;
    });

    if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "high") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [catParam, selectedBrands, minPrice, maxPrice, minRating, minDiscount, freeShipOnly, sortBy]);

  const activeFilterCount =
    selectedBrands.length +
    (minPrice > 0 || maxPrice < 70000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (minDiscount > 0 ? 1 : 0) +
    (primeOnly ? 1 : 0) +
    (freeShipOnly ? 1 : 0) +
    (codOnly ? 1 : 0);

  function toggleBrand(b) {
    setSelectedBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  }

  function clearAll() {
    setSelectedBrands([]);
    setBrandQuery("");
    setMinPrice(0);
    setMaxPrice(70000);
    setMinRating(0);
    setMinDiscount(0);
    setPrimeOnly(false);
    setFreeShipOnly(false);
    setCodOnly(false);
    setParams({});
  }

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} /> <span>{meta.title}</span>
      </div>

      {/* Category Banner (Full-Box Fitted Animated Ad Banner) */}
      <div
        key={catParam}
        className={`plp-banner plp-banner-bg ${meta.variant || "bbd-fest"}`}
        style={{ background: meta.grad }}
        onMouseEnter={() => setAdPaused(true)}
        onMouseLeave={() => setAdPaused(false)}
      >
        <div className="plp-banner-bg-media" aria-hidden="true">
          <img
            key={activeSlide.bg}
            src={activeSlide.bg}
            alt=""
            className="plp-bg-slide-img"
            style={{ objectPosition: activeSlide.bgPos || "center center" }}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div className="plp-banner-scrim" aria-hidden="true" />
        <span className="plp-banner-shimmer" aria-hidden="true" />
        <div className="plp-banner-copy">
          {!meta.hideAd ? (
            <div className="plp-ad-badge-row">
              <span className="plp-ad-live-pill">
                <Sparkles size={12} /> {meta.tag}
              </span>
              <span className="plp-count">{filtered.length} Items</span>
            </div>
          ) : (
            <div className="plp-ad-badge-row">
              <span className="plp-count">{filtered.length} Products Found</span>
            </div>
          )}
          <h1>{meta.title}</h1>
          <p>{activeSlide.promo || meta.sub}</p>
          <div className="plp-ad-actions-row">
            {!meta.hideAd && activeSlide.to && (
              <Link to={activeSlide.to} className="plp-ad-banner-cta">
                {activeSlide.cta} <ArrowRight size={14} />
              </Link>
            )}
            {bgSlides.length > 1 && (
              <div className="plp-ad-controls">
                <button
                  type="button"
                  className="plp-ad-arrow"
                  aria-label="Previous slide"
                  onClick={() => setAdIdx((i) => (i - 1 + bgSlides.length) % bgSlides.length)}
                >
                  <ChevronLeft size={14} />
                </button>
                <div className="plp-ad-dots">
                  {bgSlides.map((sl, i) => (
                    <button
                      key={sl.bg + i}
                      type="button"
                      aria-label={`Show slide ${i + 1}`}
                      className={`plp-ad-dot ${i === adIdx ? "on" : ""}`}
                      onClick={() => setAdIdx(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="plp-ad-arrow"
                  aria-label="Next slide"
                  onClick={() => setAdIdx((i) => (i + 1) % bgSlides.length)}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
        {!meta.hideAd && activeSlide.offerBig && (
          <Link key={activeSlide.offerBig} to={activeSlide.to} className={`plp-bbd-stamp ${meta.variant || "bbd-fest"}`}>
            <span className="plp-bbd-stamp-top">{activeSlide.offerSub}</span>
            <strong className="plp-bbd-stamp-main">{activeSlide.offerBig}</strong>
          </Link>
        )}
        {!meta.hideAd && bgSlides.length > 1 && (
          <div key={`prog-${catParam}-${adIdx}`} className="plp-ad-progress" aria-hidden="true" />
        )}
      </div>

      {/* Quick Category Chips */}
      <div className="chip-strip">
        {Object.entries(CAT_LABELS).map(([id, info]) => (
          <button
            key={id}
            type="button"
            className={`chip-btn ${catParam === id ? "on" : ""}`}
            onClick={() => setParams(id === "all" ? {} : { cat: id })}
          >
            {info.title}
          </button>
        ))}
      </div>

      <div className="plp-layout">
        {/* Enhanced Attractive Filters Sidebar */}
        <aside className={`filters-side ax-filters-pro ${filtersOpen ? "open" : ""}`}>
          <div className="filters-head">
            <b>
              <SlidersHorizontal size={15} /> Filters
              {activeFilterCount > 0 && <span className="filter-cnt-pill">{activeFilterCount}</span>}
            </b>
            <div className="filters-head-actions">
              <button type="button" className="link-blue" onClick={clearAll}>Clear All</button>
              <button type="button" className="filters-close" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Active Filters Chips */}
          {activeFilterCount > 0 && (
            <div className="filter-active-chips">
              {selectedBrands.map((b) => (
                <button key={b} type="button" className="active-f-chip" onClick={() => toggleBrand(b)}>
                  {b} <X size={11} />
                </button>
              ))}
              {(minPrice > 0 || maxPrice < 70000) && (
                <button
                  type="button"
                  className="active-f-chip"
                  onClick={() => { setMinPrice(0); setMaxPrice(70000); }}
                >
                  {inr(minPrice)} – {inr(maxPrice)} <X size={11} />
                </button>
              )}
              {minRating > 0 && (
                <button type="button" className="active-f-chip" onClick={() => setMinRating(0)}>
                  {minRating}★+ <X size={11} />
                </button>
              )}
              {minDiscount > 0 && (
                <button type="button" className="active-f-chip" onClick={() => setMinDiscount(0)}>
                  {minDiscount}%+ Off <X size={11} />
                </button>
              )}
            </div>
          )}

          {/* Delivery & AXKART Prime */}
          <div className="filter-group">
            <h4>Delivery &amp; Benefits</h4>
            <label className="check-row prime-row">
              <input type="checkbox" checked={primeOnly} onChange={(e) => setPrimeOnly(e.target.checked)} />
              <span className="prime-filter-pill">✓ AXKART Prime</span>
            </label>
            <label className="check-row">
              <input type="checkbox" checked={freeShipOnly} onChange={(e) => setFreeShipOnly(e.target.checked)} />
              <span><Truck size={13} /> Free Delivery</span>
            </label>
            <label className="check-row">
              <input type="checkbox" checked={codOnly} onChange={(e) => setCodOnly(e.target.checked)} />
              <span><Banknote size={13} /> Pay on Delivery (COD)</span>
            </label>
          </div>

          {/* Price Range + Quick Presets */}
          <div className="filter-group">
            <h4>Price Range ({inr(minPrice)} – {inr(maxPrice)})</h4>
            <input
              type="range"
              min="500"
              max="70000"
              step="500"
              value={maxPrice}
              onChange={(e) => { setMinPrice(0); setMaxPrice(Number(e.target.value)); }}
            />
            <div className="range-labels">
              <span>₹500</span>
              <span>₹70,000</span>
            </div>
            <div className="price-presets">
              {PRICE_PRESETS.map((pr) => {
                const active = minPrice === pr.min && maxPrice === pr.max;
                return (
                  <button
                    key={pr.label}
                    type="button"
                    className={`price-preset-btn ${active ? "on" : ""}`}
                    onClick={() => { setMinPrice(pr.min); setMaxPrice(pr.max); }}
                  >
                    {pr.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand Search + Counts */}
          <div className="filter-group">
            <h4>Brand</h4>
            <div className="filter-brand-search">
              <Search size={13} />
              <input
                type="text"
                placeholder="Search brand..."
                value={brandQuery}
                onChange={(e) => setBrandQuery(e.target.value)}
              />
            </div>
            <div className="filter-brand-list">
              {brands.map((b) => (
                <label key={b} className="check-row space-between">
                  <span className="check-left">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => toggleBrand(b)}
                    />
                    <span>{b}</span>
                  </span>
                  <small className="brand-cnt">({brandCounts[b]})</small>
                </label>
              ))}
            </div>
          </div>

          {/* Discount Filter */}
          <div className="filter-group">
            <h4><Tag size={13} /> Discount</h4>
            {[40, 25, 10, 0].map((d) => (
              <label key={d} className="check-row">
                <input
                  type="radio"
                  name="discount"
                  checked={minDiscount === d}
                  onChange={() => setMinDiscount(d)}
                />
                <span>{d === 0 ? "All Discounts" : `${d}% Off or more`}</span>
              </label>
            ))}
          </div>

          {/* Customer Ratings */}
          <div className="filter-group">
            <h4>Customer Ratings</h4>
            {[4.5, 4.0, 0].map((r) => (
              <label key={r} className="check-row">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === r}
                  onChange={() => setMinRating(r)}
                />
                <span className="rating-row-stars">
                  {r === 0 ? (
                    "All Ratings"
                  ) : (
                    <>
                      <Star size={12} fill="#f59e0b" color="#f59e0b" /> {r}★ &amp; above
                    </>
                  )}
                </span>
              </label>
            ))}
          </div>

          <div className="filter-trust-badge">
            <ShieldCheck size={16} />
            <span>100% Authentic Brands &amp; Easy 7-Day Returns</span>
          </div>
        </aside>

        {/* Main Listing */}
        <div className="plp-main">
          <div className="plp-toolbar">
            <button type="button" className="mobile-filter-btn" onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal size={15} /> Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
            </button>
            <span>Showing 1 – {filtered.length} products</span>
            <div className="plp-toolbar-right">
              <label className="sort-box">
                <span>Sort By:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="pop">Popularity</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </label>
              <div className="view-toggle">
                <button type="button" className={viewMode === "grid" ? "on" : ""} onClick={() => setViewMode("grid")} aria-label="Grid view">
                  <LayoutGrid size={16} />
                </button>
                <button type="button" className={viewMode === "list" ? "on" : ""} onClick={() => setViewMode("list")} aria-label="List view">
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <b>No matching products found</b>
              <p>Try clearing some filters or browsing all categories.</p>
              <button type="button" className="btn-blue" onClick={clearAll}>Reset Filters</button>
            </div>
          ) : (
            <div className={`prod-grid ${viewMode === "list" ? "list-view" : "four"}`}>
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="pagination">
            <button type="button" className="page-btn" disabled>&lt;</button>
            <button type="button" className="page-btn on">1</button>
            <button type="button" className="page-btn">2</button>
            <button type="button" className="page-btn">3</button>
            <button type="button" className="page-btn">&gt;</button>
          </div>
        </div>
      </div>

      {/* Recently Viewed */}
      <div className="section-card">
        <div className="sec-head">
          <h2>Recently Viewed Products</h2>
          <Link to="/products" className="sec-link">View All →</Link>
        </div>
        <div className="prod-grid five">
          {ALL_PRODUCTS.slice(0, 5).map((p) => (
            <ProductCard key={p.id} p={p} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
