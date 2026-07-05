'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calculator, HelpCircle, HardHat, Info, ShieldCheck, Scale, RefreshCw } from 'lucide-react';

export default function SlabFormworkCalculatorPage() {
  // Rich Tool Structured Schema
  const calculatorSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Slab Formwork Load & Shoring Grid Calculator',
    'url': 'https://slabform.com/resources/slab-formwork-calculator',
    'description': 'An interactive engineering load and prop spacing grid calculation tool for standard concrete concrete slab formwork falsework configurations.',
    'applicationCategory': 'BusinessApplication / Construction Design Tool',
    'operatingSystem': 'All',
    'browserRequirements': 'Requires JavaScript. Requires HTML5.',
    'creator': {
      '@type': 'Organization',
      'name': 'Slabform USA'
    },
    'offers': {
      '@type': 'Offer',
      'price': '0.00',
      'priceCurrency': 'USD'
    }
  };

  // Input states
  const [thickness, setThickness] = useState<number>(8); // inches
  const [height, setHeight] = useState<number>(10); // feet
  const [area, setArea] = useState<number>(5000); // square feet
  const [safetyFactor, setSafetyFactor] = useState<number>(1.5); // structural safety multiplier

  // Concrete weights 150 lbs per cubic foot
  const concreteDeadLoad = Math.round((thickness / 12) * 150);
  const constructionLiveLoad = 50; // standard ACI 347 live load allowance (psf)
  const totalDesignLoad = Math.round((concreteDeadLoad + constructionLiveLoad) * safetyFactor);

  // EN 1065 Telescopic steel prop safe working load capacity estimate
  // Props lose capacity as they extend. Let's model a realistic Class D prop capacity curve:
  // Extension: 8ft (30 kN / 6,750 lbs), 10ft (25 kN / 5,620 lbs), 12ft (20 kN / 4,500 lbs), 14ft (15 kN / 3,370 lbs), 16ft (12 kN / 2,700 lbs)
  const getPropCapacity = (h: number): number => {
    if (h <= 8) return 6750;
    if (h <= 10) return 5620;
    if (h <= 12) return 4500;
    if (h <= 14) return 3370;
    return 2700; // up to 16ft
  };

  const propSafeCapacity = getPropCapacity(height);

  // Spacing mathematics
  // Max tributary area per shore = Prop safe capacity / total design load
  const maxTributaryArea = propSafeCapacity / (totalDesignLoad || 1);
  const idealGridSpacing = Math.sqrt(maxTributaryArea);
  // Round grid spacing down to nearest 0.5 feet for conservative construction grids
  const recommendedSpacing = Math.floor(idealGridSpacing * 2) / 2;

  // Quantity takeoff estimation
  const totalPropsNeeded = Math.ceil(area / (recommendedSpacing * recommendedSpacing)) * 1.1; // 10% waste/edge margin
  const panelCoverageArea = 12.1; // a standard 150x75cm panel is roughly 12.1 sq ft
  const estimatedPanelsNeeded = Math.ceil(area / panelCoverageArea) * 1.05; // 5% border cut layout margin
  const earlyDropheadsNeeded = totalPropsNeeded; // each active prop shore under layout uses one drophead

  return (
    <div className="bg-zinc-50 py-12 md:py-20 min-h-screen">
      {/* Rich Software Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb back navigation */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-500">
          <Link href="/resources" className="hover:text-zinc-900 transition-colors flex items-center space-x-1">
            <ArrowLeft className="h-3 w-3" />
            <span>Technical Library</span>
          </Link>
          <span>/</span>
          <span className="text-zinc-800">Slab Formwork Spacing Calculator</span>
        </div>

        {/* Hero title */}
        <div className="max-w-3xl">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Engineering Evaluation Tool</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Slab Formwork Load &amp; Shoring Grid Calculator
          </h1>
          <p className="mt-3 text-zinc-650 text-sm leading-relaxed">
            A practical, code-compliant utility to compute concrete deck dead loads, ACI 347 live loads, structural shore prop capacities, and safe maximum grid layout spaces. 
          </p>
        </div>

        {/* The Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Numeric Inputs */}
          <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-sm p-6 md:p-8 shadow-xs space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-100 pb-4">
              <Calculator className="h-5 w-5 text-zinc-900" />
              <h3 className="font-sans text-base font-bold text-zinc-950">Structural Inputs</h3>
            </div>

            {/* Slab Thickness */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-zinc-700">
                <label htmlFor="thickness-slider">Slab Thickness Target</label>
                <span className="text-zinc-650">{thickness} inches ({Math.round(thickness * 2.54)} cm)</span>
              </div>
              <input
                id="thickness-slider"
                type="range"
                min={4}
                max={24}
                step={1}
                value={thickness}
                onChange={(e) => setThickness(parseInt(e.target.value, 10))}
                className="w-full accent-zinc-900 cursor-ew-resize"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                <span>4&quot; (Light slab)</span>
                <span>12&quot; (Thick deck)</span>
                <span>24&quot; (Heavy podium)</span>
              </div>
            </div>

            {/* Shore Extension Height */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-zinc-700">
                <label htmlFor="height-slider">Shoring Extension Height</label>
                <span className="text-zinc-650">{height} feet ({Math.round(height * 0.3048 * 10) / 10} m)</span>
              </div>
              <input
                id="height-slider"
                type="range"
                min={6}
                max={16}
                step={1}
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value, 10))}
                className="w-full accent-zinc-900 cursor-ew-resize"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                <span>6ft (Low ceiling)</span>
                <span>10ft (Standard commercial)</span>
                <span>16ft (Double height lobby)</span>
              </div>
            </div>

            {/* Pour Floor Area */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-zinc-700">
                <label htmlFor="area-input">Pour Floor Area (Sq Ft)</label>
                <span className="text-zinc-500">{area.toLocaleString()} sq.ft.</span>
              </div>
              <input
                id="area-input"
                type="number"
                min={100}
                max={100000}
                value={area}
                onChange={(e) => setArea(Math.max(100, parseInt(e.target.value, 10) || 100))}
                className="w-full rounded-sm border border-zinc-200 px-3 py-2 text-sm font-semibold text-zinc-800 focus:outline-hidden focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
              />
            </div>

            {/* Safety Factor Block */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-zinc-700 block">Shoring Safety Factor Multiplier</span>
              <div className="grid grid-cols-3 gap-2">
                {[1.2, 1.5, 2.0].map((val) => (
                  <button
                    key={val}
                    onClick={() => setSafetyFactor(val)}
                    aria-label={`Set safety multiplier to ${val}`}
                    className={`py-1.5 text-xs font-mono font-bold rounded-sm border transition-all ${
                      safetyFactor === val
                        ? 'bg-zinc-900 text-zinc-100 border-zinc-900'
                        : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                    }`}
                  >
                    {val === 1.5 ? `${val}x (Standard)` : `${val}x`}
                  </button>
                ))}
              </div>
            </div>

            {/* Engineering Standards Compliance Note */}
            <div className="rounded-sm bg-zinc-50 p-3.5 border border-zinc-150 text-[11px] text-zinc-500 leading-normal flex items-start space-x-2">
              <Info className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
              <span>
                Calculations relate to Class D-extension telescoping props under standard temperature ranges. Real-world site audits must be stamp-certified by a licensed Professional Engineer (P.E.).
              </span>
            </div>

          </div>

          {/* MIDDLE COLUMN: Load Analysis */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Realtime Outputs Panel */}
            <div className="bg-zinc-900 text-white rounded-sm p-6 md:p-8 border border-zinc-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center space-x-2">
                  <Scale className="h-5 w-5 text-zinc-400" />
                  <h3 className="font-sans text-base font-bold text-zinc-150">Active Stress &amp; Load Analysis</h3>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 py-1 px-2 border border-zinc-700 rounded-xs">
                  Live Computations
                </span>
              </div>

              {/* Grid with main analysis parameters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">Wet Concrete Load</span>
                  <p className="text-2xl font-extrabold text-zinc-100 font-mono">{concreteDeadLoad} PSF</p>
                  <span className="text-[10px] text-zinc-500 block">Based on 150 lbs/ft³ weight</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">Construction Live Load</span>
                  <p className="text-2xl font-extrabold text-zinc-100 font-mono">50 PSF</p>
                  <span className="text-[10px] text-zinc-500 block">ACI 347 workers &amp; fleet cap</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">Factored Design Load</span>
                  <p className="text-2xl font-extrabold text-zinc-400 font-mono">{totalDesignLoad} PSF</p>
                  <span className="text-[10px] text-zinc-500 block">Combined with {safetyFactor}x safety</span>
                </div>

              </div>

              {/* Spacing Result Segment */}
              <div className="border-t border-zinc-800 pt-6 mt-6">
                <div className="bg-zinc-950 p-5 rounded-sm border border-zinc-850 flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  <div className="space-y-2 max-w-lg">
                    <span className="inline-flex items-center space-x-1 font-mono text-[9px] text-emerald-400 uppercase tracking-wider bg-emerald-950/50 border border-emerald-900 px-2 py-0.5 rounded-xs">
                      <ShieldCheck className="h-3 w-3" />
                      <span>Recommended Safe Spacing</span>
                    </span>
                    <h4 className="font-sans text-white text-lg font-bold">
                      Recommended Spacing Grid: <span className="text-zinc-400">{recommendedSpacing} ft &times; {recommendedSpacing} ft</span>
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      To safely support {totalDesignLoad} lbs per square foot, telescopic props extended to {height} feet must be spaced on a maximum {recommendedSpacing}ft square grid layout layout.
                    </p>
                  </div>

                  <div className="text-center md:text-right shrink-0">
                    <span className="text-[10px] font-mono text-zinc-500 block uppercase">Max Grid Spacing (Calculated)</span>
                    <span className="font-mono text-4xl font-extrabold text-white block mt-1">
                      {Math.round(idealGridSpacing * 10) / 10} ft
                    </span>
                  </div>

                </div>
              </div>

            </div>

            {/* Takeoff quantity projection card */}
            <div className="bg-white border border-zinc-200 rounded-sm p-6 md:p-8 shadow-xs space-y-6">
              <div className="border-b border-zinc-100 pb-4">
                <h3 className="font-sans text-base font-bold text-zinc-900">Quantified Layout Bill of Materials (Projected)</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Estimated inventory payload required to complete a single monolithic floor pour of {area.toLocaleString()} sq.ft.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="p-4 border border-zinc-150 rounded-sm bg-zinc-50/50">
                  <span className="font-mono text-[9px] text-zinc-400 block uppercase">Aluminum Handset Panels</span>
                  <h4 className="font-sans text-xl font-bold text-zinc-900 mt-1">{estimatedPanelsNeeded.toLocaleString()} Panels</h4>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                    Assumes lightweight 150x75cm primary slab decks.
                  </p>
                </div>

                <div className="p-4 border border-zinc-150 rounded-sm bg-zinc-50/50">
                  <span className="font-mono text-[9px] text-zinc-400 block uppercase">Telescopic Shoring Props</span>
                  <h4 className="font-sans text-xl font-bold text-zinc-900 mt-1">{totalPropsNeeded.toLocaleString()} Shores</h4>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                    Class D standards designed for exact {height}ft ceiling height. To adjust heights, review components.
                  </p>
                </div>

                <div className="p-4 border border-zinc-150 rounded-sm bg-zinc-50/50">
                  <span className="font-mono text-[9px] text-zinc-400 block uppercase">Early Stripping Dropheads</span>
                  <h4 className="font-sans text-xl font-bold text-zinc-900 mt-1">{earlyDropheadsNeeded.toLocaleString()} Heads</h4>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                    Quick-release strike plates to drop panels early while shoring props remain under stress loads.
                  </p>
                </div>

              </div>

              {/* Call to action connecting to direct quote */}
              <div className="bg-zinc-50 rounded-sm border border-zinc-200 p-4 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-sans text-sm font-bold text-zinc-900">Need precise certified layout diagrams?</h4>
                  <p className="text-xs text-zinc-600 leading-normal">
                    Submit your real structural blueprints (.dwg/.pdf). Our engineers will model your slab thickness and calculate props counts.
                  </p>
                </div>
                <Link
                  href="/get-a-quote"
                  className="rounded-sm bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 shadow-xs text-zinc-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all shrink-0 text-center font-bold"
                >
                  Request CAD Proposal
                </Link>
              </div>

            </div>

            {/* Visual Engineering Case Studies (with high-quality semantic metadata images) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <figure className="bg-white border border-zinc-200 rounded-sm p-4 shadow-xs">
                <div className="relative rounded-xs overflow-hidden h-44 bg-zinc-100 border border-zinc-150">
                  <Image
                    src="/slab_engineering.jpg"
                    alt="Close up of a construction design workstation modeling maximum deck spans and proper grid arrangements for Slabform"
                    referrerPolicy="no-referrer"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 block">Pre-Pour 3D Modeling</span>
                  <strong className="text-xs text-zinc-900 block mt-0.5">Custom CAD Grid Optimization</strong>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mt-1">
                    Every floor thickness has a distinct load curve. Our CAD technicians calculate bending moments on wood or aluminum joists to optimize shoring layouts.
                  </p>
                </figcaption>
              </figure>

              <figure className="bg-white border border-zinc-200 rounded-sm p-4 shadow-xs">
                <div className="relative rounded-xs overflow-hidden h-44 bg-zinc-100 border border-zinc-150">
                  <Image
                    src="/industrial_floor.jpg"
                    alt="Polished highly reflective superflat concrete industrial warehouse slab poured with Slabform handset formwork panels"
                    referrerPolicy="no-referrer"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 block">The Resulting Structure</span>
                  <strong className="text-xs text-zinc-900 block mt-0.5">Exceptional Concrete Flatness Achievements</strong>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mt-1">
                    Rigid handset panels with precise lock interfaces guarantee zero deflection or standard deviation failures on the ceiling line below.
                  </p>
                </figcaption>
              </figure>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
