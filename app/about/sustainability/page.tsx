import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';

export const metadata: Metadata = {
  title: PAGES_DB['about/sustainability'].title,
  description: PAGES_DB['about/sustainability'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/about/sustainability',
  },
};

export default function SustainabilityPage() {
  const page = PAGES_DB['about/sustainability'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-600 block">Environmental Lifecycle Ledger</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                {page.h1}
              </h1>
              <p className="mt-4 text-zinc-650 text-sm leading-relaxed border-l-4 border-zinc-900 pl-4 bg-zinc-50 py-3 rounded-r-xs">
                {page.subtitle}
              </p>
            </div>

            <div className="border-t border-zinc-100 pt-8 space-y-8">
              {page.sections.map((section, idx) => (
                <div key={idx} className="space-y-4">
                  <h2 className="font-sans text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-2">
                    {section.heading}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {section.text}
                  </p>

                  {section.table && (
                    <div className="overflow-x-auto border border-zinc-200 rounded-sm mt-4">
                      <table className="min-w-full divide-y divide-zinc-200 text-left text-xs text-zinc-500">
                        <thead className="bg-zinc-50 text-zinc-700 font-mono text-[10px] uppercase tracking-wider">
                          <tr>
                            {section.table.headers.map((h, idz) => (
                              <th key={idz} className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white font-medium text-zinc-600">
                          {section.table.rows.map((row, idz) => (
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
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">RECYCLABLE METALS</span>
              <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-4">Circular Lifecycle Design</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Aluminum frames can be completely smelted and recycled at the end of their 300+ cycle lifespan, retaining over 30% of their initial material value.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 p-6 rounded-sm">
              <h4 className="font-sans text-xs font-bold text-zinc-900 mb-3">Other Corporate Policies</h4>
              <div className="flex flex-col space-y-2">
                <Link href="/about" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Company Identity
                </Link>
                <Link href="/about/our-engineering-standards" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Engineering Standards & Calculations
                </Link>
                <Link href="/careers" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Careers at Slabform
                </Link>
              </div>
            </div>

            <div className="bg-white border border-zinc-200 p-1.5 rounded-sm">
              <div className="bg-zinc-50 p-4 border border-zinc-100 rounded-sm">
                <MathGateEmailReveal />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
