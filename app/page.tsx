import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Drill, 
  ShieldCheck, 
  Cpu, 
  Building2, 
  Wrench, 
  Layers, 
  Compass, 
  Scale, 
  FileText, 
  CheckCircle2, 
  Calculator, 
  TrendingUp, 
  AlertTriangle, 
  ChevronRight 
} from 'lucide-react';
import { Metadata } from 'next';
import { LogoMark, SlabformBlueprint } from '@/components/Logo';

export const metadata: Metadata = {
  title: 'Slabform | U.S. Modular Slab Formwork Systems & Shoring Props',
  description: 'Slabform supplies modular slab shoring props, early stripping dropheads, and lightweight handset aluminum panels to commercial concrete subcontractors nationwide. Boost construction site productivity.',
  keywords: [
    'slabform',
    'slab formwork',
    'concrete slab shoring',
    'modular formwork props',
    'aluminum handset formwork',
    'EN 1065 props',
    'early stripping drophead',
    'slab concrete falsework',
    'commercial shoring systems',
    'concrete deck construction'
  ],
  alternates: {
    canonical: 'https://slabform.com/',
  },
  openGraph: {
    title: 'Slabform | High-Productivity Slab Formwork & Shoring Systems',
    description: 'Supplying concrete subcontractors with engineered 6061-T6 aluminum shoring panels, heavy-duty props, and dropheads to achieve fast floor cycles.',
    images: [
      {
        url: 'https://slabform.com/hero_slab_formwork.jpg',
        width: 1200,
        height: 630,
        alt: 'Slabform Modular Concrete Shoring System',
      }
    ],
  }
};

