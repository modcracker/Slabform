import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Table, FileText, CheckCircle } from 'lucide-react';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const paths = Object.keys(PAGES_DB)
    .filter((key) => key.startsWith('products/'))
    .map((key) => ({
      slug: key.replace('products/', ''),
    }));
  return paths;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const pageKey = `products/${slug}`;
  const page = PAGES_DB[pageKey];

  if (!page) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: `https://slabform.com/products/${slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `https://slabform.com/products/${slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const pageKey = `products/${slug}`;
  const page = PAGES_DB[pageKey];

  if (!page) {
    notFound();
  }

  // Generate Product JSON-LD Schema
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': page.h1,
    'description': page.metaDescription,
    'category': 'Slab Formwork Core Hardware',
    'offers': {
      '@type': 'AggregateOffer',
      'priceCurrency': 'USD',
      'lowPrice': '100', // Indicative rental / buyout rates
      'highPrice': '50000',
      'offerCount': '100',
      'priceValuationsAsAggregate': 'true',
      'offers': [
        {
          '@type': 'Offer',
          'businessType': 'LeasingService',
          'description': 'Commercial rental operations'
        },
        {
          '@type': 'Offer',
          'businessType': 'DirectSales',
          'description': 'Factory direct purchase'
        }
      ]
    }
  };

  return (
    <div className="bg-zinc-50 py-12 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <div className="mb-6">
          <Link href="/products" className="inline-flex items-center text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors uppercase tracking-wider">
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Products Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main content pane */}
          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-sm p-6 md:p-10 shadow-xs space-y-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-600 block">Slabform Core Hardware</span>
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

                  {/* Bullet Lists */}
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

                  {/* Structural Data Tables */}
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

          {/* Right rail - specs and contact */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Technical specs card */}
            {page.specs && (
              <div className="bg-zinc-900 text-white rounded-sm border border-zinc-800 p-6">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">Certified Specifications</span>
                <h3 className="font-sans text-base font-bold text-zinc-100 mt-1 mb-4">Structural Properties</h3>
                
                <div className="space-y-3.5">
                  {page.specs.map((spec, idx) => (
                    <div key={idx} className="pb-3 border-b border-zinc-800 last:border-0 last:pb-0">
                      <span className="text-[10px] text-zinc-500 font-mono block uppercase">{spec.name}</span>
                      <span className="font-mono text-xs font-semibold text-zinc-200">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Link Sheet */}
            <div className="bg-white border border-zinc-200 p-6 rounded-sm">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block mb-2">Related Systems</span>
              <h4 className="font-sans text-xs font-bold text-zinc-900 mb-3">Relevant Product Systems</h4>
              <div className="flex flex-col space-y-2">
                <Link href="/products/aluminum-slab-formwork-panels" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Aluminum Shutter Panels
                </Link>
                <Link href="/products/shoring-props" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Telescopic Shoring Props
                </Link>
                <Link href="/products/dropheads-and-prop-heads" className="text-xs text-zinc-600 hover:text-amber-600 underline">
                  Early Stripping Dropheads
                </Link>
              </div>
            </div>

            {/* Math Gate for Product specific Quote */}
            <div className="bg-white border border-zinc-200 p-1.5 rounded-sm">
              <div className="bg-zinc-50 p-4 border border-zinc-100 rounded-sm">
                <h4 className="font-medium text-xs text-zinc-800 text-center mb-3">Request a Quote for this System</h4>
                <MathGateEmailReveal />
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
