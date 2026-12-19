import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ChevronRight,
  ChevronDown,
  Star,
  ShoppingCart,
  Zap,
  ShieldCheck,
  RotateCcw,
  Banknote,
  MapPin,
  Tag,
  CheckCircle2,
  BatteryCharging,
  Volume2,
  Bluetooth,
  Mic,
  Headphones,
  X,
  Heart,
  Bookmark,
  Check,
  Minus,
  Plus,
  Trash2,
  Cable,
  FileText,
  Package,
  Sparkles,
  BookOpen,
  Smartphone,
  Shirt,
  Utensils,
  Layers,
  Briefcase,
  SlidersHorizontal,
  Droplets,
  Coffee,
  Wind,
  Watch,
  Puzzle,
  Gift,
  Wrench,
} from "lucide-react";
import { ALL_PRODUCTS, getInTheBox, getProductVariants, inr } from "../data.js";
import { useCart } from "../cart.jsx";
import ProductVisual from "../components/ProductVisual.jsx";
import ProductCard from "../components/ProductCard.jsx";

const IN_BOX_ICON_MAP = {
  cable: Cable,
  manual: FileText,
  shield: ShieldCheck,
  charger: Zap,
  package: Package,
  tag: Tag,
  sparkles: Sparkles,
  book: BookOpen,
  smartphone: Smartphone,
  shirt: Shirt,
  utensils: Utensils,
  layers: Layers,
  case: Briefcase,
  sliders: SlidersHorizontal,
  droplets: Droplets,
  coffee: Coffee,
  wind: Wind,
  watch: Watch,
  bookmark: Bookmark,
  puzzle: Puzzle,
  gift: Gift,
  wrench: Wrench,
};

