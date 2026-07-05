import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, PlaneTakeoff, Clock, CheckCircle } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';

export const metadata: Metadata = {
  title: PAGES_DB['coverage-area'].title,
  description: PAGES_DB['coverage-area'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/coverage-area',
  },
};

const HUBS = [
  {
    region: 'Northeast Logistics Hub',
    city: 'Harrisburg, PA',
    states: 'PA, NY, NJ, MD, DE, DC, New England',
    speed: '1-2 Days Transit',
    desc: 'Houses major inventory of lightweight EN 1065 certified Class D steel props and handset aluminum panels. Serves infrastructure and multi-family structures.'
  },
  {
    region: 'Southeast Logistics Hub',
    city: 'Atlanta, GA',
    states: 'GA, FL, AL, NC, SC, TN, MS',
    speed: '1-2 Days Transit',
    desc: 'Specialized in high-volume high-rise climb shoring systems. Ships quick-release dropheads and heavy vertical tower props.'
  },
  {
    region: 'Gulf Coast & Central Hub',
    city: 'Houston, TX',
    states: 'TX, OK, LA, AR, NM, CO',
    speed: '1-2 Days Transit',
    desc: 'Configured for heavy industrial warehouse decks, sloped multi-story carparks, and deep commercial foundations.'
  },
  {
    region: 'Western National Hub',
    city: 'Sacramento, CA',
    states: 'CA, NV, AZ, OR, WA, UT',
    speed: '2-3 Days Transit',
    desc: 'Full CAD design team on-station. Supplies high-repetition residential deck frames meeting strict seismic and CAL-OSHA criteria.'
  },
];

export default function CoverageAreaPage() {
  const page = PAGES_DB['coverage-area'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Intro */}
        <div className="max-w-3xl">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">USA Supply Chain</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-zinc-655 text-sm leading-relaxed font-semibold">
            {page.subtitle}
          </p>
        </div>

        {/* Dynamic region cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HUBS.map((hub, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-zinc-200 bg-white p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-100 border border-zinc-200 text-zinc-600 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded-sm">
                    {hub.speed}
                  </span>
                </div>
                
                <h3 className="mt-4 font-sans text-lg font-bold text-zinc-900">
                  {hub.region}
                </h3>
                <p className="font-semibold text-xs text-zinc-400 mt-0.5">
                  Base Facility: {hub.city}
                </p>
                <p className="mt-3 text-xs text-zinc-600 leading-relaxed">
                  {hub.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-zinc-500">Service Coverage:</span>
                <span className="font-mono text-zinc-900 font-bold">{hub.states}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Details Section */}
        {page.sections.map((section, idx) => (
          <div key={idx} className="bg-white border border-zinc-200 rounded-sm p-6 md:p-8 space-y-4 shadow-xs">
            <h2 className="font-sans text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-2">
              {section.heading}
            </h2>
            <p className="text-sm text-zinc-605 leading-relaxed">
              {section.text}
            </p>

            {section.list && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {section.list.map((item, idy) => (
                  <li key={idy} className="flex items-start text-xs text-zinc-600">
                    <CheckCircle className="h-4 w-4 text-zinc-500 shrink-0 mr-2 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Contact panel */}
        <div className="bg-zinc-900 text-white p-8 rounded-sm lg:grid lg:grid-cols-12 lg:gap-8 items-center border border-zinc-850">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">REQUEST ARRIVAL ESTIMATE</span>
            <h3 className="font-sans text-2xl font-bold text-zinc-100">Need immediate dispatch to your jobsite?</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We coordinate flatbeds out of all facilities within 24 hours of CAD layout seal approvals.
              Protecting your jobsite calendar is our primary logistical goal.
            </p>
          </div>
          <div className="mt-6 lg:mt-0 lg:col-span-6">
            <div className="bg-zinc-950 p-4 rounded-sm border border-zinc-800">
              <MathGateEmailReveal />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
