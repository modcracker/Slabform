import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Drill, ShieldCheck, Landmark, Globe, Hammer } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';

export const metadata: Metadata = {
  title: PAGES_DB['use-cases'].title,
  description: PAGES_DB['use-cases'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/use-cases',
  },
};

const SECTOR_CARDS = [
  {
    name: 'Residential Slab Construction',
    slug: 'residential-slab-construction',
    desc: 'Bypassing climbing crane allocation with lightweight handset systems engineered for multi-family wood assemblies.',
    icon: HomeIcon,
  },
  {
    name: 'High-Rise Floor Slabs',
    slug: 'high-rise-floor-slabs',
    desc: 'Releasing forming panels 36 hours post-pour using quick-release dropheads to maintain 5-day cycle climates.',
    icon: Landmark,
  },
  {
    name: 'Parking Structures',
    slug: 'parking-structures',
    desc: 'Dense shoring patterns designed to carry thick post-tensioned slabs and remain structurally plumb on sloaped entry ramps.',
    icon: Globe,
  },
  {
    name: 'Industrial & Warehouse Floors',
    slug: 'industrial-and-warehouse-floors',
    desc: 'Formwork bulkheading designed to sustain laser screed wheel friction and deliver excellent joint flat surfaces (Ff/Fl).',
    icon: ShieldCheck,
  },
  {
    name: 'Tilt-Up Construction',
    slug: 'tilt-up-construction',
    desc: 'High-rigidity flat steel forms and magnetic anchoring adapters to cast pristine wall panel perimeters.',
    icon: Hammer,
  },
];

function HomeIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export default function UseCasesHubPage() {
  const page = PAGES_DB['use-cases'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header section */}
        <div className="max-w-3xl">
          <span className="font-mono text-[9px] uppercase tracking-widest text-amber-600 block">Slabform Sector Manuals</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-zinc-650 text-sm leading-relaxed font-semibold">
            {page.subtitle}
          </p>
        </div>

        {/* Use Case Directories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTOR_CARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-sm border border-zinc-200 bg-white p-6 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-900 text-amber-500">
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
                    href={`/use-cases/${item.slug}`}
                    className="inline-flex items-center text-xs font-bold text-zinc-900 hover:text-amber-600 uppercase tracking-wider"
                  >
                    View Sector Specifications &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <div className="bg-white border border-zinc-200 p-6 rounded-sm text-center">
          <h2 className="font-sans text-base font-bold text-zinc-900">Specific Solutions for Specific Structural Demands</h2>
          <p className="text-xs text-zinc-500 mt-1 max-w-xl mx-auto leading-relaxed">
            Every concrete building sector dictates distinct safety parameters, cure cycles, and hydrostatic dead loads. We configure our fleet
            packages tailored exactly to those specs.
          </p>
        </div>

      </div>
    </div>
  );
}
