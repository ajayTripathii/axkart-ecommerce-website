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
  Bell,
  BellRing,
  Wrench,
  Activity,
  HeartPulse,
  ThumbsUp,
  ThumbsDown,
  Search,
} from "lucide-react";
import { ALL_PRODUCTS, getInTheBox, getProductReviews, getProductQA, getProductVariants, inr, isOutOfStock, getStockStatus, toggleNotify, isNotifying } from "../data.js";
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

// Keep the highlight strip useful for the product currently being viewed.
// The old implementation showed headphone claims on every PDP.
const PRODUCT_FEATURES = {
  headphones: [
    [BatteryCharging, "40H", "Battery Life"],
    [Volume2, "Deep Bass", "Powerful Sound"],
    [Bluetooth, "Bluetooth 5.0", "Stable Connectivity"],
    [Mic, "Built-in Mic", "Clear Calls"],
    [Headphones, "Over-Ear Comfort", "Soft Cushions"],
    [ShieldCheck, "Foldable Design", "Easy to Carry"],
  ],
  shoes: [[Wind, "Lightweight", "All-day comfort"], [Zap, "Cushioned Sole", "Impact support"], [Wind, "Breathable", "Fresh fit"], [ShieldCheck, "Secure Grip", "Everyday traction"]],
  "sports-runner": [[Zap, "Air Cushion", "Responsive comfort"], [Wind, "Flyknit Upper", "Breathable fit"], [ShieldCheck, "Training Ready", "Built for movement"], [Package, "Lightweight", "Easy to wear"]],
  powerbank: [[BatteryCharging, "10,000mAh", "Reliable backup"], [Zap, "20W Fast Charge", "Quick top-ups"], [Cable, "Dual USB", "Charge two devices"], [ShieldCheck, "Travel Ready", "Everyday protection"]],
  "powerbank-auto": [[BatteryCharging, "10,000mAh", "Reliable backup"], [Zap, "Dual USB", "Fast charging"], [ShieldCheck, "Touring Ready", "Road-trip essential"], [Package, "Compact Build", "Easy to carry"]],
  smartwatch: [[Smartphone, "1.8\" Display", "Clear viewing"], [Bluetooth, "Bluetooth Calling", "Stay connected"], [Activity, "100+ Sports", "Track every move"], [HeartPulse, "Health Tracking", "Daily insights"]],
  band: [[Activity, "Heart Rate", "Live monitoring"], [Droplets, "SpO2 Tracking", "Health insights"], [BatteryCharging, "14-Day Battery", "Less charging"], [ShieldCheck, "Sports Ready", "Built to move"]],
  earbuds: [[BatteryCharging, "42H Playtime", "All-day listening"], [Zap, "ASAP Charge", "Quick top-ups"], [Mic, "ENx Tech", "Clearer calls"], [Bluetooth, "Wireless Freedom", "Stable connection"]],
  speaker: [[ShieldCheck, "IP67 Waterproof", "Poolside ready"], [Volume2, "JBL Pro Sound", "Rich audio"], [Cable, "USB-C", "Easy charging"], [Package, "Portable Build", "Take it anywhere"]],
  charger: [[Zap, "25W Fast Charge", "Power up quickly"], [Cable, "USB Type-C", "Universal fit"], [ShieldCheck, "Safe Charging", "Built-in protection"], [Package, "Compact Design", "Travel friendly"]],
  laptop: [[Smartphone, "15.6\" FHD", "Sharp display"], [Zap, "Intel Core i5", "Smooth performance"], [Package, "8GB RAM", "Multitask with ease"], [ShieldCheck, "Windows 11", "Ready to work"]],
  iphone: [[Smartphone, "A16 Bionic", "Fast performance"], [Smartphone, "Dynamic Island", "Stay in the flow"], [Bluetooth, "5G Ready", "Faster connectivity"], [ShieldCheck, "Premium Build", "Made to last"]],
  samsung: [[Smartphone, "sAMOLED Display", "Bright and vivid"], [Package, "6GB RAM", "Smooth multitasking"], [Bluetooth, "5G Ready", "Fast connectivity"], [ShieldCheck, "All-day Battery", "Stay powered"]],
  oneplus: [[Zap, "100W SUPERVOOC", "Blazing-fast charging"], [Package, "8GB RAM", "Smooth multitasking"], [Bluetooth, "5G Ready", "Fast connectivity"], [Smartphone, "Immersive Display", "Enjoy every detail"]],
  redmi: [[Smartphone, "108MP Camera", "Detailed photos"], [Package, "6GB RAM", "Smooth multitasking"], [Bluetooth, "5G Ready", "Fast connectivity"], [Smartphone, "Immersive Display", "Vivid viewing"]],
  airfryer: [[Package, "5L Capacity", "Family-sized cooking"], [Wind, "Rapid Air", "Crispy with less oil"], [SlidersHorizontal, "Touch Panel", "Simple controls"], [ShieldCheck, "Easy to Clean", "Less daily effort"]],
  mixer: [[Zap, "750W Motor", "Powerful blending"], [Package, "3 Steel Jars", "Everyday versatility"], [ShieldCheck, "Overload Protection", "Safer operation"], [Wrench, "Durable Build", "Made for daily use"]],
  sunglasses: [[ShieldCheck, "UV400 Protection", "Blocks harmful rays"], [Package, "Lightweight Frame", "Comfortable wear"], [Sparkles, "Polarized Lens", "Reduced glare"], [ShieldCheck, "Everyday Style", "Made to go anywhere"]],
  backpack: [[ShieldCheck, "Water Resistant", "Protects your gear"], [Package, "15.6\" Laptop Sleeve", "Padded storage"], [Briefcase, "32L Capacity", "Room for essentials"], [Wind, "Travel Ready", "Comfort on the move"]],
  trimmer: [[BatteryCharging, "60 Min Cordless", "Groom anywhere"], [Wrench, "Self-Sharpening Blades", "Consistent trim"], [Droplets, "Easy to Clean", "Simple maintenance"], [Package, "Multi-Groom Kit", "One kit, many looks"]],
  "cat-beauty": [[Sparkles, "Daily Care", "Made for your routine"], [Droplets, "Skin Friendly", "Gentle everyday use"], [ShieldCheck, "Quality Ingredients", "Thoughtfully made"], [Package, "Value Combo", "More in one pack"]],
  "beauty-serum": [[Sparkles, "20% Vitamin C", "Brighter-looking skin"], [Droplets, "Hyaluronic Acid", "Hydration support"], [ShieldCheck, "Paraben Free", "Gentle formula"], [Package, "30ml Bottle", "Easy daily use"]],
  "beauty-cream": [[ShieldCheck, "SPF 30", "Daily sun care"], [Droplets, "Hydrating Formula", "Comfortable moisture"], [Sparkles, "Non-Greasy", "Lightweight finish"], [Package, "All Skin Types", "Easy everyday use"]],
  "beauty-lipstick": [[Sparkles, "12-Hour Stay", "Long-lasting colour"], [Droplets, "Shea Butter", "Comfortable wear"], [Package, "Silk Matte", "Smooth finish"], [ShieldCheck, "Everyday Shade", "Easy to style"]],
  watch: [[ShieldCheck, "Water Resistant", "Built for daily wear"], [Package, "Leather Strap", "Classic comfort"], [Sparkles, "Analog Dial", "Timeless style"], [Wrench, "2-Year Warranty", "Added peace of mind"]],
  books: [[BookOpen, "Hardcover Set", "Made to keep"], [Package, "3 Books", "More to explore"], [Sparkles, "Curated Collection", "Great for gifting"], [Bookmark, "Collector's Edition", "A special read"]],
  "cat-books": [[BookOpen, "Paperback Set", "Made to enjoy"], [Package, "3 Books", "More to explore"], [Sparkles, "Curated Collection", "Great for gifting"], [Bookmark, "Bestselling Reads", "Loved by readers"]],
  "books-hardcover": [[BookOpen, "Hardcover Set", "Made to keep"], [Package, "3 Books", "More to explore"], [Sparkles, "Business & Growth", "Ideas that move you"], [Gift, "Gift Ready", "A thoughtful present"]],
  "books-novel": [[BookOpen, "320 Pages", "A satisfying read"], [Sparkles, "Bestseller", "Loved by readers"], [Package, "Paperback", "Easy to carry"], [Bookmark, "Self-Growth", "Ideas for every day"]],
  "books-classic": [[BookOpen, "World Literature", "Timeless stories"], [Gift, "Boxed Edition", "Made for gifting"], [Bookmark, "Ribbon Bookmark", "Pick up anytime"], [Sparkles, "Collector's Edition", "Made to keep"]],
};

