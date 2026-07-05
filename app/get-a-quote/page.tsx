import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { Layout, Shield, FileSpreadsheet, Lock } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';
import { SlabformBlueprint } from '@/components/Logo';

export const metadata: Metadata = {
  title: PAGES_DB['get-a-quote'].title,
  description: PAGES_DB['get-a-quote'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/get-a-quote',
  },
};

export default function GetQuotePage() {
  const page = PAGES_DB['get-a-quote'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20 relative overflow-hidden">
      {/* Brand Blueprint Watermarks */}
      <SlabformBlueprint className="absolute right-10 top-20 w-[450px] h-[450px] opacity-[0.02] text-zinc-900 pointer-events-none z-0" />
      <SlabformBlueprint className="absolute -left-20 bottom-10 w-[500px] h-[500px] opacity-[0.015] text-zinc-900 pointer-events-none z-0 rotate-12" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Intro header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-zinc-200 p-6 md:p-8 rounded-sm shadow-xs animate-none">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Slabform Estimates Desk</span>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              {page.h1}
            </h1>
            <p className="text-zinc-650 text-sm leading-relaxed font-semibold">
              {page.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 rounded-sm overflow-hidden border border-zinc-200 bg-zinc-50 relative h-40">
            <Image
              src="/construction_climb.jpg"
              alt="Professional multi-level concrete slab formwork installation on a commercial high-rise building project supplied by Slabform"
              referrerPolicy="no-referrer"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-zinc-950/80 backdrop-blur-xs px-2 py-0.5 rounded-xs font-mono text-[8px] text-zinc-300 z-10">
              National Active Decks
            </div>
          </div>
        </div>

        {/* Structured layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            {page.sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h2 className="font-sans text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-2">
                  {section.heading}
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {section.text}
                </p>

                {section.list && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {section.list.map((item, idy) => {
                      const [title, details] = item.split(': ');
                      return (
                        <div key={idy} className="border border-zinc-150 rounded-sm p-4 bg-zinc-50/50">
                          <h4 className="font-bold text-xs text-zinc-800">{title}</h4>
                          <p className="text-[11px] text-zinc-500 mt-1">{details}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Secure reveal segment */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">PROTECTED CANNALS</span>
              <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-3">Upload Structural Files</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Our estimation engineers model laydowns based on CAD architectural plans (.dwg, .pdf, .rvt).
                Please solve the math puzzle below to reveal our direct secure desk address.
              </p>
              <div className="flex items-center space-x-1.5 text-[10px] uppercase font-mono text-zinc-500">
                <Lock className="h-3 w-3 text-zinc-400" />
                <span>Encrypted client email handles</span>
              </div>
            </div>

            <div className="bg-white border border-zinc-200 p-1.5 rounded-sm">
              <div className="bg-zinc-50 p-4 border border-zinc-100 rounded-sm">
                <h4 className="font-sans text-xs font-bold text-zinc-900 mb-3 text-center">Procurement Reveal Desk</h4>
                <MathGateEmailReveal />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
