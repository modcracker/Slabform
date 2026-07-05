'use client';

import React from 'react';
import Link from 'next/link';

// An elegant, custom geometric icon depicting a solid 3D volumetric concrete slab supported by modular shoring props
export function LogoMark({ 
  className = 'h-8 w-8', 
  primaryColor = 'text-zinc-900', 
  accentColor = 'text-zinc-400' 
}: { 
  className?: string; 
  primaryColor?: string; 
  accentColor?: string; }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* MONOLITHIC COHESIVE SLAB SECTION (Bolder, chunkier, representing heavy-duty concrete depth) */}
      
      {/* Volumetric Concrete Slab - Top Face (High-contrast slab deck plane) */}
      <path
        d="M50 14 L88 29 L50 44 L12 29 Z"
        fill="currentColor"
        className={`${primaryColor} opacity-15`}
      />
      <path
        d="M50 14 L88 29 L50 44 L12 29 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        className={primaryColor}
      />

      {/* Grid Reinforcing Lines / Formwork Panel Seams on the top face */}
      <path
        d="M31 21.5 L69 36.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 3"
        className={accentColor}
      />
      <path
        d="M31 36.5 L69 21.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 3"
        className={accentColor}
      />

      {/* Slab Front-Left Side Thickness Facet (giving the SLAB deep precast concrete thickness) */}
      <path
        d="M12 29 L12 43 L50 58 L50 44 Z"
        fill="currentColor"
        className={primaryColor}
      />
      <path
        d="M12 29 L12 43 L50 58 L50 44 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        className={primaryColor}
      />

      {/* Slab Front-Right Side Thickness Facet (shaded slightly lighter in marble grey) */}
      <path
        d="M50 44 L50 58 L88 43 L88 29 Z"
        fill="currentColor"
        className={accentColor}
      />
      <path
        d="M50 44 L50 58 L88 43 L88 29 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        className={primaryColor}
      />

      {/* INDUSTRIAL MONOGRAM "S" embossed in negative space on the front thickness faces */}
      {/* Left side S curve component */}
      <path
        d="M22 36 Q31 42 35 40"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className={accentColor}
        opacity="0.9"
      />
      {/* Right side S curve component */}
      <path
        d="M65 47 Q74 45 78 39"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className={primaryColor}
        opacity="0.9"
      />

      {/* HEAVY-DUTY SHORING PROP (Post Shore) - Clean, powerful solid column support */}
      {/* Main Telescopic Prop Column */}
      <line
        x1="50"
        y1="58"
        x2="50"
        y2="88"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        className={primaryColor}
      />
      
      {/* Threaded Adjustment Sleeve (inner structural collar) */}
      <line
        x1="50"
        y1="64"
        x2="50"
        y2="82"
        stroke="currentColor"
        strokeWidth="3"
        className={accentColor}
      />

      {/* Quick-Release Fast-Pin Collar Adjustment latch */}
      <rect
        x="41"
        y="65"
        width="18"
        height="5"
        rx="2"
        fill="currentColor"
        className={primaryColor}
      />
      <circle
        cx="50"
        cy="67.5"
        r="1.5"
        fill="currentColor"
        className={accentColor}
      />

      {/* Flat Supporting Foot Baseplate at ground level */}
      <path
        d="M34 88 H66"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        className={primaryColor}
      />
    </svg>
  );
}

// Complete Slabform logo lockup with custom typography
export default function Logo({ 
  dark = false,
  subtitle = true 
}: { 
  dark?: boolean;
  subtitle?: boolean;
}) {
  const primaryText = dark ? 'text-white' : 'text-zinc-900';
  const subtitleText = dark ? 'text-zinc-400' : 'text-zinc-500';
  const primaryColor = dark ? 'text-white' : 'text-zinc-900';

  return (
    <Link href="/" className="flex items-center space-x-3 group">
      <LogoMark 
        className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" 
        primaryColor={primaryColor}
        accentColor="text-zinc-400"
      />
      <div className="flex flex-col">
        <span className={`font-sans text-xl font-extrabold tracking-tight transition-colors duration-300 group-hover:text-zinc-300 ${primaryText}`}>
          SLABFORM
        </span>
        {subtitle && (
          <span className={`font-mono text-[9px] uppercase tracking-widest ${subtitleText}`}>
            Slab Specialists
          </span>
        )}
      </div>
    </Link>
  );
}

// Oversized, detailed structural drafting blueprint pattern to reinforce technical authority
export function SlabformBlueprint({ 
  className = 'absolute opacity-[0.03] text-zinc-900' 
}: { 
  className?: string; 
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Grid background */}
      <defs>
        <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.15" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blueprint-grid)" />

      {/* Technical Drawing: Shoring Spacing Layout */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.4">
        {/* Main Panel outline */}
        <rect x="80" y="80" width="240" height="160" rx="4" strokeWidth="2" fill="none" />
        {/* Joists inside panel */}
        <line x1="80" y1="120" x2="320" y2="120" strokeDasharray="4 4" />
        <line x1="80" y1="160" x2="320" y2="160" />
        <line x1="80" y1="200" x2="320" y2="200" strokeDasharray="4 4" />
        
        {/* Longitudinal beams */}
        <line x1="140" y1="80" x2="140" y2="240" strokeWidth="1.5" />
        <line x1="260" y1="80" x2="260" y2="240" strokeWidth="1.5" />

        {/* Drophead Prop Support Nodes */}
        <circle cx="140" cy="120" r="6" fill="currentColor" />
        <circle cx="140" cy="200" r="6" fill="currentColor" />
        <circle cx="260" cy="120" r="6" fill="currentColor" />
        <circle cx="260" cy="200" r="6" fill="currentColor" />

        {/* Dimension markings */}
        {/* Horizontal Dim */}
        <line x1="80" y1="50" x2="320" y2="50" />
        <path d="M80 45 L80 55 M320 45 L320 55 M140 48 L140 52 M260 48 L260 52" />
        {/* Vertical Dim */}
        <line x1="350" y1="80" x2="350" y2="240" />
        <path d="M345 80 L355 80 M345 240 L355 240 M348 120 L352 120 M348 200 L352 200" />
      </g>

      {/* Technical text annotations (JetBrains Mono vibe) */}
      <g fill="currentColor" className="font-mono text-[9px] font-semibold" opacity="0.5">
        <text x="165" y="44">L_max = 2.40m</text>
        <text x="358" y="165">W_max = 1.80m</text>
        <text x="90" y="105">SLABFORM PANEL GRID</text>
        <text x="90" y="225">EN 1065 CLASS D SHORES</text>
        <text x="148" y="132" fill="currentColor" className="text-zinc-400 font-bold">FAST STRIP DROPHEAD</text>
        
        {/* Load indicators */}
        <text x="210" y="155">q_concrete = 24 kN/m³</text>
        <text x="210" y="170">S_max = 67.2 kN</text>
      </g>

      {/* Intersecting circle/angle lines for mathematical precision vibe */}
      <circle cx="140" cy="120" r="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.2" />
      <circle cx="260" cy="200" r="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.2" />
      <line x1="140" y1="120" x2="200" y2="60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.2" />
      <path d="M160 120 A20 20 0 0 0 154 106" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <text x="162" y="112" className="font-mono text-[7px]" opacity="0.4">45°</text>
    </svg>
  );
}
