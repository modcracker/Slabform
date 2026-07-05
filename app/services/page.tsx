import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Drill, Shield, Cpu, Minimize, ClipboardCheck } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';

export const metadata: Metadata = {
  title: PAGES_DB['services'].title,
  description: PAGES_DB['services'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/services',
  },
};

const SERVICE_CARDS = [
  {
    name: 'Formwork Rental',
    slug: 'formwork-rental',
    desc: 'Leasing programs for lightweight modular panel systems and hydraulic shoring columns to optimize CAPEX.',
    icon: Minimize,
  },
  {
    name: 'Formwork Sales',
    slug: 'formwork-sales',
    desc: 'Secure permanent corporate inventory direct from factories, complete with custom safety powder coating.',
    icon: ClipboardCheck,
  },
  {
    name: 'Engineering & Pour Design',
    slug: 'engineering-and-pour-design',
    desc: 'Get AutoCAD / Revit shoring laydowns and load analyses certified by licensed Professional Engineers (P.E.).',
    icon: Cpu,
  },
  {
    name: 'Onsite Installation Support',
    slug: 'onsite-installation-support',
    desc: 'Field superintendents coordinating crew walkthroughs, safety checklists, and Toolbox talks under OSHA Subpart Q.',
    icon: Drill,
  },
  {
    name: 'Refurbishment & Reconditioning',
    slug: 'maintenance-and-inspection',
    desc: 'Hydraulic frame straightening, high pressure washing, weld certify testing, and re-plying for owned fleets.',
    icon: Shield,
  },
];

export default function ServicesHubPage() {
  const page = PAGES_DB['services'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header intro */}
        <div className="max-w-3xl">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Slabform Services Hub</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-zinc-650 text-sm leading-relaxed font-semibold">
            {page.subtitle}
          </p>
        </div>

        {/* Services mapping */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-sm border border-zinc-200 bg-white p-6 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-100 border border-zinc-200 text-zinc-650">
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
                    href={`/services/${item.slug}`}
                    className="inline-flex items-center text-xs font-bold text-zinc-900 hover:text-zinc-600 uppercase tracking-wider"
                  >
                    Explore Service Solutions &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering and Quality Visuals Section (at least 2 images loaded with semantic alt/meta tags) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-6">
          <figure className="group rounded-sm border border-zinc-200 bg-white overflow-hidden p-4 shadow-xs">
            <div className="relative overflow-hidden rounded-sm bg-zinc-50 border border-zinc-150 h-56">
              <Image
                src="/safety_inspection.jpg"
                alt="Expert construction safety supervisor performing an inspection on the layout level of slabform modular shoring props and frames"
                referrerPolicy="no-referrer"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <figcaption className="mt-3">
              <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 block">Rigorous Safety Checks</span>
              <strong className="text-xs text-zinc-900 block mt-0.5">PE-Certified Inspection Standards</strong>
              <p className="text-[11px] text-zinc-550 leading-normal mt-1">Our on-site field team checks shoring prop extension limits, ledger lengths, and drophead locking plates before starting the pour cycle.</p>
            </figcaption>
          </figure>

          <figure className="group rounded-sm border border-zinc-200 bg-white overflow-hidden p-4 shadow-xs">
            <div className="relative overflow-hidden rounded-sm bg-zinc-50 border border-zinc-150 h-56">
              <Image
                src="/slab_engineering.jpg"
                alt="Architects office desk showing interactive 3D CAD slab shoring models and blueprint layouts for concrete slabform configurations"
                referrerPolicy="no-referrer"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <figcaption className="mt-3">
              <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 block">3D Modeling & Stress Checks</span>
              <strong className="text-xs text-zinc-900 block mt-0.5">Custom CAD Laydown Proposals</strong>
              <p className="text-[11px] text-zinc-550 leading-normal mt-1">Send us your floor layouts in PDF or DWG. Engineers verify dead weights and live construction loads to deliver itemized prop coordinates.</p>
            </figcaption>
          </figure>
        </div>

        {/* Operational statement */}
        <div className="bg-white border border-zinc-200 p-6 rounded-sm text-center">
          <h2 className="font-sans text-base font-bold text-zinc-900">Engineering-First Construction Logistics</h2>
          <p className="text-xs text-zinc-500 mt-1 max-w-xl mx-auto leading-relaxed">
            We provide peer review support for custom high-rise and apartment layouts, ensuring safety parameters meet structural expectations.
          </p>
          <div className="mt-4">
            <Link href="/get-a-quote" className="rounded-sm bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 shadow-xs text-zinc-950 text-xs px-4 py-2.5 font-bold uppercase tracking-wider transition-all">
              Request Layout Partnership
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
