"use client";

import React from "react";

interface AccentProps {
  className?: string;
}

/**
 * Original 3D-styled obsidian & chrome faceted aperture prism (left hero accent).
 * Crafted as pure inline SVG with transparent backdrop for crisp retina scaling.
 */
export function HeroAccentLeft({ className = "" }: AccentProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`overflow-visible select-none ${className}`}
    >
      <defs>
        <filter id="accent-left-shadow" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0A0A0A" floodOpacity="0.22" />
        </filter>
        <linearGradient id="prism-rim" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="38%" stopColor="#9C8AE6" />
          <stop offset="68%" stopColor="#2A2730" />
          <stop offset="100%" stopColor="#D7D3CE" />
        </linearGradient>
        <radialGradient id="prism-face" cx="38%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#3B3844" />
          <stop offset="48%" stopColor="#141318" />
          <stop offset="100%" stopColor="#050507" />
        </radialGradient>
        <linearGradient id="prism-highlight" x1="45" y1="25" x2="130" y2="135" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#B8A9FF" stopOpacity="0.35" />
          <stop offset="65%" stopColor="#E85002" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="prism-core" x1="72" y1="72" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8200" />
          <stop offset="100%" stopColor="#E85002" />
        </linearGradient>
      </defs>

      <g filter="url(#accent-left-shadow)" transform="rotate(-10 90 90)">
        {/* Rear 3D extruded bevel thickness */}
        <path
          d="M90 16 L112 68 L164 90 L112 112 L90 164 L68 112 L16 90 L68 68 Z"
          transform="translate(5, 8)"
          fill="url(#prism-rim)"
        />

        {/* Primary sculpted obsidian prism star */}
        <path
          d="M90 16 C96 50 130 84 164 90 C130 96 96 130 90 164 C84 130 50 96 16 90 C50 84 84 50 90 16 Z"
          fill="url(#prism-face)"
          stroke="url(#prism-rim)"
          strokeWidth="2.5"
        />

        {/* Upper-left specular gloss facet */}
        <path
          d="M90 22 C86 52 54 84 22 90 C56 88 86 60 90 22 Z"
          fill="url(#prism-highlight)"
        />

        {/* Inner faceted diamond ridge */}
        <path
          d="M90 52 L114 90 L90 128 L66 90 Z"
          fill="#17161C"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />

        {/* Micro warm tangerine aperture jewel */}
        <circle cx="90" cy="90" r="8" fill="url(#prism-core)" />
        <circle cx="87.5" cy="87.5" r="2.5" fill="#FFFFFF" opacity="0.9" />
      </g>
    </svg>
  );
}

/**
 * Original 3D-styled glossy obsidian torus/viewfinder ribbon knot (right hero accent).
 * Crafted as pure inline SVG with transparent backdrop for crisp retina scaling.
 */
export function HeroAccentRight({ className = "" }: AccentProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`overflow-visible select-none ${className}`}
    >
      <defs>
        <filter id="accent-right-shadow" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="-4" dy="14" stdDeviation="12" floodColor="#0A0A0A" floodOpacity="0.24" />
        </filter>
        <linearGradient id="ribbon-rim" x1="25" y1="20" x2="155" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAE6F8" />
          <stop offset="35%" stopColor="#9484E8" />
          <stop offset="70%" stopColor="#26242C" />
          <stop offset="100%" stopColor="#F5F2EB" />
        </linearGradient>
        <radialGradient id="ribbon-body" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#423E4B" />
          <stop offset="50%" stopColor="#141317" />
          <stop offset="100%" stopColor="#050507" />
        </radialGradient>
        <linearGradient id="ribbon-gloss" x1="35" y1="28" x2="115" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#C4B5FD" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E85002" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g filter="url(#accent-right-shadow)" transform="rotate(14 90 90)">
        {/* Back extruded chrome shadow rim */}
        <rect
          x="36"
          y="36"
          width="108"
          height="108"
          rx="34"
          transform="translate(-5, 8)"
          fill="none"
          stroke="url(#ribbon-rim)"
          strokeWidth="28"
        />

        {/* Main 3D sculpted rounded viewfinder loop */}
        <rect
          x="36"
          y="36"
          width="108"
          height="108"
          rx="34"
          fill="none"
          stroke="url(#ribbon-body)"
          strokeWidth="28"
        />

        {/* Metallic chrome outer/inner edge highlight */}
        <rect
          x="22"
          y="22"
          width="136"
          height="136"
          rx="46"
          fill="none"
          stroke="url(#ribbon-rim)"
          strokeWidth="2"
          opacity="0.85"
        />
        <rect
          x="50"
          y="50"
          width="80"
          height="80"
          rx="20"
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />

        {/* Specular upper arc sheen */}
        <path
          d="M42 74 C42 46 56 36 86 36 L118 36"
          stroke="url(#ribbon-gloss)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Floating warm accent dot inside corner */}
        <circle cx="122" cy="58" r="5.5" fill="#E85002" />
        <circle cx="120.5" cy="56.5" r="1.8" fill="#FFFFFF" opacity="0.85" />
      </g>
    </svg>
  );
}