export default function Product() {
  const [params] = useSearchParams();
  const idParam = Number(params.get("id")) || 101;
  const product = ALL_PRODUCTS.find((p) => p.id === idParam) || ALL_PRODUCTS[0];
  const { colors, sizes, sizeLabel, sizeChart, defaultSizeIdx } =
    getProductVariants(product);

  const [colorIdx, setColorIdx] = useState(0);
  const [hoverColorIdx, setHoverColorIdx] = useState(null);
  const [sizeIdx, setSizeIdx] = useState(defaultSizeIdx);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState("226010");
  const [pinStatus, setPinStatus] = useState(
    "Delivery by Tue, 9 Dec · Free Delivery",
  );
  const [tab, setTab] = useState("details");

  const displayColorIdx = hoverColorIdx !== null ? hoverColorIdx : colorIdx;
  const activeColor = colors ? colors[displayColorIdx] || colors[0] : null;
  const selectedColor = colors ? colors[colorIdx] || colors[0] : null;
  const selectedSize = sizes ? sizes[sizeIdx] ?? sizes[0] : null;
  const activePrice = activeColor ? activeColor.price : product.price;
  const activeMrp = activeColor ? activeColor.mrp : product.mrp;
  const activeOff =
    activeMrp > activePrice
      ? `${Math.round(((activeMrp - activePrice) / activeMrp) * 100)}% OFF`
      : product.off;

  const cart = useCart();
  const navigate = useNavigate();
  const inCartQty = cart.getItemQty(product.id);
  const wished = cart.isWishlisted(product.id);

  useEffect(() => {
    cart.addRecentlyViewed(product);
    setColorIdx(0);
    setHoverColorIdx(null);
    setSizeIdx(defaultSizeIdx);
    setShowSizeChart(false);
  }, [product.id]);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to={`/products?cat=${product.cat}`}>{product.cat}</Link>{" "}
        <ChevronRight size={14} />
        <span>{product.name}</span>
      </div>

      {/* Top 3-Column PDP Grid */}
      <div className="pdp-layout">
        {/* Gallery */}
        <div className="pdp-gallery-card">
          <span className="p-badge">{activeOff}</span>
          <div className="pdp-main-img">
            <ProductVisual
              type={product.visual}
              src={activeColor?.img || ""}
              filter={activeColor?.img ? "" : activeColor?.filter || ""}
              tint={activeColor?.img ? "" : activeColor?.tint || ""}
              alt={
                activeColor
                  ? `${product.name} - ${activeColor.name}`
                  : product.name
              }
            />
          </div>
          {colors && (
            <div
              className="pdp-thumbs"
              onMouseLeave={() => setHoverColorIdx(null)}
            >
              {colors.slice(0, 4).map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  className={`pdp-thumb ${displayColorIdx === idx ? "on" : ""}`}
                  onMouseEnter={() => setHoverColorIdx(idx)}
                  onClick={() => setColorIdx(idx)}
                  aria-label={c.name}
                >
                  <ProductVisual
                    type={product.visual}
                    src={c.img || ""}
                    filter={c.img ? "" : c.filter}
                    tint={c.img ? "" : c.tint}
                    alt={c.name}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center Details */}
        <div className="pdp-center-card">
          <small className="pdp-brand">
            {product.brand} · Visit the {product.brand} Store
          </small>
          <h1>{product.name}</h1>

          <div className="pdp-rating-row">
            <span className="rating-pill">
              {product.rating} <Star size={12} fill="currentColor" />
            </span>
            <span className="pdp-rev-txt">
              12,480 Ratings &amp; 3,126 Reviews
            </span>
            <span className="best-seller-tag">#1 Best Seller</span>
          </div>

          <div className="pdp-price-row">
            <span className="pdp-now">{inr(activePrice)}</span>
            <s className="pdp-mrp">{inr(activeMrp)}</s>
            <span className="pdp-off-pill">{activeOff}</span>
          </div>
          <small className="pdp-tax">
            Inclusive of all taxes · You Save:{" "}
            {inr(Math.max(0, activeMrp - activePrice))}
          </small>

          {/* Offers */}
          <div className="pdp-offers-box">
            <b>Available Offers</b>
            <div>
              <Tag size={14} />{" "}
              <span>
                <b>Bank Offer:</b> 10% instant discount on HDFC &amp; ICICI
                cards
              </span>
            </div>
            <div>
              <Tag size={14} />{" "}
              <span>
                <b>Coupon:</b> Get extra ₹100 off on orders above ₹1,499
              </span>
            </div>
            <div>
              <Tag size={14} />{" "}
              <span>
                <b>EMI:</b> No Cost EMI starting from ₹283/month
              </span>
            </div>
          </div>

          {/* Colour, Size & Qty */}
          <div className="pdp-variant-section">
            {colors && activeColor && (
              <div className="pdp-variant-block">
                <div className="pdp-variant-label">
                  Colour: <b>{activeColor.name}</b>
                </div>
                <div
                  className="pdp-color-grid"
                  onMouseLeave={() => setHoverColorIdx(null)}
                >
                  {colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`pdp-color-card ${displayColorIdx === idx ? "on" : ""}`}
                      onMouseEnter={() => setHoverColorIdx(idx)}
                      onClick={() => setColorIdx(idx)}
                      aria-label={`Select colour ${c.name}`}
                      aria-pressed={colorIdx === idx}
                    >
                      <div className="pdp-color-thumb">
                        <ProductVisual
                          type={product.visual}
                          src={c.img || ""}
                          filter={c.img ? "" : c.filter}
                          tint={c.img ? "" : c.tint}
                          alt={c.name}
                        />
                      </div>
                      <div className="pdp-color-meta">
                        <span className="pdp-color-price">{inr(c.price)}</span>
                        {c.mrp > c.price && (
                          <s className="pdp-color-mrp">{inr(c.mrp)}</s>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sizes && (
              <div className="pdp-variant-block">
                <div className="pdp-variant-label">
                  {sizeLabel}: <b>{selectedSize}</b>
                </div>
                <div className="size-picker-row">
                  {sizes.map((sz, idx) => (
                    <button
                      key={sz}
                      type="button"
                      className={`size-pill ${sizeIdx === idx ? "on" : ""}`}
                      onClick={() => setSizeIdx(idx)}
                      aria-pressed={sizeIdx === idx}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
                {sizeChart && (
                  <button
                    type="button"
                    className="size-chart-link"
                    onClick={() => setShowSizeChart(true)}
                  >
                    Size Chart <ChevronDown size={14} />
                  </button>
                )}
              </div>
            )}

            <div className="pdp-qty-row">
              <small>Quantity:</small>
              <div className="qty-box">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pdp-cta-row">
            {inCartQty > 0 ? (
              <div className="p-cart-stepper lg">
                <button
                  type="button"
                  className="p-step-btn"
                  onClick={() => cart.setQty(product.id, inCartQty - 1)}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} strokeWidth={2.6} />
                </button>
                <Link to="/cart" className="p-step-status" title="View in Cart">
                  <b>{inCartQty}</b>
                </Link>
                <button
                  type="button"
                  className="p-step-btn"
                  onClick={() => cart.setQty(product.id, inCartQty + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} strokeWidth={2.6} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-blue lg"
                onClick={() => {
                  cart.add(
                    {
                      ...product,
                      price: selectedColor ? selectedColor.price : product.price,
                      mrp: selectedColor ? selectedColor.mrp : product.mrp,
                      selectedColor: selectedColor?.name || null,
                      selectedSize,
                      colorImg: selectedColor?.img || "",
                      colorFilter: selectedColor?.img
                        ? ""
                        : selectedColor?.filter || "",
                      colorTint: selectedColor?.img
                        ? ""
                        : selectedColor?.tint || "",
                    },
                    qty,
                  );
                }}
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
            )}
            <button
              type="button"
              className="btn-orange lg"
              onClick={() => {
                if (inCartQty === 0) {
                  cart.add(
                    {
                      ...product,
                      price: selectedColor ? selectedColor.price : product.price,
                      mrp: selectedColor ? selectedColor.mrp : product.mrp,
                      selectedColor: selectedColor?.name || null,
                      selectedSize,
                      colorImg: selectedColor?.img || "",
                      colorFilter: selectedColor?.img
                        ? ""
                        : selectedColor?.filter || "",
                      colorTint: selectedColor?.img
                        ? ""
                        : selectedColor?.tint || "",
                    },
                    qty,
                  );
                }
                navigate("/checkout");
              }}
            >
              <Zap size={18} /> Buy Now
            </button>
          </div>

          <div className="pdp-secondary-actions">
            <button
              type="button"
              className={`pdp-sec-btn ${wished ? "on" : ""}`}
              onClick={() => cart.toggleWishlist(product)}
            >
              <Heart size={15} fill={wished ? "currentColor" : "none"} />
              {wished ? "Saved in Favourites" : "Add to Favourites"}
            </button>
            <button
              type="button"
              className="pdp-sec-btn"
              onClick={() => {
                cart.saveForLater(product);
                navigate("/cart");
              }}
            >
              <Bookmark size={15} /> Save for Later
            </button>
          </div>
        </div>

        {/* Right Delivery & Service */}
        <aside className="pdp-delivery-card">
          <h4>Delivery &amp; Service</h4>
          <form
            className="pin-form"
            onSubmit={(e) => {
              e.preventDefault();
              setPinStatus(
                `Delivery available to ${pin || "226010"} · Free Delivery`,
              );
            }}
          >
            <MapPin size={16} />
            <input
              type="text"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN Code"
            />
            <button type="submit" className="btn-blue sm">
              Check
            </button>
          </form>

          <div className="deliv-list">
            <div>
              <CheckCircle2 size={16} className="green" />{" "}
              <span>
                <b>{pinStatus}</b>
              </span>
            </div>
            <div>
              <ShieldCheck size={16} className="blue" />{" "}
              <span>
                <b>1 Year Manufacturer Warranty</b>
                <small>Covered by {product.brand}</small>
              </span>
            </div>
            <div>
              <RotateCcw size={16} className="blue" />{" "}
              <span>
                <b>7 Days Replacement</b>
                <small>On eligible products</small>
              </span>
            </div>
            <div>
              <Banknote size={16} className="blue" />{" "}
              <span>
                <b>Cash on Delivery</b>
                <small>Available at your PIN</small>
              </span>
            </div>
          </div>

          <div className="seller-box">
            <span className="in-stock">● In Stock · Ready to Ship</span>
            <small>
              Ships from <b>AXKART</b> · Sold by <b>{product.seller}</b>
            </small>
            <span className="verified-pill">✓ Verified Seller · ★ 4.6</span>
          </div>
        </aside>
      </div>

      {/* 6 Feature Highlights Strip */}
      <div className="pdp-features-strip">
        <div>
          <BatteryCharging size={18} /> <b>40H</b>
          <small>Battery Life</small>
        </div>
        <div>
          <Volume2 size={18} /> <b>Deep Bass</b>
          <small>Powerful Sound</small>
        </div>
        <div>
          <Bluetooth size={18} /> <b>Bluetooth 5.0</b>
          <small>Stable Connectivity</small>
        </div>
        <div>
          <Mic size={18} /> <b>Built-in Mic</b>
          <small>Clear Calls</small>
        </div>
        <div>
          <Headphones size={18} /> <b>Over-Ear Comfort</b>
          <small>Soft Cushions</small>
        </div>
        <div>
          <ShieldCheck size={18} /> <b>Foldable Design</b>
          <small>Easy to Carry</small>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="section-card">
        <div className="pdp-tabs">
          {[
            ["details", "Product Details"],
            ["specs", "Specifications"],
            ["reviews", "Reviews (3,126)"],
            ["qa", "Q&A (82)"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pdp-tab ${tab === id ? "on" : ""}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "details" && (
          <div className="pdp-tab-panel pdp-rich-details">
            <div className="pdp-bass-grid">
              <div className="pdp-bass-banner clean-showcase">
                <ProductVisual type={product.visual} alt={product.name} />
              </div>
              <div>
                <h3>About {product.name}</h3>
                <p>
                  Discover top-tier quality and everyday reliability with{" "}
                  {product.name} by {product.brand}. Built with{" "}
                  {product.specs || "premium materials and modern performance"},
                  backed by AXKART&apos;s trusted seller network and hassle-free
                  7-day replacement.
                </p>
                <ul className="check-ul">
                  <li>
                    <CheckCircle2 size={15} /> 100% Genuine {product.brand}{" "}
                    Product
                  </li>
                  <li>
                    <CheckCircle2 size={15} />{" "}
                    {product.specs || "Top Rated Quality & Durability"}
                  </li>
                  <li>
                    <CheckCircle2 size={15} /> Eligible for Free &amp; Fast
                    Prime Delivery
                  </li>
                  <li>
                    <CheckCircle2 size={15} /> 1 Year Brand Warranty Included
                  </li>
                  <li>
                    <CheckCircle2 size={15} /> 7 Days Easy Replacement &amp; COD
                    Available
                  </li>
                </ul>
              </div>
            </div>

            <div className="pdp-feat-cards">
              <div className="pdp-feat-card clean-feat">
                <ShieldCheck size={28} className="blue" />
                <b>Genuine {product.brand}</b>
                <small>100% Original Seal</small>
              </div>
              <div className="pdp-feat-card clean-feat">
                <Zap size={28} className="orange" />
                <b>Fast Dispatch</b>
                <small>Ships within 24 hrs</small>
              </div>
              <div className="pdp-feat-card clean-feat">
                <RotateCcw size={28} className="green" />
                <b>7-Day Returns</b>
                <small>Hassle-free pickup</small>
              </div>
              <div className="pdp-feat-card clean-feat">
                <Banknote size={28} className="blue" />
                <b>Pay on Delivery</b>
                <small>UPI, Cards &amp; Cash</small>
              </div>
            </div>

            <div className="pdp-specs-box-grid">
              <div className="pdp-sub-card">
                <h4>Key Specifications</h4>
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <td>Brand</td>
                      <td>{product.brand}</td>
                    </tr>
                    <tr>
                      <td>Model</td>
                      <td>{product.name}</td>
                    </tr>
                    <tr>
                      <td>Category</td>
                      <td style={{ textTransform: "capitalize" }}>
                        {product.cat}
                      </td>
                    </tr>
                    <tr>
                      <td>Highlights</td>
                      <td>{product.specs}</td>
                    </tr>
                    <tr>
                      <td>Seller</td>
                      <td>{product.seller}</td>
                    </tr>
                    <tr>
                      <td>Warranty</td>
                      <td>1 Year Manufacturer Warranty</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pdp-sub-card">
                <h4>In the Box</h4>
                <div className="in-box-grid">
                  {getInTheBox(product).map((boxItem, idx) => {
                    const BoxIcon = IN_BOX_ICON_MAP[boxItem.icon] || Package;
                    return (
                      <div key={idx} className="in-box-item">
                        {boxItem.isMain ? (
                          <ProductVisual type={product.visual} alt={boxItem.label} />
                        ) : (
                          <div className="in-box-icon-tile" aria-hidden="true">
                            <BoxIcon size={24} strokeWidth={1.85} />
                          </div>
                        )}
                        <small>{boxItem.label}</small>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pdp-sub-card pdp-why-card">
                <div>
                  <h4>Why Choose {product.brand}?</h4>
                  <ul className="check-ul">
                    <li>
                      <CheckCircle2 size={14} /> Verified Top-Rated Quality (
                      {product.rating}★)
                    </li>
                    <li>
                      <CheckCircle2 size={14} /> Best-in-Class Value for Money
                    </li>
                    <li>
                      <CheckCircle2 size={14} /> Fulfilled by AXKART Logistics
                    </li>
                    <li>
                      <CheckCircle2 size={14} /> Trusted Brand – {product.brand}
                    </li>
                  </ul>
                </div>
                <div className="pdp-why-visual">
                  <ProductVisual type={product.visual} alt={product.name} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "specs" && (
          <div className="pdp-tab-panel">
            <h3>Key Specifications</h3>
            <table className="specs-table">
              <tbody>
                <tr>
                  <td>Brand</td>
                  <td>{product.brand}</td>
                </tr>
                <tr>
                  <td>Model</td>
                  <td>{product.name}</td>
                </tr>
                <tr>
                  <td>Category</td>
                  <td>{product.cat}</td>
                </tr>
                <tr>
                  <td>Key Highlights</td>
                  <td>{product.specs}</td>
                </tr>
                <tr>
                  <td>Seller</td>
                  <td>{product.seller}</td>
                </tr>
                <tr>
                  <td>Warranty</td>
                  <td>1 Year Brand Warranty</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "reviews" && (
          <div className="pdp-tab-panel">
            <div className="rev-summary">
              <div className="rev-score">
                <b>
                  {product.rating}
                  <span>/5</span>
                </b>
                <small>12,480 Ratings · 3,126 Reviews</small>
              </div>
              <div className="rev-card rev-card-with-img">
                <div>
                  <b>
                    Rahul S.{" "}
                    <span className="verified-txt">✓ Verified Purchase</span>
                  </b>
                  <p>
                    Great quality and fast delivery! Exactly as described on
                    AXKART. Totally value for money.
                  </p>
                  <small>12 Nov 2026</small>
                </div>
                <div className="rev-photo-clean">
                  <ProductVisual type={product.visual} alt={product.name} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "qa" && (
          <div className="pdp-tab-panel">
            <div className="qa-item">
              <b>Q. Does this product come with brand warranty?</b>
              <p>
                A. Yes, it includes a 1-year official manufacturer warranty.
              </p>
            </div>
            <div className="qa-item">
              <b>Q. Is Cash on Delivery available?</b>
              <p>
                A. Yes, Cash on Delivery and all UPI/Card options are available.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Similar Products */}
      <div className="section-card">
        <div className="sec-head">
          <h2>Similar Products</h2>
          <Link to="/products" className="sec-link">
            View All →
          </Link>
        </div>
        <div className="prod-grid five">
          {ALL_PRODUCTS.slice(1, 6).map((p) => (
            <ProductCard key={p.id} p={p} compact />
          ))}
        </div>
      </div>

      {showSizeChart && sizeChart && (
        <div
          className="size-chart-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={sizeChart.title}
          onClick={() => setShowSizeChart(false)}
        >
          <div
            className="size-chart-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="size-chart-head">
              <b>{sizeChart.title}</b>
              <button
                type="button"
                onClick={() => setShowSizeChart(false)}
                aria-label="Close size chart"
              >
                <X size={20} />
              </button>
            </div>
            <table className="size-chart-table">
              <thead>
                <tr>
                  {sizeChart.cols.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeChart.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {sizeChart.note && (
              <p className="size-chart-note">{sizeChart.note}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
