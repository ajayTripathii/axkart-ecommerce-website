import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Brief round animated AX bag logo loader on route transitions.
 */
export default function PageTransition({ children }) {
  const { pathname, search } = useLocation();
  const [transitioning, setTransitioning] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setTransitioning(true);
    const t = window.setTimeout(() => setTransitioning(false), 560);
    return () => window.clearTimeout(t);
  }, [pathname, search]);

  return (
    <>
      {transitioning && (
        <div className="route-loader" aria-hidden="true">
          <div className="ax-round-loader">
            <svg viewBox="0 0 64 68" fill="none" className="ax-round-bag">
              <path
                d="M22 22V15C22 9.477 26.477 5 32 5C37.523 5 42 9.477 42 15V22"
                stroke="#ff6b00"
                strokeWidth="4.6"
                strokeLinecap="round"
              />
              <path d="M12 20L6 56C5.6 58.6 7.5 61 10.1 61H18V20H12Z" fill="#4c1d95" />
              <path
                d="M15 20H50C52.5 20 54.6 21.8 55 24.3L58.4 54.6C58.8 57.9 56.2 61 52.8 61H13.8C10.5 61 8 58 8.4 54.7L12 23.8C12.2 21.6 13.4 20 15 20Z"
                fill="#ff6b00"
              />
              <circle cx="22" cy="24.5" r="2.6" fill="#fff" />
              <circle cx="42" cy="24.5" r="2.6" fill="#fff" />
              <text
                x="33.5"
                y="45"
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Outfit, sans-serif"
                fontWeight="900"
                fontSize="19"
                letterSpacing="-0.5"
              >
                AX
              </text>
              <path
                d="M21 53C27 50 38 50 45 53"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
