import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const paths = Object.keys(PAGES_DB)
    .filter((key) => key.startsWith('guides/'))
    .map((key) => ({
      slug: key.replace('guides/', ''),
    }));
  return paths;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const pageKey = `guides/${slug}`;
  const page = PAGES_DB[pageKey];

  if (!page) {
    return {
      title: 'Guide Not Found',
    };
  }

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: `https://slabform.com/guides/${slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `https://slabform.com/guides/${slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const pageKey = `guides/${slug}`;
  const page = PAGES_DB[pageKey];

  if (!page) {
    notFound();
  }

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <div className="mb-6">
          <Link href="/resources" className="inline-flex items-center text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors uppercase tracking-wider">
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Resources Center
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main content panel */}
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-600 block">Slabform Expert Guidebook</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                {page.h1}
              </h1>
              <p className="mt-4 text-zinc-650 text-sm leading-relaxed border-l-4 border-zinc-900 pl-4 bg-zinc-50 py-3 rounded-r-xs">
                {page.subtitle}
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-8 border-t border-zinc-100 pt-8">
              {page.sections.map((section, idx) => (
                <div key={idx} className="space-y-4">
                  <h2 className="font-sans text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-2">
                    {section.heading}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {section.text}
                  </p>

                  {/* Bullet checklist */}
                  {section.list && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-zinc-50/50 p-4 rounded-sm border border-zinc-150">
                      {section.list.map((item, idy) => (
                        <li key={idy} className="flex items-start text-xs text-zinc-600">
                          <CheckCircle className="h-4 w-4 text-amber-500 shrink-0 mr-2 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* HTML table */}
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

          {/* Right sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Guide compliance notes */}
            <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">COMPLIANCE ADVICE</span>
              <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-4">Structural Inspection Guidelines</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Before pouring, verify prop plumb, wedge lock stability, and mudsill thickness.
                These represent the active physical inspection areas regulated under OSHA Subpart Q.
              </p>
              <Link href="/resources/osha-formwork-compliance-basics" className="text-xs font-bold text-amber-500 hover:text-amber-400 underline">
                View OSHA Compliance Basics &rarr;
              </Link>
            </div>

            {/* Links sheet */}
            <div className="bg-white border border-zinc-200 p-6 rounded-sm">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block mb-2">ADDITIONAL GUIDES</span>
              <h4 className="font-sans text-xs font-bold text-zinc-900 mb-3">Learn Slab Math</h4>
              <div className="flex flex-col space-y-2">
                <Link href="/resources/understanding-slab-load-classes" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Model Gravity Concrete Loads
                </Link>
                <Link href="/resources/concrete-cure-time-and-formwork-removal" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Calculate Safe Stripping Schedules
                </Link>
              </div>
            </div>

            {/* Quote Email Reveal */}
            <div className="bg-white border border-zinc-200 p-1.5 rounded-sm">
              <div className="bg-zinc-50 p-4 border border-zinc-100 rounded-sm">
                <h4 className="font-medium text-xs text-zinc-800 text-center mb-3">Model Your System Requirements</h4>
                <MathGateEmailReveal />
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
