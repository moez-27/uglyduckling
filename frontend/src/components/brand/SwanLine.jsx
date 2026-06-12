import React from "react";

/**
 * Elegant gold-line swan — used as the centrepiece brand element on the dark hero.
 * Pure SVG, scales fluidly. No photography.
 */
export const SwanLine = ({ className = "", strokeWidth = 1.4 }) => (
  <svg
    viewBox="0 0 320 260"
    className={className}
    role="img"
    aria-label="Swan brand mark"
  >
    <defs>
      <linearGradient id="swan-line-grad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#E6C679" />
        <stop offset="55%" stopColor="#C9A24B" />
        <stop offset="100%" stopColor="#A8822F" />
      </linearGradient>
      <radialGradient id="ripple-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(201,162,75,0.35)" />
        <stop offset="100%" stopColor="rgba(201,162,75,0)" />
      </radialGradient>
    </defs>

    {/* Soft halo behind the swan */}
    <ellipse cx="160" cy="135" rx="150" ry="100" fill="url(#ripple-glow)" />

    {/* Ripple lines on water */}
    <g stroke="rgba(201,162,75,0.45)" strokeWidth="1" fill="none">
      <path d="M40 210 Q160 195 280 210" />
      <path d="M60 222 Q160 208 260 222" opacity="0.6" />
      <path d="M80 234 Q160 222 240 234" opacity="0.35" />
    </g>

    {/* Swan body + neck (single elegant continuous line) */}
    <g fill="none" stroke="url(#swan-line-grad)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {/* Body */}
      <path d="M70 180 C70 145, 110 120, 160 122 C220 124, 252 152, 256 188 C257 196, 250 202, 240 200 L96 200 C80 200, 70 192, 70 180 Z" />
      {/* Wing feather scallops */}
      <path d="M120 158 q12 -10 26 0 q12 -10 26 0 q12 -10 26 0 q12 -10 26 0" />
      <path d="M118 174 q14 -8 28 0 q14 -8 28 0 q14 -8 28 0" opacity="0.85" />
      {/* Neck — long S-curve */}
      <path d="M190 130 C200 90, 196 56, 174 44 C150 32, 130 50, 132 72 C133 88, 148 96, 162 92" />
      {/* Head + small beak hint */}
      <circle cx="166" cy="86" r="5.5" fill="url(#swan-line-grad)" stroke="none" />
      <path d="M171 88 l10 3 l-9 3 z" fill="url(#swan-line-grad)" stroke="none" />
    </g>
  </svg>
);

export default SwanLine;
