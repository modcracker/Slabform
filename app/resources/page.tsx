import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, FileText, CheckSquare, BarChart, Clock, AlertOctagon, ShieldAlert, Calculator } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';

export const metadata: Metadata = {
  title: PAGES_DB['resources'].title,
  description: PAGES_DB['resources'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/resources',
  },
};

const RESOURCE_CARDS = [
  {
    name: 'Slab Formwork Spacing Calculator',
    slug: 'slab-formwork-calculator',
    desc: 'Compute concrete dead loads, EN 1065 prop capacities, max spacing grid sizes, and takeoff quantities interactively.',
    icon: Calculator,
  },
  {
    name: 'Glossary of Slab Formwork Terms',
    slug: 'glossary-of-slab-formwork-terms',
    desc: 'The ultimate industry standard dictionary defining over 40+ crucial structural shoring, drophead, and concrete terms.',
    icon: BookOpen,
  },
  {
    name: 'Slab Formwork Safety Checklist',
    slug: 'slab-formwork-safety-checklist',
    desc: 'An interactive digital safety audit sheet with real-time progress indicators, perfect for concrete superintendents during walks.',
    icon: CheckSquare,
  },
  {
    name: 'Understanding Slab Load Classes',
    slug: 'understanding-slab-load-classes',
    desc: 'The mathematics of concrete dead loads, hydrostatic surcharges, pumping multipliers, and prop spacing margins.',
    icon: BarChart,
  },
  {
    name: 'Concrete Cure Time & Formwork Removal',
    slug: 'concrete-cure-time-and-formwork-removal',
    desc: 'Calculate precise cylinder strength compress timings and maturity sensor thresholds prior to early panel stripping.',
    icon: Clock,
  },
  {
    name: 'Formwork Cycle Time & Productivity',
    slug: 'formwork-cycle-time-and-productivity',
    desc: 'How to structure rapid progressive climbs to targets 5-day cycle rates on high-rise residential projects.',
    icon: FileText,
  },
  {
    name: 'Common Slab Formwork Mistakes',
    slug: 'common-slab-formwork-mistakes',
    desc: 'An engineering overview detailing common failure nodes seen in the field, such as un-plumb shores or poor mudsills.',
    icon: AlertOctagon,
  },
  {
    name: 'OSHA Formwork Compliance Basics',
    slug: 'osha-formwork-compliance-basics',
    desc: 'An executive structural overview of the essential Part 1926 Subpart Q concrete shoring and guarding regulations.',
    icon: ShieldAlert,
  },
];

const DECISION_CARDS = [
  {
    name: 'Aluminum vs Steel Slab Formwork',
    href: '/compare/aluminum-vs-steel-slab-formwork',
    desc: 'An engineering-first material comparison of weight profiles, bending moment limits, and handling speed savings.'
  },
  {
    name: 'Rental vs Purchase Formwork',
    href: '/compare/rental-vs-purchase-formwork',
    desc: 'A calculated business guide modeling equipment utilization rates, upfront CAPEX margins, and operating tax writeoffs.'
  },
  {
    name: 'Early Stripping Dropheads vs Fixed Heads',
    href: '/compare/drophead-vs-fixed-head-systems',
    desc: 'How releasing your panels in 36 hours while keeping shoring props loaded halves your total fleet asset requirements.'
  },
  {
    name: 'How to Choose a Slab Formwork System',
    href: '/guides/how-to-choose-a-slab-formwork-system',
    desc: 'A step-by-step quantitative protocol to size shoring equipment based on height, crane capacity, and concrete load.'
  }
];

export default function ResourcesHubPage() {
  const page = PAGES_DB['resources'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-zinc-200 p-6 md:p-8 rounded-sm shadow-xs mb-8">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Slabform technical library</span>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              {page.h1}
            </h1>
            <p className="text-zinc-650 text-sm leading-relaxed font-semibold">
              {page.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 rounded-sm overflow-hidden border border-zinc-200 bg-zinc-50 relative h-44">
            <Image
              src="/safety_inspection.jpg"
              alt="Concrete supervisor with laser align tool inspecting horizontal leveling metrics on slabform framing"
              referrerPolicy="no-referrer"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 right-2 bg-zinc-200 text-zinc-900 font-mono font-bold text-[8px] tracking-wide px-2 py-0.5 border border-zinc-350 rounded-xs uppercase z-10">
              Field Certified
            </div>
          </div>
        </div>

        {/* Section 1: Core Guides */}
        <div className="space-y-6">
          <h2 className="font-mono text-[10px] uppercase tracking-widest font-bold text-zinc-400 border-b border-zinc-200 pb-2">
            01 / Primary Topical Authority Resources
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCE_CARDS.map((item, idx) => {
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
                    <p className="mt-2 text-xs text-zinc-500 leading-relaxed font-semibold">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={`/resources/${item.slug}`}
                      className="inline-flex items-center text-xs font-bold text-zinc-900 hover:text-zinc-600 uppercase tracking-wider"
                    >
                      Read full study guide &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Decision Comparisons */}
        <div className="space-y-6 bg-zinc-900 text-white p-6 md:p-10 rounded-sm">
          <h2 className="font-mono text-[10px] uppercase tracking-widest font-bold text-zinc-400 border-b border-zinc-800 pb-2">
            02 / Decision Guides & Material Comparisons
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DECISION_CARDS.map((item, idx) => (
              <div
                key={idx}
                className="border border-zinc-800 bg-zinc-950 p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-sans text-base font-bold text-zinc-150">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-xs font-bold text-zinc-300 hover:text-zinc-400 uppercase tracking-wider"
                  >
                    Launch analytical comparison &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
