import React from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import AxkartLogo from "./AxkartLogo.jsx";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* Shopping Benefits Strip */}
      <section className="benefits-strip">
        <div className="container benefits-grid">
          <div className="benefit-item">
            <span className="benefit-ico orange"><Truck size={20} /></span>
            <div>
              <b>Fast &amp; Reliable Delivery</b>
              <small>At your doorstep</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-ico blue"><ShieldCheck size={20} /></span>
            <div>
              <b>Secure Payments</b>
              <small>100% Safe &amp; Encrypted</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-ico orange"><RotateCcw size={20} /></span>
            <div>
              <b>Easy Returns</b>
              <small>Hassle-free &amp; Quick</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-ico blue"><Headphones size={20} /></span>
            <div>
              <b>24×7 Support</b>
              <small>We&apos;re here to help</small>
            </div>
          </div>
        </div>
      </section>

      {/* Amazon.in-style Back to Top Bar */}
      <button type="button" className="amz-back-to-top" onClick={scrollToTop}>
        <ChevronUp size={16} /> Back to top
      </button>

      {/* Clean, Professional Deep Navy Footer */}
      <footer className="ax-footer-v2">
        <div className="container ax-f2-main">
          {/* Brand & Socials */}
          <div className="ax-f2-brand">
            <Link to="/" aria-label="AXKART Home">
              <AxkartLogo dark size="md" />
            </Link>
            <p>
              AXKART is your one-stop online shopping destination for mobiles,
              electronics, fashion, home &amp; kitchen, grocery, sports and more.
            </p>
            <div className="social-row">
              <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook" className="soc fb">f</a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="soc ig">ig</a>
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube" className="soc yt">▶</a>
              <a href="#x" onClick={(e) => e.preventDefault()} aria-label="X" className="soc x">𝕏</a>
              <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" className="soc in">in</a>
            </div>
          </div>

          {/* 4 Clean Balanced Navigation Columns */}
          <div className="ax-f2-cols">
            <div className="ax-f2-col">
              <h4>Shop</h4>
              <Link to="/categories">All Categories</Link>
              <Link to="/products?cat=offers">Deals &amp; Offers</Link>
              <Link to="/products">Bestsellers</Link>
              <Link to="/rewards">Rewards &amp; Gift Cards</Link>
            </div>

            <div className="ax-f2-col">
              <h4>Help &amp; Support</h4>
              <Link to="/contact">24×7 Help Center</Link>
              <Link to="/orders">Track Your Order</Link>
              <Link to="/orders/detail">Returns &amp; Refunds</Link>
              <Link to="/about">Sell on AXKART</Link>
            </div>

            <div className="ax-f2-col">
              <h4>Policies</h4>
              <Link to="/legal-documents">Terms &amp; Conditions</Link>
              <Link to="/legal-documents">Privacy Policy</Link>
              <Link to="/legal-documents">Shipping Policy</Link>
              <Link to="/legal-documents">Cancellation &amp; Refund</Link>
            </div>

            <div className="ax-f2-col">
              <h4>My Account</h4>
              <Link to="/account">My Profile</Link>
              <Link to="/orders">My Orders</Link>
              <Link to="/wishlist">My Wishlist</Link>
              <Link to="/addresses">Saved Addresses</Link>
            </div>
          </div>

          {/* Download App (Original Play Store & App Store Icons) + Payment Options */}
          <div className="ax-f2-app-col">
            <h4>Download AXKART App</h4>
            <div className="ax-f2-stores">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="store-badge-official"
                aria-label="Get it on Google Play"
              >
                <svg className="store-svg" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.61-1.34z" />
                  <path fill="#34A853" d="M17.22 8.573L13.793 12l3.427 3.427 3.87-2.208c.88-.502.88-1.936 0-2.438l-3.87-2.208z" />
                  <path fill="#FBBC05" d="M3.61 22.186L13.793 12l3.427 3.427-12.35 7.048c-.44.25-.97.23-1.26-.289z" />
                  <path fill="#EA4335" d="M17.22 8.573L4.87 1.525c-.44-.25-.97-.23-1.26.289L13.793 12l3.427-3.427z" />
                </svg>
                <span>
                  <small>GET IT ON</small>
                  <b>Google Play</b>
                </span>
              </a>

              <a
                href="https://www.apple.com/in/app-store/"
                target="_blank"
                rel="noopener noreferrer"
                className="store-badge-official"
                aria-label="Download on the App Store"
              >
                <svg className="store-svg" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
                </svg>
                <span>
                  <small>Download on the</small>
                  <b>App Store</b>
                </span>
              </a>
            </div>

            <h4 className="ax-f2-pay-title">Secure Payment Options</h4>
            <div className="ax-f2-pay-pills">
              <span className="pay-badge pay-upi" title="UPI">
                <svg viewBox="0 0 58 20" className="pay-ico-wide" aria-hidden="true">
                  <text x="2" y="15" fill="#4b5563" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="14">UPI</text>
                  <path fill="#f37021" d="M35 3l8 7-8 7V3z" />
                  <path fill="#097939" d="M43 3l8 7-8 7V3z" />
                </svg>
              </span>
              <span className="pay-badge pay-visa" title="VISA">
                <svg viewBox="0 0 48 16" className="pay-ico-wide" aria-hidden="true">
                  <text x="2" y="13" fill="#1a1f71" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="14">VISA</text>
                </svg>
              </span>
              <span className="pay-badge pay-mc" title="mastercard">
                <svg viewBox="0 0 32 20" className="pay-ico" aria-hidden="true">
                  <circle cx="11" cy="10" r="8" fill="#eb001b" />
                  <circle cx="21" cy="10" r="8" fill="#f79e1b" fillOpacity="0.9" />
                </svg>
                <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#1e293b" }}>mastercard</span>
              </span>
              <span className="pay-badge pay-rupay" title="RuPay">
                <svg viewBox="0 0 68 20" className="pay-ico-wide" style={{ width: "54px" }} aria-hidden="true">
                  <text x="2" y="15" fill="#1b3a6b" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="13">RuPay</text>
                  <path fill="#f37021" d="M49 3l7 7-7 7V3z" />
                  <path fill="#097939" d="M56 3l7 7-7 7V3z" />
                </svg>
              </span>
              <span className="pay-badge pay-nb" title="NetBanking">
                <svg viewBox="0 0 24 24" className="pay-ico" fill="none" stroke="#1d4ed8" strokeWidth="2" aria-hidden="true">
                  <path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 20h20M12 3L2 8h20L12 3z" />
                </svg>
                <b>NetBanking</b>
              </span>
              <span className="pay-badge pay-cod" title="Cash on Delivery">COD</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="ax-f2-bottom">
          <div className="container ax-f2-bottom-inner">
            <p className="ax-copy">
              © 2026 AXKART. All Rights Reserved. &nbsp;|&nbsp; A Brand by{" "}
              <a
                href="https://www.axsem.in"
                target="_blank"
                rel="noopener noreferrer"
                className="axsem-link"
                title="Visit AXSEM SOFTWARES PRIVATE LIMITED"
              >
                AXSEM SOFTWARES PRIVATE LIMITED <ExternalLink size={11} />
              </a>
            </p>
            <span className="made-in-india">🇮🇳 Proudly Made in India</span>
          </div>
        </div>
      </footer>
    </>
  );
}
