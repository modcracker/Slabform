import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';

export const metadata: Metadata = {
  title: PAGES_DB['careers'].title,
  description: PAGES_DB['careers'].metaDescription,
  alternates: {
    canonical: 'https://slabform.com/careers',
  },
};

export default function CareersPage() {
  const page = PAGES_DB['careers'];

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-600 block">Talent Acquisition Desk</span>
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

                  {section.list ? (
                    <div className="space-y-3 mt-4">
                      {section.list.map((item, idy) => {
                        const [title, desc] = item.split(' - ');
                        return (
                          <div key={idy} className="border border-zinc-200 rounded-sm p-4 bg-zinc-50 hover:border-zinc-300 transition-colors">
                            <h4 className="font-semibold text-xs text-zinc-900">{title}</h4>
                            <p className="text-[11px] text-zinc-500 mt-1">{desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">EQUAL WORK</span>
              <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-4">Enterprise Compensation</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We offer competitive base salaries, complete healthcare, travel credits, and performance bonuses.
              </p>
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
