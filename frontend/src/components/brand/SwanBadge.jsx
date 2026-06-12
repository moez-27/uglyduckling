import React from "react";

/**
 * Solid gold swan inside an emerald rounded badge — used for header & footer.
 * Designed to read at small sizes; pure SVG, no external assets.
 */
export const SwanBadge = ({ size = 36, className = "" }) => (
  <span
    className={`inline-flex items-center justify-center ${className}`}
    style={{
      width: size,
      height: size,
      background: "#143F31",
      borderRadius: size * 0.28,
      boxShadow: "0 1px 0 rgba(255,255,255,0.06) inset",
    }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 48 48" width={size * 0.66} height={size * 0.66} role="img" aria-label="Ugly Duckling Growth">
      <defs>
        <linearGradient id="swan-gold-grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#E0BC65" />
          <stop offset="100%" stopColor="#A8822F" />
        </linearGradient>
      </defs>
      {/* Stylised swan: tall S-curve neck, body, small wing detail */}
      <path
        fill="url(#swan-gold-grad)"
        d="M30.8 7.5c-2.3 0-4.1 1.6-4.1 3.7 0 1.1.5 2 1.3 2.6-3.2 1-5.7 3.6-6.6 6.9-1.1 4 .3 7.7 1.1 9.7-2.7-.6-5.6.2-7.4 1.9-1.7 1.6-2.4 3.9-2.1 6.1.1.7.8 1.2 1.5 1 .1 0 11.4-2.4 18.3-9.1 5.1-5 5.6-11.9 5.4-15.3 0-.6 0-1.2-.1-1.7-.4-3.3-3.1-5.8-7.3-5.8zm.7 4.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
      />
    </svg>
  </span>
);

export default SwanBadge;
