'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Logo, { SlabformBlueprint } from '@/components/Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="site-footer" className="relative bg-[#0b0b0e] text-zinc-400 overflow-hidden border-t border-zinc-900">
      
      {/* 2px PREMIUM TOW GRADIENT BAR */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-400 pointer-events-none z-10" />

      {/* OVERSIZED BRAND BLUEPRINT WATERMARK */}
      <SlabformBlueprint className="absolute -right-16 -bottom-16 w-96 h-96 opacity-[0.03] text-zinc-400 pointer-events-none z-0 rotate-12" />
      <SlabformBlueprint className="absolute -left-20 -top-20 w-80 h-80 opacity-[0.02] text-zinc-450 pointer-events-none z-0 -rotate-12" />

      {/* AMBIENT RADIAL LIGHT GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[320px] bg-[radial-gradient(ellipse_at_top,_rgba(228,228,231,0.035),_transparent_70%)] pointer-events-none z-0" />
      
      {/* SUBTLE GRID PATTERN INSIDE GLOW AREA */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-450">I // Slabform</span>
              <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-zinc-100">Company</h3>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  About Slabform
                </Link>
              </li>
              <li>
                <Link href="/about/our-engineering-standards" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Engineering Standards
                </Link>
              </li>
              <li>
                <Link href="/about/sustainability" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/careers" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Careers
                  <span className="ml-1.5 px-1 py-0.5 rounded-[2px] text-[8px] leading-none bg-emerald-950/60 text-emerald-400 font-bold font-mono border border-emerald-900/40">HIRING</span>
                </Link>
              </li>
              <li>
                <Link href="/coverage-area" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Logistics Coverage
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-450">II // Catalog</span>
              <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-zinc-100">Products</h3>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/products" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Products Overview
                </Link>
              </li>
              <li>
                <Link href="/products/aluminum-slab-formwork-panels" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Aluminum Panels
                </Link>
              </li>
              <li>
                <Link href="/products/slab-formwork-beams" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Slab Beams
                </Link>
              </li>
              <li>
                <Link href="/products/dropheads-and-prop-heads" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Early Dropheads
                </Link>
              </li>
              <li>
                <Link href="/products/shoring-props" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Shoring Props
                  <span className="ml-1.5 px-1 py-0.5 rounded-[2px] text-[8px] leading-none bg-sky-950/60 text-sky-450 font-bold font-mono border border-sky-900/40">DS-Class</span>
                </Link>
              </li>
              <li>
                <Link href="/products/edge-protection-systems" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Edge Protection
                </Link>
              </li>
              <li>
                <Link href="/products/column-and-wall-formwork-accessories" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Wall Accessories
                </Link>
              </li>
              <li>
                <Link href="/products/formwork-ties-and-hardware" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Ties & Hardware
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-450">III // Solutions</span>
              <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-zinc-100">Services</h3>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/services/formwork-rental" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Formwork Rental
                </Link>
              </li>
              <li>
                <Link href="/services/formwork-sales" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Formwork Sales
                </Link>
              </li>
              <li>
                <Link href="/services/engineering-and-pour-design" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Engineering & Design
                  <span className="ml-1.5 px-1 py-0.5 rounded-[2px] text-[8px] leading-none bg-zinc-800/80 text-zinc-300 font-bold font-mono border border-zinc-700">P.E. Stamped</span>
                </Link>
              </li>
              <li>
                <Link href="/services/onsite-installation-support" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Onsite Support
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance-and-inspection" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Refurbishment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Use Cases */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-450">IV // Applications</span>
              <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-zinc-100">Use Cases</h3>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/use-cases" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Use Cases Hub
                </Link>
              </li>
              <li>
                <Link href="/use-cases/residential-slab-construction" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Residential Slabs
                </Link>
              </li>
              <li>
                <Link href="/use-cases/high-rise-floor-slabs" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  High-Rise Floors
                </Link>
              </li>
              <li>
                <Link href="/use-cases/parking-structures" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Parking Garages
                </Link>
              </li>
              <li>
                <Link href="/use-cases/industrial-and-warehouse-floors" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Industrial Floors
                </Link>
              </li>
              <li>
                <Link href="/use-cases/tilt-up-construction" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Tilt-Up Casting
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Comparisons & Resources */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-450">V // Resources</span>
              <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-zinc-100">Engineering Hub</h3>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/resources" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Technical Center
                </Link>
              </li>
              <li>
                <Link href="/resources/glossary-of-slab-formwork-terms" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Technical Glossary
                </Link>
              </li>
              <li>
                <Link href="/resources/slab-formwork-safety-checklist" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Safety Checklist
                  <span className="ml-1.5 px-1 py-0.5 rounded-[2px] text-[8px] leading-none bg-red-950/60 text-red-400 font-bold font-mono border border-red-900/30">OSHA</span>
                </Link>
              </li>
              <li>
                <Link href="/compare/aluminum-vs-steel-slab-formwork" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Aluminum vs Steel
                </Link>
              </li>
              <li>
                <Link href="/compare/rental-vs-purchase-formwork" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Rental vs Purchase
                </Link>
              </li>
              <li>
                <Link href="/compare/drophead-vs-fixed-head-systems" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Drophead vs Fixed Head
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-choose-a-slab-formwork-system" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  Choosing a System
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-flex items-center text-xs transition-all duration-200 hover:text-white hover:translate-x-0.5">
                  General FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM METRICS BAR WITH COHESIVE BRAND STYLING */}
        <div className="mt-14 border-t border-zinc-900 pt-8 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="flex flex-col space-y-5 max-w-2xl">
            {/* Dark Brand Logo Lockup */}
            <div className="flex items-center">
              <Logo dark subtitle />
            </div>
            <div className="flex flex-col space-y-2.5 text-[11px] leading-relaxed text-zinc-500">
              <p className="font-sans">
                &copy; {currentYear} <strong className="text-zinc-300 font-bold tracking-wide">SLABFORM.com</strong>. All rights reserved. Slabform supplies high-productivity modular shoring components and certified panel systems to national commercial contractors.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-mono tracking-wider uppercase text-zinc-600">
                <span className="font-semibold text-zinc-500">Service Nodes:</span>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-0.5">
                  LinkedIn <ArrowUpRight className="w-2.5 h-2.5" />
                </a>
                <span className="text-zinc-800">|</span>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-0.5">
                  YouTube <ArrowUpRight className="w-2.5 h-2.5" />
                </a>
                <span className="text-zinc-800">|</span>
                <span className="text-zinc-500 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Region: North America (US/CA)
                </span>
              </div>
            </div>
          </div>

          {/* COLORFUL CALL TO ACTION COMPONENT */}
          <div className="shrink-0">
            <Link
              href="/get-a-quote"
              className="relative inline-flex items-center justify-center rounded-sm bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 px-6 py-3 text-xs font-black uppercase tracking-widest text-zinc-950 transition-all duration-300 hover:opacity-95 hover:scale-[1.03] active:scale-95 shadow-[0_0_20px_rgba(228,228,231,0.08)] border border-zinc-300/80 group"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Get PE Certified Quote
              </span>
            </Link>
          </div>
        </div>

        {/* MANDATED FEELIZE BACKLINK - RETAINED ACCORDING TO SYSTEM CONFIG */}
        <div className="mt-10 border-t border-zinc-900/60 pt-6 flex justify-center">
          <p className="text-[10px] tracking-wider text-zinc-600 font-mono">
            <Link
              href="https://feelize.com/start"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-all duration-200"
            >
              Site by Feelize
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
