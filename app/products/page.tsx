import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Drill, Shield, Cpu, Minimize, Anchor, HardHat } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import { LogoMark, SlabformBlueprint } from '@/components/Logo';

export const metadata: Metadata = {
  title: PAGES_DB['products'].title,
  description: PAGES_DB['products'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/products',
  },
};

const PRODUCT_CARDS = [
  {
    name: 'Aluminum Slab Formwork Panels',
    slug: 'aluminum-slab-formwork-panels',
    desc: 'Lightweight handset panel systems engineered for high-cycle horizontal concrete forming without cranes.',
    icon: Drill,
  },
  {
    name: 'Slab Formwork Beams',
    slug: 'slab-formwork-beams',
    desc: 'Heavy-bending aluminum and wood-composite H20 beams configured for flexible horizontal deck layout structures.',
    icon: Anchor,
  },
  {
    name: 'Dropheads & Prop Heads',
    slug: 'dropheads-and-prop-heads',
    desc: 'The quick-release drophead mechanisms that allow horizontal panels to be cycled safely while shoring stays in place.',
    icon: Cpu,
  },
  {
    name: 'Shoring Props',
    slug: 'shoring-props',
    desc: 'Certified telescopic props in steel and aluminum, conforming to EN 1065 Class D/E loading profiles.',
    icon: Minimize,
  },
  {
    name: 'Edge Protection Systems',
    slug: 'edge-protection-systems',
    desc: 'EN 13374 Class A compliant perimeter edge clamps, guardrail posts, and protective steel mesh barriers.',
    icon: Shield,
  },
  {
    name: 'Wall Accessories',
    slug: 'column-and-wall-formwork-accessories',
    desc: 'Connectors, column wrap clamps, and alignment alignment jacks that interface vertical forms with concrete slabs.',
    icon: HardHat,
  },
  {
    name: 'Ties & Hardware',
    slug: 'formwork-ties-and-hardware',
    desc: 'High-tensile Dywidag tie bars, cast-iron wing nuts, water stops, and cast-in anchoring fixtures.',
    icon: Drill,
  },
];

export default function ProductsHubPage() {
  const page = PAGES_DB['products'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20 relative overflow-hidden">
      {/* Brand Blueprint Watermarks */}
      <SlabformBlueprint className="absolute right-10 top-20 w-[450px] h-[450px] opacity-[0.02] text-zinc-900 pointer-events-none z-0" />
      <SlabformBlueprint className="absolute -left-20 bottom-10 w-[500px] h-[500px] opacity-[0.015] text-zinc-900 pointer-events-none z-0 rotate-12" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Intro header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-zinc-200 p-6 md:p-8 rounded-sm shadow-xs">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">System Catalog</span>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              {page.h1}
            </h1>
            <p className="text-zinc-600 text-sm leading-relaxed font-semibold">
              {page.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 rounded-sm overflow-hidden border border-zinc-200 bg-zinc-50 relative h-40 group">
            {/* Floating Genuine Stamp Over Photo Frame */}
            <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
              <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
              <span>SLABFORM® GENUINE</span>
            </div>
            <Image
              src="/panel_product_detail.jpg"
              alt="Modular handset slab formwork panel components showing anodized precision frames"
              referrerPolicy="no-referrer"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Dynamic products list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_CARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-sm border border-zinc-200 bg-white p-6 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-100 border border-zinc-200 text-zinc-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-sans text-base font-bold text-zinc-900">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={`/products/${item.slug}`}
                    className="inline-flex items-center text-xs font-bold text-zinc-900 hover:text-zinc-600 uppercase tracking-wider"
                  >
                    Inspect Specifications &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical System Showroom (high quality imagery loaded with structured semantic metadata) */}
        <div className="bg-white border border-zinc-200 rounded-sm p-6 md:p-8 space-y-6 shadow-xs">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Slabform Gallery & Specs</span>
            <h2 className="font-sans text-xl font-bold text-zinc-900 mt-1">Shoring Components & Jobsite Assemblies</h2>
            <p className="text-xs text-zinc-500 mt-1">Inspect our premium grade aluminum form work panels and heavy-duty adjustable post shores in detail.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <figure className="border border-zinc-150 rounded-sm overflow-hidden bg-zinc-50 p-3 group">
              <div className="relative h-44 rounded-sm overflow-hidden border border-zinc-200">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM®</span>
                </div>
                <Image
                  src="/drophead_detail.jpg"
                  alt="Close-up photograph of Slabform fast release early stripping drophead component showing secure dual support pins"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5">
                <strong className="text-xs text-zinc-900 block font-sans">Quick Release Strip Drophead</strong>
                <p className="text-[10px] text-zinc-500 leading-normal mt-1">Mechanically allows frames to drop 60mm with a single blow while shoring post remains locked under stress.</p>
              </figcaption>
            </figure>

            <figure className="border border-zinc-150 rounded-sm overflow-hidden bg-zinc-50 p-3 group">
              <div className="relative h-44 rounded-sm overflow-hidden border border-zinc-200">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM®</span>
                </div>
                <Image
                  src="/shoring_prop.jpg"
                  alt="Galvanized steel telescopic shoring prop with self cleaning thread design, rated to European EN 1065 compliance metrics"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5">
                <strong className="text-xs text-zinc-900 block font-sans">EN 1065 Class D/E Post Shore</strong>
                <p className="text-[10px] text-zinc-500 leading-normal mt-1">Supplied with hot-dip galvanized finish and anti-drop features to guarantee worker security.</p>
              </figcaption>
            </figure>

            <figure className="border border-zinc-150 rounded-sm overflow-hidden bg-zinc-50 p-3 group">
              <div className="relative h-44 rounded-sm overflow-hidden border border-zinc-200">
                {/* Floating Genuine Stamp Over Photo Frame */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 rounded-[2px] bg-zinc-950/90 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-300 border border-zinc-800 backdrop-blur-md">
                  <LogoMark className="h-3 w-3" primaryColor="text-white" accentColor="text-zinc-400" />
                  <span>SLABFORM®</span>
                </div>
                <Image
                  src="/parking_shoring.jpg"
                  alt="Slabform heavy-duty horizontal deck formwork panel arrays assembled across a wide industrial parking garage concrete pour grid"
                  referrerPolicy="no-referrer"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5">
                <strong className="text-xs text-zinc-900 block font-sans">Wide Grid Commercial Assembly</strong>
                <p className="text-[10px] text-zinc-500 leading-normal mt-1">Configured for standard 8-inch deck layouts. Standardize form operations with flat, rigid plywood matrices.</p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Layout guideline */}
        {page.sections[1] && (
          <div className="bg-white border border-zinc-200 rounded-sm p-6 md:p-8 space-y-4 shadow-xs">
            <h2 className="font-sans text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-2">
              {page.sections[1].heading}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {page.sections[1].text}
            </p>

            {page.sections[1].table && (
              <div className="overflow-x-auto border border-zinc-200 rounded-sm">
                <table className="min-w-full divide-y divide-zinc-200 text-left text-xs text-zinc-500">
                  <thead className="bg-zinc-50 text-zinc-700 font-mono text-[10px] uppercase tracking-wider">
                    <tr>
                      {page.sections[1].table.headers.map((h, idz) => (
                        <th key={idz} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white font-medium text-zinc-600">
                    {page.sections[1].table.rows.map((row, idz) => (
                      <tr key={idz} className="hover:bg-zinc-50/50 transition-colors">
                        {row.map((cell, idw) => (
                          <td key={idw} className="px-4 py-3 border-r border-zinc-100 last:border-0">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
