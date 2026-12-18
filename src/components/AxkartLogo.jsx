import React from "react";

/**
 * Exact AXKART brand logo from the reference (img15):
 * - Orange 3D shopping bag with navy side & white "AX" + smile swoosh
 * - Bold "AX" (orange) + "KART" (navy or white on dark footer)
 * - Speeding orange cart icon with motion streaks
 * - Tagline: "Shop Smart. Live Better."
 */
export default function AxkartLogo({
  dark = false,
  size = "md",
  showTagline = true,
  animated = false,
  className = "",
}) {
  const kartColor = dark ? "#ffffff" : "#4c1d95";
  const tagColor = dark ? "#e9d5ff" : "#5b21b6";

  return (
    <span className={`ax-logo ax-logo-${size} ${animated ? "ax-logo-anim" : ""} ${className}`}>
      {/* 3D Shopping Bag Icon */}
      <svg
        className="ax-logo-bag"
        viewBox="0 0 64 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Bag Handle */}
        <path
          d="M22 22V15C22 9.477 26.477 5 32 5C37.523 5 42 9.477 42 15V22"
          stroke="#ff6b00"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* 3D Deep Navy Side Flap */}
        <path d="M12 20L6 56C5.6 58.6 7.5 61 10.1 61H18V20H12Z" fill="#4c1d95" />
        {/* Main Orange Bag */}
        <path
          d="M15 20H50C52.5 20 54.6 21.8 55 24.3L58.4 54.6C58.8 57.9 56.2 61 52.8 61H13.8C10.5 61 8 58 8.4 54.7L12 23.8C12.2 21.6 13.4 20 15 20Z"
          fill="url(#axBagGrad)"
        />
        {/* Handle Rings */}
        <circle cx="22" cy="24.5" r="2.6" fill="#fff" />
        <circle cx="42" cy="24.5" r="2.6" fill="#fff" />
        {/* White AX */}
        <text
          x="33.5"
          y="46"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Outfit, sans-serif"
          fontWeight="900"
          fontSize="20"
          letterSpacing="-0.5"
        >
          AX
        </text>
        {/* Smile Swoosh */}
        <path
          d="M18 53.5C26 48.5 40 48.5 49 52"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="axBagGrad" x1="12" y1="20" x2="56" y2="61" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff8a00" />
            <stop offset="1" stopColor="#f95700" />
          </linearGradient>
        </defs>
      </svg>

      {/* Wordmark + Speeding Cart + Tagline */}
      <span className="ax-logo-right">
        <span className="ax-logo-row">
          <span className="ax-logo-word">
            <span style={{ color: "#ff6b00" }}>AX</span>
            <span style={{ color: kartColor }}>KART</span>
            <sup className="ax-tm" style={{ color: kartColor }}>™</sup>
          </span>
          {/* Speeding Orange Cart */}
          <svg
            className="ax-logo-cart"
            viewBox="0 0 42 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Speed lines */}
            <line x1="2" y1="9" x2="11" y2="9" stroke="#ff6b00" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="0" y1="14" x2="9" y2="14" stroke="#ff6b00" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="3" y1="19" x2="11" y2="19" stroke="#ff6b00" strokeWidth="2.4" strokeLinecap="round" />
            {/* Cart */}
            <path
              d="M11 6H15L18.5 19H33L37 9H16.5"
              stroke="#ff6b00"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="20.5" cy="24.5" r="2.6" fill="#ff6b00" />
            <circle cx="31.5" cy="24.5" r="2.6" fill="#ff6b00" />
          </svg>
        </span>
        {showTagline && (
          <span className="ax-logo-tag" style={{ color: tagColor }}>
            <i className="ax-tag-line" />
            Shop Smart. Live Better.
            <i className="ax-tag-line" />
          </span>
        )}
      </span>
    </span>
  );
}
