import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';
import { SlabformBlueprint } from '@/components/Logo';

export const metadata: Metadata = {
  title: PAGES_DB['about'].title,
  description: PAGES_DB['about'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/about',
  },
};

export default function AboutPage() {
  const page = PAGES_DB['about'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20 relative overflow-hidden">
      {/* Brand Blueprint Watermarks */}
      <SlabformBlueprint className="absolute right-10 top-20 w-[450px] h-[450px] opacity-[0.02] text-zinc-900 pointer-events-none z-0" />
      <SlabformBlueprint className="absolute -left-20 bottom-10 w-[500px] h-[500px] opacity-[0.015] text-zinc-900 pointer-events-none z-0 rotate-12" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Slabform USA Operations</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                {page.h1}
              </h1>
              <p className="mt-4 text-zinc-655 text-sm leading-relaxed border-l-4 border-zinc-900 pl-4 bg-zinc-50 py-3 rounded-r-xs">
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

                  {section.list && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-zinc-50/50 p-4 rounded-sm border border-zinc-150">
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
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">OUR VALUES</span>
              <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-4">Engineering First</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We design and supply concrete horizontal shoring systems with rigourous safety margins. Meet OSHA and ANSI.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 p-6 rounded-sm">
              <h4 className="font-sans text-xs font-bold text-zinc-900 mb-3">Learn More About Us</h4>
              <div className="flex flex-col space-y-2">
                <Link href="/about/our-engineering-standards" className="text-xs text-zinc-600 hover:text-zinc-900 underline">
                  Engineering Standards & Calculations
                </Link>
                <Link href="/about/sustainability" className="text-xs text-zinc-600 hover:text-zinc-900 underline">
                  Circular Metals & Sustainability
                </Link>
                <Link href="/careers" className="text-xs text-zinc-600 hover:text-zinc-900 underline">
                  Career Openings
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
