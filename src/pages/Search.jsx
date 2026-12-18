import React, { useMemo, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Search as SearchIcon,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ALL_PRODUCTS, inr } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";
import ProductVisual from "../components/ProductVisual.jsx";

const RELATED = [
  "Bluetooth Headphones",
  "Smartwatch",
  "Running Shoes",
  "Wireless Earbuds",
  "Power Bank",
  "5G Smartphones",
];

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get("q") || "Wireless Headphones";
  const catParam = (params.get("cat") || "all").toLowerCase();
  const navigate = useNavigate();

  const [maxPrice, setMaxPrice] = useState(70000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("rel");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = ALL_PRODUCTS.filter((p) => {
      if (catParam !== "all" && p.cat !== catParam) return false;
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      const hay = `${p.name} ${p.brand} ${p.cat} ${p.specs}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    // no fuzzy fallback — show exactly what was searched for
    if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "high")
      list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating")
      list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [q, catParam, maxPrice, minRating, sortBy]);

  const bannerVisual = results[0]?.visual || "headphones";

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />{" "}
        <span>Search Results</span>
      </div>

      {/* Search Header Banner */}
      <div
        className="plp-banner plp-banner-bg"
        style={{
          backgroundImage:
            "radial-gradient(circle at 86% 24%, rgba(255, 255, 255, 0.16), transparent 44%), linear-gradient(120deg, #172554 0%, #2874f0 56%, #3b82f6 100%)",
        }}
      >
        <div>
          <h1>
            Search Results for <span>&ldquo;{q}&rdquo;</span>
          </h1>
          <p>Premium Sound, Smart Tech &amp; Top Deals across AXKART</p>
          <span className="plp-count">{results.length} Products Found</span>
        </div>
        <div className="plp-banner-art">
          <ProductVisual type={bannerVisual} alt={q} />
        </div>
      </div>

      {/* Related Searches */}
      <div className="related-bar">
        <b>Related Searches:</b>
        {RELATED.map((item) => (
          <button
            key={item}
            type="button"
            className="related-chip"
            onClick={() => navigate(`/search?q=${encodeURIComponent(item)}`)}
          >
            <SearchIcon size={12} /> {item}
          </button>
        ))}
      </div>

      <div className="plp-layout">
        <aside className={`filters-side ${filtersOpen ? "open" : ""}`}>
          <div className="filters-head">
            <b>
              <SlidersHorizontal size={15} /> Filters
            </b>
            <div className="filters-head-actions">
              <button
                type="button"
                className="link-blue"
                onClick={() => {
                  setMaxPrice(70000);
                  setMinRating(0);
                }}
              >
                Clear All
              </button>
              <button
                type="button"
                className="filters-close"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="filter-group">
            <h4>Price Range (Up to {inr(maxPrice)})</h4>
            <input
              type="range"
              min="500"
              max="70000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div className="range-labels">
              <span>₹500</span>
              <span>₹70,000</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Customer Rating</h4>
            {[4.5, 4.0, 0].map((r) => (
              <label key={r} className="filter-radio">
                <input
                  type="radio"
                  name="searchRating"
                  checked={minRating === r}
                  onChange={() => setMinRating(r)}
                />
                <span>{r === 0 ? "All Ratings" : `${r}★ & above`}</span>
              </label>
            ))}
          </div>
        </aside>

        <div className="plp-main">
          <div className="plp-toolbar">
            <button
              type="button"
              className="mobile-filter-btn"
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <span>
              <b>{results.length} Products Found</b> · Showing 1 –{" "}
              {results.length}
            </span>
            <div className="plp-toolbar-right">
              <label className="sort-box">
                <span>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="rel">Relevance</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </label>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              <b>No products found for &ldquo;{q}&rdquo;</b>
              <p>
                Try a different keyword — e.g. headphones, shoes, smartphone.
              </p>
              <Link to="/categories" className="btn-orange">
                Browse Categories
              </Link>
            </div>
          ) : (
            <div className="prod-grid four">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