function getProductFeatures(product) {
  if (PRODUCT_FEATURES[product.visual]) return PRODUCT_FEATURES[product.visual];
  return (product.specs || "Quality Build | Everyday Use | Reliable Performance")
    .split("|")
    .slice(0, 4)
    .map((spec) => [Package, spec.trim(), "Product highlight"]);
}

export default function Product() {
  const [params] = useSearchParams();
  const idParam = Number(params.get("id")) || 101;
  const product = ALL_PRODUCTS.find((p) => p.id === idParam) || ALL_PRODUCTS[0];
  const { colors, sizes, sizeDeltas, sizeLabel, sizeChart, defaultSizeIdx } =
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
  const [showAllOffers, setShowAllOffers] = useState(false);
  const [clippedCoupons, setClippedCoupons] = useState([]);
  const [openOfferTc, setOpenOfferTc] = useState(null);

  const OFFERS = [
    {
      type: "Bank Offer",
      color: "#2563eb",
      text: "10% instant discount on HDFC & ICICI Credit Cards, up to ₹1,500 on orders above ₹4,999",
      tc: "Max discount ₹1,500. Valid on Credit Card EMI & Non-EMI transactions. Offer applicable once per card per month.",
    },
    {
      type: "Bank Offer",
      color: "#2563eb",
      text: "₹500 off on SBI Credit Card EMI transactions (3 months and above tenure)",
      tc: "Min. transaction ₹5,000. Offer not valid on SBI corporate cards. Discount auto-applied at payment step.",
    },
    {
      type: "Coupon",
      color: "#16a34a",
      coupon: "AXK100",
      clip: true,
      text: "Extra ₹100 off on orders above ₹1,499 — apply coupon AXK100 at checkout",
      tc: "One coupon per order. Cannot be clubbed with New User offer. Valid till 31 Dec 2026.",
    },
    {
      type: "Coupon",
      color: "#16a34a",
      coupon: "NEWUSER50",
      clip: true,
      text: "Flat ₹50 off for first-time AXKART buyers on any order value",
      tc: "Valid only on first order from a new account. Auto-applies at checkout if clipped.",
    },
    {
      type: "No Cost EMI",
      color: "#ea580c",
      text: `No Cost EMI starting from ${inr(Math.max(299, Math.round(product.price / 12)))}/month with debit & credit cards`,
      tc: "No Cost EMI available on 3, 6 and 9 month tenures on select banks. Interest borne entirely by seller.",
    },
    {
      type: "Exchange Offer",
      color: "#7c3aed",
      text: `Up to ${inr(2000)} off with old device exchange — verified at doorstep`,
      tc: "Exchange value depends on device model & condition. Final value confirmed after physical inspection at delivery.",
    },
    {
      type: "Partner Offer",
      color: "#0891b2",
      text: "Get 5% AXKART Coins back on this purchase — redeem like cash on next order",
      tc: "Coins credited within 48 hrs of delivery. 1 Coin = ₹1. Valid for 90 days from credit.",
    },
  ];
  const visibleOffers = showAllOffers ? OFFERS : OFFERS.slice(0, 4);

  const displayColorIdx = hoverColorIdx !== null ? hoverColorIdx : colorIdx;
  const activeColor = colors ? colors[displayColorIdx] || colors[0] : null;
  const selectedColor = colors ? colors[colorIdx] || colors[0] : null;
  const selectedSize = sizes ? sizes[sizeIdx] ?? sizes[0] : null;
  const sizeDelta = sizeDeltas ? sizeDeltas[sizeIdx] || 0 : 0;
  const activePrice = (activeColor ? activeColor.price : product.price) + sizeDelta;
  const activeMrp = (activeColor ? activeColor.mrp : product.mrp) + sizeDelta;
  const activeOff =
    activeMrp > activePrice
      ? `${Math.round(((activeMrp - activePrice) / activeMrp) * 100)}% OFF`
      : product.off;

  const cart = useCart();
  const navigate = useNavigate();
  const inCartQty = cart.getItemQty(product.id);
  const wished = cart.isWishlisted(product.id);
  const selectedSizeDelta = sizeDeltas ? sizeDeltas[sizeIdx] || 0 : 0;
  const outOfStock = isOutOfStock(product);
  const lowStock = getStockStatus(product) === "low";
  const [notifyOn, setNotifyOn] = useState(isNotifying(product.id));

  useEffect(() => {
    setNotifyOn(isNotifying(product.id));
  }, [product.id]);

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
              {getProductReviews(product).ratingCountText} Ratings &amp; {getProductReviews(product).reviewsCountText} Reviews
            </span>
            <span className="best-seller-tag">#1 Best Seller</span>
          </div>

          <div className="pdp-price-row">
            {outOfStock && <span className="pdp-oos-pill">Out of Stock</span>}
            {lowStock && !outOfStock && (
              <span className="pdp-low-pill">Only a few left!</span>
            )}
            <span className="pdp-now">{inr(activePrice)}</span>
            <s className="pdp-mrp">{inr(activeMrp)}</s>
            <span className="pdp-off-pill">{activeOff}</span>
          </div>
          <small className="pdp-tax">
            Inclusive of all taxes · You Save:{" "}
            {inr(Math.max(0, activeMrp - activePrice))}
          </small>

          {/* Offers — Flipkart exact style */}
          <div className="pdp-offers-box fk-offers">
            <div className="fk-offers-head">
              <b>Available offers</b>
            </div>
            {visibleOffers.map((o, idx) => (
              <div key={`${o.type}-${o.coupon || idx}`} className="fk-offer-row">
                <span className="fk-offer-icon" aria-hidden="true">
                  <Tag size={15} fill="#149556" color="#149556" />
                </span>
                <div className="fk-offer-body">
                  <span>
                    <b className="fk-offer-type">{o.type}</b> {o.text}
                  </span>
                  <button
                    type="button"
                    className="fk-offer-tc-link"
                    onClick={() =>
                      setOpenOfferTc(openOfferTc === idx ? null : idx)
                    }
                  >
                    T&amp;C
                  </button>
                  {o.clip && (
                    <button
                      type="button"
                      className={`fk-clip-btn ${clippedCoupons.includes(o.coupon) ? "on" : ""}`}
                      onClick={() => {
                        const isClipped = clippedCoupons.includes(o.coupon);
                        setClippedCoupons((coupons) =>
                          isClipped
                            ? coupons.filter((code) => code !== o.coupon)
                            : [...coupons, o.coupon],
                        );
                        cart.showToast(
                          isClipped
                            ? `Coupon ${o.coupon} removed`
                            : `Coupon ${o.coupon} saved for checkout ✓`,
                        );
                      }}
                    >
                      {clippedCoupons.includes(o.coupon) ? "Saved ✓" : "Save"}
                    </button>
                  )}
                  {openOfferTc === idx && (
                    <small className="fk-offer-tc">{o.tc}</small>
                  )}
                </div>
              </div>
            ))}
            {OFFERS.length > 4 && (
              <button
                type="button"
                className="fk-offers-toggle"
                onClick={() => setShowAllOffers((v) => !v)}
              >
                {showAllOffers ? "Show less" : `View ${OFFERS.length - 4} more offers`}
              </button>
            )}
          </div>

          {/* Colour and size options */}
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

          </div>

          {/* Actions */}
          <div className="pdp-cta-row">
            {outOfStock ? (
              <button
                type="button"
                className={`btn-notify lg ${notifyOn ? "on" : ""}`}
                onClick={() => {
                  const res = toggleNotify(product);
                  setNotifyOn(res.notifying);
                  cart.showToast(res.message);
                }}
              >
                {notifyOn ? <BellRing size={18} /> : <Bell size={18} />}
                {notifyOn ? "Notify Me ✓" : "Notify Me When Available"}
              </button>
            ) : inCartQty > 0 ? (
              <div className="p-cart-stepper lg">
                <button
                  type="button"
                  className="p-step-btn"
                  onClick={() => cart.setQty(product.id, inCartQty - 1)}
                  aria-label={inCartQty === 1 ? "Remove from cart" : "Decrease quantity"}
                >
                  {inCartQty === 1 ? <Trash2 size={16} /> : <Minus size={16} strokeWidth={2.6} />}
                </button>
                <span className="p-step-status" aria-live="polite">{inCartQty}</span>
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
                      price:
                        (selectedColor ? selectedColor.price : product.price) +
                      selectedSizeDelta,
                      mrp:
                        (selectedColor ? selectedColor.mrp : product.mrp) +
                      selectedSizeDelta,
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
                      price:
                        (selectedColor ? selectedColor.price : product.price) +
                      selectedSizeDelta,
                      mrp:
                        (selectedColor ? selectedColor.mrp : product.mrp) +
                      selectedSizeDelta,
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
            <span className="in-stock">
              {outOfStock ? "● Out of Stock · Notify Me" : lowStock ? "● Low Stock · Hurry!" : "● In Stock · Ready to Ship"}
            </span>
            <small>
              Ships from <b>AXKART</b> · Sold by <b>{product.seller}</b>
            </small>
            <span className="verified-pill">✓ Verified Seller · ★ 4.6</span>
          </div>
        </aside>
      </div>

      {/* Product-specific feature highlights */}
      <div className="pdp-features-strip">
        {getProductFeatures(product).map(([Icon, title, subtitle]) => (
          <div key={`${title}-${subtitle}`}>
            <Icon size={18} /> <b>{title}</b>
            <small>{subtitle}</small>
          </div>
        ))}
      </div>

      {/* Product Tabs */}
      <div className="section-card">
        <div className="pdp-tabs">
          {[
            ["details", "Product Details"],
            ["specs", "Specifications"],
            ["reviews", `Reviews (${getProductReviews(product).reviewsCountText})`],
            ["qa", `Q&A (${getProductQA(product).length})`],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pdp-tab ${tab === id ? "on" : ""}`}
              onClick={() => {
                setTab(id);
                if (id === "reviews") {
                  document.getElementById("pdp-reviews")?.scrollIntoView({ behavior: "smooth", block: "start" });
                } else if (id === "qa") {
                  document.getElementById("pdp-qa")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {(tab === "details" || tab === "reviews" || tab === "qa") && (
          <div className="pdp-tab-panel pdp-rich-details">
            <div className="pdp-bass-grid">
              {colors && colors.length > 1 && (
                <div className="pdp-bass-banner clean-showcase">
                  <ProductVisual
                    type={product.visual}
                    src={colors[1].img || ""}
                    alt={`${product.name} - ${colors[1].name}`}
                  />
                </div>
              )}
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
                        <div className="in-box-icon-tile" aria-hidden="true">
                          <BoxIcon size={24} strokeWidth={1.85} />
                        </div>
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
                  <ShieldCheck size={52} strokeWidth={1.5} className="blue" />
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

      </div>

      {/* Standalone Flipkart-style Ratings & Reviews */}
      <div id="pdp-reviews" className="section-card fk-section-card">
        <ReviewsTab product={product} colors={colors} showToast={cart.showToast} />
      </div>

      {/* Standalone Flipkart-style Questions and Answers */}
      <div id="pdp-qa" className="section-card fk-section-card">
        <QATab product={product} showToast={cart.showToast} />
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
          {ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 5).map((p) => (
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

function FeatureRing({ score, label }) {
  const pct = Math.min(100, Math.max(0, (Number(score) / 5) * 100));
  const r = 24;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="fk-ring-item">
      <div className="fk-ring-svg-wrap">
        <svg className="fk-ring-svg" viewBox="0 0 60 60" aria-hidden="true">
          <circle className="fk-ring-track" cx="30" cy="30" r={r} />
          <circle
            className="fk-ring-fill"
            cx="30"
            cy="30"
            r={r}
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="fk-ring-val">{score}</span>
      </div>
      <span>{label}</span>
    </div>
  );
}

function ReviewsTab({ product, colors, showToast }) {
  const revData = getProductReviews(product);
  const [starF, setStarF] = useState(0);
  const [sortM, setSortM] = useState("helpful");
  const [showN, setShowN] = useState(5);
  const [voted, setVoted] = useState({});
  const [rateOpen, setRateOpen] = useState(false);
  const [myRating, setMyRating] = useState(5);
  const [myTitle, setMyTitle] = useState("");
  const [myBody, setMyBody] = useState("");
  const [myReviews, setMyReviews] = useState([]);

  let list = [...myReviews, ...revData.items];
  if (starF) list = list.filter((r) => r.rating === starF);
  if (sortM === "helpful") list.sort((a, b) => b.helpful - a.helpful);
  else if (sortM === "recent")
    list.sort((a, b) => new Date(b.date) - new Date(a.date));
  else if (sortM === "high") list.sort((a, b) => b.rating - a.rating);
  else if (sortM === "low") list.sort((a, b) => a.rating - b.rating);
  const shown = list.slice(0, showN);

  const toggleVote = (key, dir) => {
    setVoted((v) => ({
      ...v,
      [key]: v[key] === dir ? null : dir,
    }));
  };

  return (
    <div className="fk-rev-wrap">
      <div className="fk-sec-head">
        <h2>Ratings &amp; Reviews</h2>
        <button
          type="button"
          className="fk-rate-btn"
          onClick={() => setRateOpen((v) => !v)}
        >
          Rate Product
        </button>
      </div>

      {rateOpen && (
        <form
          className="fk-rate-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!myTitle.trim() && !myBody.trim()) return;
            setMyReviews((prev) => [
              {
                author: { name: "You", city: "India" },
                rating: myRating,
                title: myTitle.trim() || "Great product",
                body: myBody.trim() || "Satisfied with the quality and delivery.",
                date: "Today",
                helpful: 0,
                unhelpful: 0,
                verified: true,
                hasImage: false,
              },
              ...prev,
            ]);
            setMyTitle("");
            setMyBody("");
            setRateOpen(false);
            showToast?.("Thank you for rating this product ✓");
          }}
        >
          <div className="fk-rate-stars">
            <span>Your Rating:</span>
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                className={`fk-rate-star-btn ${myRating >= s ? "on" : ""}`}
                onClick={() => setMyRating(s)}
                aria-label={`Rate ${s} stars`}
              >
                <Star size={18} fill={myRating >= s ? "#ff9f00" : "none"} />
              </button>
            ))}
          </div>
          <input
            type="text"
            value={myTitle}
            onChange={(e) => setMyTitle(e.target.value)}
            placeholder="Review title (e.g. Worth the money!)"
            maxLength={80}
          />
          <textarea
            rows={2}
            value={myBody}
            onChange={(e) => setMyBody(e.target.value)}
            placeholder="Share your experience with this product..."
            maxLength={300}
          />
          <div className="fk-rate-form-actions">
            <button type="submit" className="btn-orange sm">
              Submit Review
            </button>
            <button
              type="button"
              className="fk-cancel-btn"
              onClick={() => setRateOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="fk-rev-top">
        <div className="fk-rev-score-box">
          <div className="fk-rev-big">
            <span>{product.rating}</span>
            <Star size={22} fill="#212121" color="#212121" />
          </div>
          <small>
            {revData.ratingCountText} Ratings &amp;
            <br />
            {revData.reviewsCountText} Reviews
          </small>
        </div>

        <div className="fk-rev-bars">
          {revData.breakdown.map((b) => {
            const barColor =
              b.star >= 3 ? "#388e3c" : b.star === 2 ? "#ff9f00" : "#ff6161";
            return (
              <button
                key={b.star}
                type="button"
                className={`fk-bar-row ${starF === b.star ? "on" : ""}`}
                onClick={() => {
                  setStarF(starF === b.star ? 0 : b.star);
                  setShowN(5);
                }}
              >
                <span className="fk-bar-star">{b.star} ★</span>
                <div className="fk-bar-track">
                  <div
                    className="fk-bar-fill"
                    style={{ width: `${b.pct}%`, background: barColor }}
                  />
                </div>
                <span className="fk-bar-cnt">
                  {b.count.toLocaleString("en-IN")}
                </span>
              </button>
            );
          })}
          {starF > 0 && (
            <button
              type="button"
              className="fk-filter-clear"
              onClick={() => setStarF(0)}
            >
              Clear {starF}★ filter <X size={12} />
            </button>
          )}
        </div>

        <div className="fk-rev-rings">
          {revData.features.map((f) => (
            <FeatureRing key={f.label} score={f.score} label={f.label} />
          ))}
        </div>
      </div>

      <div className="fk-rev-toolbar">
        <b>All Reviews ({list.length})</b>
        <div className="fk-sort-group">
          <small>Sort:</small>
          {["helpful", "recent", "high", "low"].map((m) => (
            <button
              key={m}
              type="button"
              className={`fk-sort-pill ${sortM === m ? "on" : ""}`}
              onClick={() => setSortM(m)}
            >
              {m === "helpful"
                ? "Most Helpful"
                : m === "recent"
                  ? "Most Recent"
                  : m === "high"
                    ? "Positive First"
                    : "Negative First"}
            </button>
          ))}
        </div>
      </div>

      <div className="fk-rev-list">
        {shown.map((rev, idx) => {
          const voteKey = `${product.id}-${idx}`;
          const curVote = voted[voteKey];
          const upCount = rev.helpful + (curVote === "up" ? 1 : 0);
          const downCount = (rev.unhelpful || 0) + (curVote === "down" ? 1 : 0);
          return (
            <article key={idx} className="fk-rev-item">
              <div className="fk-rev-item-head">
                <span
                  className={`fk-rate-pill ${rev.rating >= 3 ? "good" : rev.rating === 2 ? "mid" : "bad"}`}
                >
                  {rev.rating} ★
                </span>
                <b>{rev.title}</b>
              </div>
              <p className="fk-rev-body">{rev.body}</p>
              {rev.hasImage && colors && colors.length > 2 && colors[2]?.img && (
                <div className="fk-rev-thumb">
                  <ProductVisual
                    type={product.visual}
                    src={colors[2].img}
                    alt={`${product.name} buyer photo`}
                  />
                </div>
              )}
              <div className="fk-rev-foot">
                <span className="fk-rev-author">
                  <b>{rev.author.name}</b>
                  <span className="fk-certified">
                    <CheckCircle2 size={13} fill="#878787" color="#ffffff" />
                    Certified Buyer, {rev.author.city}
                  </span>
                  <span>{rev.date}</span>
                </span>
                <span className="fk-rev-votes">
                  <button
                    type="button"
                    className={`fk-thumb-btn ${curVote === "up" ? "on" : ""}`}
                    onClick={() => toggleVote(voteKey, "up")}
                    aria-label="Helpful"
                  >
                    <ThumbsUp size={13} /> {upCount}
                  </button>
                  <button
                    type="button"
                    className={`fk-thumb-btn ${curVote === "down" ? "on" : ""}`}
                    onClick={() => toggleVote(voteKey, "down")}
                    aria-label="Not helpful"
                  >
                    <ThumbsDown size={13} /> {downCount}
                  </button>
                </span>
              </div>
            </article>
          );
        })}
        {shown.length === 0 && (
          <p className="fk-rev-empty">No reviews match this filter yet.</p>
        )}
        {list.length > showN && (
          <button
            type="button"
            className="fk-all-link"
            onClick={() => setShowN((n) => n + 5)}
          >
            All {revData.reviewsCountText} reviews
          </button>
        )}
      </div>
    </div>
  );
}

function QATab({ product, showToast }) {
  const qaList = getProductQA(product);
  const [qaShow, setQaShow] = useState(4);
  const [qaVotes, setQaVotes] = useState({});
  const [askOpen, setAskOpen] = useState(false);
  const [askText, setAskText] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [myQs, setMyQs] = useState([]);

  const allQa = [...myQs, ...qaList];
  const filteredQa = searchQ.trim()
    ? allQa.filter(
        (qa) =>
          qa.q.toLowerCase().includes(searchQ.toLowerCase()) ||
          qa.a.toLowerCase().includes(searchQ.toLowerCase()),
      )
    : allQa;
  const shownQa = filteredQa.slice(0, qaShow);

  const toggleQaVote = (id, dir) => {
    setQaVotes((v) => ({
      ...v,
      [id]: v[id] === dir ? null : dir,
    }));
  };

  return (
    <div className="fk-qa-wrap">
      <div className="fk-qa-head">
        <h2>Questions and Answers</h2>
        <div className="fk-qa-controls">
          <div className="fk-qa-search">
            <Search size={15} />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Have a question? Search for answers"
            />
          </div>
          <button
            type="button"
            className="fk-rate-btn"
            onClick={() => setAskOpen((v) => !v)}
          >
            Ask a Question
          </button>
        </div>
      </div>

      {askOpen && (
        <form
          className="fk-ask-box"
          onSubmit={(e) => {
            e.preventDefault();
            if (!askText.trim()) return;
            setMyQs((qs) => [
              {
                id: `mine-${Date.now()}`,
                votes: 0,
                downvotes: 0,
                q: askText.trim(),
                a: "Your question has been submitted. Sellers & certified buyers usually respond within 24–48 hrs.",
                by: "You · Pending Answer",
                date: "Today",
              },
              ...qs,
            ]);
            setAskText("");
            setAskOpen(false);
            showToast("Question submitted ✓ — answers coming in 24–48 hrs");
          }}
        >
          <input
            type="text"
            value={askText}
            onChange={(e) => setAskText(e.target.value)}
            placeholder={`Ask anything about ${product.name}…`}
            maxLength={140}
          />
          <button type="submit" className="btn-orange sm">
            Post Question
          </button>
        </form>
      )}

      <div className="fk-qa-list">
        {shownQa.map((qa) => {
          const cur = qaVotes[qa.id];
          const up = qa.votes + (cur === "up" ? 1 : 0);
          const down = (qa.downvotes ?? (qa.votes % 5)) + (cur === "down" ? 1 : 0);
          return (
            <div key={qa.id} className="fk-qa-item">
              <div className="fk-qa-question">
                <span>Q:</span>
                <b>{qa.q}</b>
              </div>
              <div className="fk-qa-answer">
                <span>A:</span>
                <p>{qa.a}</p>
              </div>
              <div className="fk-qa-foot">
                <span className="fk-qa-author">
                  <b>{qa.by.split("·")[0].trim()}</b>
                  <span className="fk-certified">
                    <CheckCircle2 size={13} fill="#878787" color="#ffffff" />
                    {qa.by.includes("·") ? qa.by.split("·")[1].trim() : "Certified Buyer"}
                  </span>
                </span>
                <span className="fk-rev-votes">
                  <button
                    type="button"
                    className={`fk-thumb-btn ${cur === "up" ? "on" : ""}`}
                    onClick={() => toggleQaVote(qa.id, "up")}
                    aria-label="Helpful answer"
                  >
                    <ThumbsUp size={13} /> {up}
                  </button>
                  <button
                    type="button"
                    className={`fk-thumb-btn ${cur === "down" ? "on" : ""}`}
                    onClick={() => toggleQaVote(qa.id, "down")}
                    aria-label="Unhelpful answer"
                  >
                    <ThumbsDown size={13} /> {down}
                  </button>
                </span>
              </div>
            </div>
          );
        })}
        {shownQa.length === 0 && (
          <p className="fk-rev-empty">No questions match &ldquo;{searchQ}&rdquo;.</p>
        )}
      </div>

      <div className="fk-qa-bottom">
        {filteredQa.length > qaShow && (
          <button
            type="button"
            className="fk-all-link"
            onClick={() => setQaShow((n) => n + 5)}
          >
            All {filteredQa.length} questions
          </button>
        )}
        <div className="fk-qa-post-cta">
          <span>Didn&apos;t get the right answer you were looking for?</span>
          <button
            type="button"
            className="fk-rate-btn sm"
            onClick={() => setAskOpen(true)}
          >
            Post your question
          </button>
        </div>
      </div>
    </div>
  );
}