export default function HomePage() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://slabform.com/#website',
        'url': 'https://slabform.com',
        'name': 'Slabform',
        'description': 'High-Productivity Modular Slab Formwork, Telescopic Shoring Props & Early Stripping Drops Systems',
        'publisher': {
          '@id': 'https://slabform.com/#organization'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://slabform.com/#organization',
        'name': 'Slabform B2B Shoring Systems',
        'url': 'https://slabform.com',
        'logo': 'https://slabform.com/logo.png',
        'contactPoint': {
          '@type': 'ContactPoint',
          'telephone': '+1-800-555-7522',
          'contactType': 'Technical Sales & Estimation Department',
          'areaServed': 'US',
          'availableLanguage': 'English'
        }
      },
      {
        '@type': 'Product',
        '@id': 'https://slabform.com/#primary-product',
        'name': 'Slabform Modular Horizontal Formwork System',
        'image': 'https://slabform.com/hero_slab_formwork.jpg',
        'description': 'Premium 6061-T6 aluminum slab handset panels and EN 1065 certified shoring props for commercial vertical concrete contractors.',
        'brand': {
          '@type': 'Brand',
          'name': 'Slabform'
        },
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'USD',
          'lowPrice': '150.00',
          'offerCount': '100',
          'priceValuation': 'Competitive Rental and Purchase Rates'
        }
      }
    ]
  };

  return (
    <div id="home-page" className="relative bg-[#0d0d0f] text-zinc-100 min-h-screen">
      {/* Rich Homepage B2B Search Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* GIANT PREMIUM DIRECT DOMAIN FOR SALE BANNER */}
      <div className="relative w-full h-[320px] bg-gradient-to-r from-zinc-200 via-zinc-150 to-zinc-300 flex flex-col items-center justify-center text-center px-4 overflow-hidden border-b border-zinc-300 shadow-2xl">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_white,transparent_80%)] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl space-y-4 px-2">
          <span className="inline-flex items-center rounded-full bg-zinc-950 px-4 py-1.5 font-mono text-[10px] font-black uppercase tracking-widest text-zinc-300 border border-zinc-900/40">
            Premium Corporate Digital Asset Referral
          </span>
          
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 uppercase leading-none">
            SLABFORM.COM IS FOR SALE
          </h2>
          
          <p className="max-w-2xl mx-auto text-xs sm:text-sm font-bold text-zinc-900 leading-relaxed uppercase tracking-wider">
            Secure this premium high-tier brand domain today for your concrete forming, modular shoring, or falsework design enterprise.
          </p>

          <div className="pt-3">
            <a
              href="https://www.godaddy.com/en-ca/domainsearch/find?domainToCheck=slabform.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-zinc-950 text-zinc-300 font-mono text-xs font-black uppercase tracking-widest px-10 py-4 hover:bg-zinc-900 hover:text-white transition-all duration-300 shadow-xl border border-zinc-900 hover:scale-[1.02]"
            >
              Acquire on GoDaddy Secure Escrow &rarr;
            </a>
          </div>
        </div>
      </div>
      
      {/* SECTION 1: Technical Hero Area with Full-Width Background */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-[#070708] text-white py-32 sm:py-40 lg:py-48 animate-fade-in flex items-center min-h-[680px] lg:min-h-[720px]">
        {/* Full-width premium background image with high opacity and contrast to make it the clear focal point */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <Image
            src="/hero_slab_formwork.jpg"
            alt="Full width immersive architectural background showing Slabform modular handset panels and high-strength telescopic shoring props on a commercial concrete jobsite"
            referrerPolicy="no-referrer"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover opacity-60 filter contrast-[1.15] brightness-[0.35] scale-100"
          />
          {/* Enhanced rich dark gradients to ensure pristine text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-[#0d0d0f]/50 to-[#0d0d0f]/80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_#0d0d0f_90%)]"></div>
          {/* Subtle grid pattern overlay for engineering theme */}
          <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          
           {/* Brand Blueprint Watermark Layers */}
          <SlabformBlueprint className="absolute right-0 bottom-0 md:right-12 md:bottom-12 w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] opacity-[0.06] text-zinc-400 pointer-events-none z-0" />
          <SlabformBlueprint className="absolute -left-20 -top-20 w-[450px] h-[450px] opacity-[0.02] text-zinc-400 pointer-events-none z-0 rotate-12" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl text-left space-y-8">
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 rounded-sm bg-zinc-950/90 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-805 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-pulse"></span>
              <span>U.S. Concrete Shoring Engineering &amp; Supply</span>
            </div>
            
            {/* Opening Headline - 9 words exactly */}
            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
              Slabform supplies modular slab shoring props to concrete subcontractors.
            </h1>
            
            {/* Secondary subtitle containing spec numbers */}
            <p className="max-w-2xl text-base text-zinc-300 sm:text-lg leading-relaxed font-sans font-medium uppercase tracking-wider drop-shadow-sm">
              We design and supply heavy-duty modular horizontal systems to the U.S. B2B market. Equipped with premium 6061-T6 aluminum panels, certified telescopic post shores, and mechanical quick-release dropheads to reduce slab crew cycle times by up to 50% hook-free.
            </p>

            {/* Quick metrics badges to replace the lost card content in a clean row */}
            <div className="flex flex-wrap gap-3 pt-2 text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
              <div className="flex items-center gap-1.5 bg-zinc-950/80 px-3 py-1.5 rounded-sm border border-zinc-800/65 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                <span>EN-1065 Class D Spec</span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-950/80 px-3 py-1.5 rounded-sm border border-zinc-800/65 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                <span>Adjustable Micro-Thread</span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-950/80 px-3 py-1.5 rounded-sm border border-zinc-800/65 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Fast-Release Strike</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center rounded-xs bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 shadow-md px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-950 transition-all hover:scale-[1.01]"
              >
                <LogoMark className="mr-2.5 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-105" primaryColor="text-zinc-950" accentColor="text-zinc-500" />
                Request P.E. Certified Proposal
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="group inline-flex items-center justify-center rounded-xs border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:bg-zinc-900 transition-all"
              >
                <LogoMark className="mr-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-12" primaryColor="text-white" accentColor="text-zinc-400" />
                Inspect Corporate Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Global certifications bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-zinc-900 bg-[#070708]/95 py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-6 text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
            <span className="flex items-center space-x-2 text-zinc-400 font-bold">
              <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
              <span>ACI 347 compliant slab design</span>
            </span>
            <span className="flex items-center space-x-2 text-zinc-400 font-bold">
              <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
              <span>EN 1065 certified shoring loads</span>
            </span>
            <span className="flex items-center space-x-2 text-zinc-400 font-bold text-center md:text-left">
              <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
              <span>OSHA Subpart Q compliant field tolerances</span>
            </span>
            <span className="flex items-center space-x-2 text-zinc-400 font-bold">
              <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
              <span>Certified AWS Structural Welding</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: Core Concrete Specs Matrix (Premium Re-Design) */}
      <section className="bg-[#0f0f12] py-24 border-b border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl space-y-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">System Engineering</span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              B2B Performance Metrics &amp; Operational Gains
            </h2>
            <p className="text-zinc-400 text-xs sm:text-xs leading-relaxed max-w-2xl font-sans uppercase tracking-wider">
              Designed explicitly to remove typical field delays, heavy crane dependencies, and structural safety liabilities for tier-1 concrete sub-contractors.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-sm border border-zinc-800 bg-[#131317] p-8 space-y-4 hover:border-zinc-700 transition-all group">
              <span className="font-mono text-[10px] text-zinc-400 font-bold block">01 // STRUCTURAL UNIT</span>
              <h3 className="font-sans text-xl font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors">15.5 kg Handset Decks</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Lighter yet stronger. Every 150x75cm aluminum formwork panel can be handled entirely by a single carpenter, eliminating costly crawler crane blockouts.
              </p>
              <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>Core: 6061-T6 Weld</span>
                <span>Max wt: 34 lbs</span>
              </div>
            </div>

            <div className="rounded-sm border border-zinc-800 bg-[#131317] p-8 space-y-4 hover:border-zinc-700 transition-all group">
              <span className="font-mono text-[10px] text-zinc-400 font-bold block">02 // CYCLE OPTIMIZATION</span>
              <h3 className="font-sans text-xl font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors">36-Hour Panel Cycles</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Hammer wedge drophead mechanics allow stripping the structural aluminum frames while leaving shoring props actively loaded under the curing concrete deck.
              </p>
              <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>Release: 60mm Dropped</span>
                <span>Climb rate: 4-5 Days</span>
              </div>
            </div>

            <div className="rounded-sm border border-zinc-800 bg-[#131317] p-8 space-y-4 hover:border-zinc-700 transition-all group">
              <span className="font-mono text-[10px] text-zinc-400 font-bold block">03 // STRUCTURAL SAFETY</span>
              <h3 className="font-sans text-xl font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors">EN 1065 Prop Standard</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Heavy duty outer cores certified to Class D and E profiles. Double clearance features design incorporates a built-in 10cm hand guard to keep personnel safe.
              </p>
              <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>Safe Load: up to 30 kN</span>
                <span>Anti-Slide Pins</span>
              </div>
            </div>

            <div className="rounded-sm border border-zinc-800 bg-[#131317] p-8 space-y-4 hover:border-zinc-700 transition-all group">
              <span className="font-mono text-[10px] text-zinc-400 font-bold block">04 // STAMPED SERVICE</span>
              <h3 className="font-sans text-xl font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors">Licensed P.E. Seals</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                We do not deal in approximations. Every engineered formwork lease layout is fully calculated using modern CAD software and stamp-certified for local building code audits.
              </p>
              <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>Blueprints: PDF/DWG</span>
                <span>Local Seals: 50 States</span>
              </div>
            </div>
          </div>

          {/* Quick link to the newly built calculator */}
          <div className="bg-[#131317] border border-zinc-800 p-6 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-sm bg-zinc-800/80 border border-zinc-700 text-[9px] text-zinc-350 font-mono font-bold uppercase">
                Interactive Engineering Utility
              </span>
              <h4 className="font-sans font-bold text-zinc-100 text-sm md:text-base">
                Interactive Slab Formwork Spacing &amp; Load Calculator
              </h4>
              <p className="text-xs text-zinc-400 leading-normal max-w-2xl font-sans">
                Estimate wet concrete dead loads (PSF), construction live allowance, and telescoping prop grid sizes dynamically with our certified, code-compliant online tool.
              </p>
            </div>
            <Link
              href="/resources/slab-formwork-calculator"
              className="rounded-xs bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 text-zinc-950 font-mono uppercase font-black tracking-widest text-[11px] px-8 py-3.5 shrink-0"
            >
              Open Spacing Calculator
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 3: The Early Stripping Secret & Compressive State Tracker */}
      <section className="bg-[#0b0c0e] text-white py-24 border-b border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#f5bf63] block">Patented Mechanical Release Solutions</span>
              <h2 className="font-sans text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
                The early-stripping drophead mechanics that cut project fleet inventory by 50%.
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                Traditional drop-post setups lock horizontal formwork grids in place for weeks while waiting for fresh pours to attain full curing thresholds. This consumes massive inventories on mega-projects.
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                Slabform structures utilize quick-release hammer-wedge dropheads. Shoring supervisors hit the release locking plate with a regular hammer, dropping panel support points safely down by 60mm while keeping the vertical post shore prop perfectly load-bearing. This allows safe, manual collection of panels for immediate story transfer within 48 hours.
              </p>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-4">
                <div className="border-l-2 border-zinc-400 pl-4 space-y-1">
                  <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase">Maximize Turn Rates</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-semibold">Assemble upper structural decks utilizing identical handset frames from below. Drastically lowers purchase costs.</p>
                </div>
                <div className="border-l-2 border-zinc-400 pl-4 space-y-1">
                  <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase">Minimal Hook Dependence</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-semibold">Panels are manually passed upwards through designated modular drop-wells, bypassing crawler cranes.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:col-span-6 lg:mt-0">
              <div className="rounded-sm border border-zinc-800 bg-[#121215] p-6 lg:p-8 space-y-6">
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase block">SITE CONCRETE STATUS TRACKER</span>
                  <h3 className="font-sans text-base font-bold text-zinc-100 mt-1">Slab Cure State &amp; Stripping Allowance</h3>
                </div>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="p-3 border border-zinc-800 bg-[rgba(255,255,255,0.01)] rounded-sm flex items-start space-x-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-zinc-800 text-zinc-400 text-[10px] font-mono font-bold border border-zinc-700">I</span>
                    <div className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-zinc-200">First 0 - 12 Hours: Fresh Mix</span>
                        <span className="font-mono text-[9px] text-zinc-300 uppercase bg-zinc-800/80 px-1.5 py-0.5 border border-zinc-700 rounded-sm">Fluid Matrix</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-normal">
                        Concrete is highly fluid. Formwork frames and telescopic post shores carry 100% of weight. Absolutely no early adjustments or stripping permitted.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="p-3 border border-zinc-800 bg-[rgba(255,255,255,0.02)] rounded-sm flex items-start space-x-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-zinc-800 text-zinc-400 text-[10px] font-mono font-bold border border-zinc-700">II</span>
                    <div className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-zinc-100">36 - 48 Hours: Wedge Release</span>
                        <span className="font-mono text-[9px] text-emerald-400 uppercase bg-emerald-950/40 px-1.5 py-0.5 border border-emerald-900 rounded-sm font-bold">Strip Panels!</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-normal">
                        Compressive strength crosses 1,500 - 2,000 PSI. Early dropheads are struck, letting the aluminum deck frames lower. Shores remain actively loaded.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="p-3 border border-zinc-800 bg-[rgba(255,255,255,0.01)] rounded-sm flex items-start space-x-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#121215] text-zinc-400 text-[10px] font-mono font-bold border border-zinc-700">III</span>
                    <div className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-zinc-200">7 Days Post-Pour: Primary Curing</span>
                        <span className="font-mono text-[9px] text-zinc-400 uppercase bg-zinc-900 px-1.5 py-0.5 border border-zinc-800 rounded-sm">3,000 PSI Cured</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-normal">
                        Slab approaches 75% of designated ultimate strength. Upper decks are poured while lower properties remain under auxiliary shoring control.
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="p-3 border border-zinc-800 bg-[rgba(255,255,255,0.01)] rounded-sm flex items-start space-x-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#121215] text-zinc-400 text-[10px] font-mono font-bold border border-zinc-700">IV</span>
                    <div className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-zinc-200">28 Days Post-Pour: Target Strength</span>
                        <span className="font-mono text-[9px] text-zinc-400 uppercase bg-zinc-900 px-1.5 py-0.5 border border-zinc-800 rounded-sm">4,000+ PSI Reach</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-normal">
                        Decks achieve peak structural calculations. Adjustable vertical post props can be safely packed, loaded, and prepared for dispatch.
                      </p>
                    </div>
                  </div>

                </div>

                <div className="pt-2">
                  <Link
                    href="/compare/drophead-vs-fixed-head-systems"
                    className="block text-center rounded-xs bg-[#1a1a20] py-3 text-xs font-bold uppercase tracking-widest text-[#f5bf63] hover:bg-zinc-800 transition-colors border border-zinc-800"
                  >
                    Compare Drophead vs Fixed Systems
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: System Directory Showcase (B2B Product Range Cards) */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b border-zinc-900 pb-6 mb-4">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">SYSTEM SHOWCASE</span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white mt-1">Modular B2B Slabforming Solutions</h2>
          </div>
          <Link href="/products" className="mt-4 md:mt-0 text-xs font-bold text-zinc-400 hover:text-zinc-300 flex items-center group uppercase tracking-widest">
            Inspect Full Component Matrix <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          
          <div className="rounded-sm border border-zinc-800 bg-[#121215] overflow-hidden flex flex-col justify-between p-4.5 space-y-4">
            <div className="space-y-3">
              <div className="relative h-44 rounded-xs overflow-hidden border border-zinc-800 bg-[#1e1e24] group">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® GENUINE</span>
                </div>
                <Image
                  src="/panel_product_detail.jpg"
                  alt="Precision handset slab formwork panel product components showing extruded outer frames"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="font-sans text-lg font-bold text-zinc-100">Handset Panels</h3>
                <span className="font-mono text-[9px] text-zinc-300 uppercase bg-zinc-800/80 px-1.5 py-0.5 border border-zinc-700 rounded-sm font-bold">Premium 6061-T6</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Extruded aluminum framing structures engineered with precision cross-members and integrated continuous edge grooves. Includes heavy phenolic sheet layers to ensure smooth concrete surfaces.
              </p>
            </div>
            <div className="pt-4 border-t border-zinc-850 flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">Item ID: AL-1575</span>
              <Link href="/products/aluminum-slab-formwork-panels" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-300 inline-flex items-center">
                Detail View <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-sm border border-zinc-800 bg-[#121215] overflow-hidden flex flex-col justify-between p-4.5 space-y-4">
            <div className="space-y-3">
              <div className="relative h-44 rounded-xs overflow-hidden border border-zinc-800 bg-[#1e1e24] group">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® GENUINE</span>
                </div>
                <Image
                  src="/shoring_prop.jpg"
                  alt="Certified telescopic steel props with precision adjusting pin systems"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="font-sans text-lg font-bold text-zinc-100">Post Shores</h3>
                <span className="font-mono text-[9px] text-zinc-300 uppercase bg-zinc-800/80 px-1.5 py-0.5 border border-zinc-700 rounded-sm font-bold">EN 1065 D</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans font-normal">
                Adjustable telescoping heavy-duty props constructed from structural grade steel. Delivers reliable, certified safety margins to carry standard 8-inch, 12-inch, and thick 24-inch concrete podium decks safely.
              </p>
            </div>
            <div className="pt-4 border-t border-zinc-850 flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">Item ID: DP-350S</span>
              <Link href="/products/shoring-props" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-300 inline-flex items-center">
                Detail View <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-sm border border-zinc-800 bg-[#121215] overflow-hidden flex flex-col justify-between p-4.5 space-y-4">
            <div className="space-y-3">
              <div className="relative h-44 rounded-xs overflow-hidden border border-zinc-800 bg-[#1e1e24] group">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® GENUINE</span>
                </div>
                <Image
                  src="/drophead_detail.jpg"
                  alt="Close-up of Slabform fast release early stripping drophead component showing secure dual support pins"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover pb-0.5 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="font-sans text-lg font-bold text-zinc-100">Dropheads</h3>
                <span className="font-mono text-[9px] text-zinc-300 uppercase bg-zinc-800/80 px-1.5 py-0.5 border border-zinc-700 rounded-sm font-bold">Stripping Wedge</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans font-normal font-semibold">
                Quick-release strike units. Formwork frames drop smoothly with a simple hammer-blow on the heavy-gauge release plate, keeping structural shores load-bearing underneath curing elements.
              </p>
            </div>
            <div className="pt-4 border-t border-zinc-850 flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">Item ID: DH-60MR</span>
              <Link href="/products/dropheads-and-prop-heads" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-300 inline-flex items-center">
                Detail View <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: Formwork Procurement Comparison Matrix - Massive B2B Trust */}
      <section className="bg-[#0b0b0d] py-24 border-y border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Methodology Analysis</span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white mb-1.5">
              Slabform Modular vs. Traditional Wood Framing
            </h2>
            <p className="text-xs sm:text-xs text-zinc-400 leading-relaxed font-sans uppercase tracking-wider">
              Review how modern, engineered metal formwork assemblies compare alongside archaic on-site wood carpentry layouts.
            </p>
          </div>

          <div className="overflow-x-auto border border-zinc-800 rounded-sm bg-[#0e0e11]">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#121215]/80 font-mono text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
                  <th className="p-4 md:p-5 font-bold">Metric</th>
                  <th className="p-4 md:p-5 font-bold text-zinc-300 font-bold">Slabform Modular System</th>
                  <th className="p-4 md:p-5 font-bold">Traditional Jobsite Timber Framing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850 leading-relaxed text-zinc-300 font-semibold">
                <tr>
                  <td className="p-4 md:p-5 font-bold text-zinc-200">Assembly Velocity Rate</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-bold font-mono">0.15 hours / square meter</td>
                  <td className="p-4 md:p-5 text-zinc-500 font-normal">0.45 - 0.60 hours / square meter</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-5 font-bold text-zinc-200">Reusability Life Index</td>
                  <td className="p-4 md:p-5 text-zinc-300 font-bold font-mono">Up to 300+ pours (6061-T6 Weld cores)</td>
                  <td className="p-4 md:p-5 text-zinc-500 font-normal">2 - 5 pours max (high wood split rates)</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-5 font-bold text-zinc-200">Early Deck Stripping Support</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>Active (via dropped stripping wedges)</span>
                  </td>
                  <td className="p-4 md:p-5 text-zinc-500 font-normal">None (forced to hold loads for 14+ days)</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-5 font-bold text-zinc-200">Typical Crew Requirement</td>
                  <td className="p-4 md:p-5 text-zinc-200 font-mono font-bold">2 - 3 carpenters total</td>
                  <td className="p-4 md:p-5 text-zinc-500 font-normal">6 - 8 skilled carpenters needed</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-5 font-bold text-zinc-200">On-Site Waste Footprint</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-bold font-mono">0.5% (Full metal layout recovery)</td>
                  <td className="p-4 md:p-5 text-zinc-500 font-normal">12% - 15% (Timber cuts discard)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 6: Commercial Project Case Studies */}
      <section className="bg-[#0a0a0c] py-24 border-b border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">Active USA Projects</span>
              <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white mt-1">Slabform Deployment Logs</h2>
            </div>
            <p className="mt-2 md:mt-0 text-xs sm:text-xs text-zinc-400 max-w-md font-sans leading-normal">
              Shoring subcontractors across North America deploy Slabform handset profiles to achieve safe, accelerated building handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            
            <div className="group rounded-sm border border-zinc-800 bg-[#101013] overflow-hidden p-5 space-y-4 hover:border-zinc-700 transition-all">
              <div className="relative h-48 rounded-xs overflow-hidden border border-zinc-800 bg-zinc-900">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® CASE</span>
                </div>
                <Image
                  src="/construction_climb.jpg"
                  alt="High rise building with active Slabform concrete frames on upper deck"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  <span>Commercial Sector</span>
                  <span className="text-zinc-400 font-bold">120K SQ. FT.</span>
                </div>
                <h3 className="font-sans text-base font-bold text-zinc-100">The Heights Plaza &mdash; Denver, CO</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Concrete shoring subcontractors cut crew requirements down to just 3 carpenters and successfully completed 4-day structural story climbers without heavy hook crane blockages.
                </p>
              </div>
            </div>

            <div className="group rounded-sm border border-zinc-800 bg-[#101013] overflow-hidden p-5 space-y-4 hover:border-zinc-700 transition-all">
              <div className="relative h-48 rounded-xs overflow-hidden border border-zinc-800 bg-zinc-900">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® CASE</span>
                </div>
                <Image
                  src="/parking_shoring.jpg"
                  alt="Parking garage deck installation with systematic steel post shoring layout"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  <span>Infrastructure</span>
                  <span className="text-zinc-400 font-bold">85K SQ. FT.</span>
                </div>
                <h3 className="font-sans text-base font-bold text-zinc-100">Airport PT Parking &mdash; Austin, TX</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Adjusted shoring grids carries thick post-tensioned slab models. Integrated Class D post shores delivered 100% flat ceiling lines down below on the sloped entries.
                </p>
              </div>
            </div>

            <div className="group rounded-sm border border-zinc-800 bg-[#101013] overflow-hidden p-5 space-y-4 hover:border-zinc-750 transition-all">
              <div className="relative h-48 rounded-xs overflow-hidden border border-zinc-800 bg-zinc-900">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM® CASE</span>
                </div>
                <Image
                  src="/industrial_floor.jpg"
                  alt="Highly flat polished industrial concrete floor with steel joints"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  <span>Logistics Deck</span>
                  <span className="text-zinc-400 font-bold">150K SQ. FT.</span>
                </div>
                <h3 className="font-sans text-base font-bold text-zinc-100">Apex Terminal &mdash; Savannah, GA</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Heavy logistics deck engineered with continuous alignment ledger frames. Supported heavy laser screed machinery loads across thick structural pour lines without joint defects.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: Engineering Estimation & CAD Support Callout */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center bg-[#131317] border border-zinc-800 rounded-sm p-8 md:p-14 shadow-2xl relative overflow-hidden font-semibold">
          {/* Subtle architectural background detail */}
          <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,rgba(160,160,160,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(160,160,160,0.15)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

          <div className="lg:col-span-7 space-y-6 relative z-10 text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-black block">National Estimation Desk</span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
              Get an accurate P.E. stamped shoring plan for your next pour.
            </h2>
            <p className="text-zinc-400 text-xs sm:text-xs leading-relaxed font-sans font-semibold uppercase tracking-wider">
              Provide us your project-specific structural floor layouts. Our registered engineering technicians will analyze your deck load metrics, verify required post shore prop coordinates, and generate a complete, bill-of-materials outline.
            </p>
            
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start space-x-3 text-xs text-zinc-400">
                <span className="h-5 w-5 shrink-0 rounded-xs bg-zinc-800 text-zinc-300 font-mono font-bold flex items-center justify-center text-[10px] border border-zinc-700">1</span>
                <span><strong>Architectural Review</strong> &bull; Mail your .pdf blueprints or .dwg files directly to our estimation team on the request page.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-zinc-400">
                <span className="h-5 w-5 shrink-0 rounded-xs bg-zinc-800 text-zinc-300 font-mono font-bold flex items-center justify-center text-[10px] border border-zinc-700">2</span>
                <span><strong>Load Sizing Checks</strong> &bull; Computing real dead-weight pressures and OSHA worker live weight multipliers.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-zinc-400 justify-start">
                <span className="h-5 w-5 shrink-0 rounded-xs bg-zinc-800 text-zinc-300 font-mono font-bold flex items-center justify-center text-[10px] border border-zinc-700">3</span>
                <span><strong>Certified Deliverable dispatch</strong> &bull; Receive precise itemized lists including aluminum handset panels counts, weight outlines, and rental logistics budgets.</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center justify-center rounded-xs bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 text-zinc-950 transition-colors font-mono uppercase font-black tracking-widest text-[11px] px-8 py-4 shadow-md text-center font-bold"
              >
                Go to Quote Desk
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/resources/slab-formwork-calculator"
                className="inline-flex items-center justify-center rounded-xs border border-zinc-800 bg-[#1e1e24] hover:bg-zinc-805 text-zinc-200 transition-colors font-mono uppercase font-bold tracking-widest text-[11px] px-8 py-4 text-center font-bold"
              >
                Estimate Stress Limits
              </Link>
            </div>
          </div>

          <div className="mt-12 lg:col-span-5 lg:mt-0 relative z-10">
            <div className="relative mx-auto max-w-sm rounded-sm overflow-hidden border border-zinc-800 bg-[#17171c] p-5 shadow-2xl">
              <div className="flex justify-between items-center mb-2 text-[9px] font-mono text-zinc-500 tracking-widest">
                <span>Certified Layout Plan</span>
                <span>VERIFIED</span>
              </div>
              <div className="relative h-48 rounded-xs overflow-hidden border border-zinc-800 mb-4 bg-zinc-900">
                <Image
                  src="/panel_product_detail.jpg"
                  alt="Floor engineering layout detailing panels and safety shore prop coordinates"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover rounded-xs"
                />
              </div>
              <strong className="text-xs text-zinc-100 block font-sans font-bold">Itemized Material Outline Specs</strong>
              <p className="text-[10px] text-zinc-400 leading-normal mt-1">
                Every layout is shipped with structural wind stability factors, support points map, early release timing, and total shipping payload calculations.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
