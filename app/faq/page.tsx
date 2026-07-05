import React from 'react';
import { Metadata } from 'next';
import { PAGES_DB } from '@/lib/content-db';
import MathGateEmailReveal from '@/components/MathGateEmailReveal';
import FAQAccordion from '@/components/FAQAccordion';
import { SlabformBlueprint } from '@/components/Logo';

export const metadata: Metadata = {
  title: 'FAQ - Slab Formwork & Shoring Engineering Answers | Slabform',
  description: 'Technical answers to commercial concrete formwork questions, covering EN 1065 props, early stripping dropheads, and OSHA Subpart Q compliance checks.',
  alternates: {
    canonical: 'https://slabform.com/faq',
  },
};

const FAQ_ITEMS = [
  {
    q: 'How does early stripping work on a horizontal slab system?',
    a: 'Early stripping is achieved using quick-release "dropheads" on telescopic props. By hitting the heavy drophead wedge lock with a hammer, the aluminum support rails lower by 60mm (2.36 inches), allowing the aluminum panels to be removed while the prop rod stays compressed under the curing concrete slab. This maintains safety while freeing panels for upper floors.',
  },
  {
    q: 'What is the required minimum concrete compressive strength before panel stripping?',
    a: 'In typical handset settings, panels can be struck once concrete cylinder tests or maturity sensors indicate the deck has reached 1,500 to 2,000 PSI (usually 36 to 48 hours depending on cement mix and ambient temperatures). Re-shoring props must remain tightly in location until full design calculations (e.g. 4,000 PSI at 28 days) are crossed.',
  },
  {
    q: 'What are the main load categories for telescopic props under EN 1065?',
    a: 'European EN 1065 standards classify props into Classes A through E. Class D props specify a minimum capacity of 20 kN (approx. 4,500 lbs) at any extension level, whilst Class E props carry 30 kN (approx. 6,700 lbs). Proper class selection is determined by Slabforms CAD laydown calculations based on wet concrete thickness.',
  },
  {
    q: 'Why are wooden mudsills required under telescopic props on soil surfaces?',
    a: 'OSHA Part 1926.701 dictates that all shoring props placed on raw earth or un-compacted sand must rest on flat timber mudsills. Mudsills disperse axial gravity load across a broader area, preventing individual props from sinking or settling during active concrete placement which leads to deck failures.',
  },
  {
    q: 'What is the maximum allowable vertical plumbing deviation for shoring columns?',
    a: 'For commercial safety, telescopic steel or aluminum props must be plumbed to within 1.5% of overall height (approx. 1 inch of drift over 6 feet). Eccentric loading outside this margin causes prop buckling capacities to fall exponentially and violates ANSI A10.9 specifications.',
  },
  {
    q: 'Can Slabform create a sealed shoring design layout for our project?',
    a: 'Yes. Our specialized engineering desk drafts localized CAD setups displaying prop spacing grid lines, timber or aluminum beam calculations, and edge perimeter safety. On request, we provide state-registered Professional Engineer (P.E.) stamps for building department submittals.',
  },
  {
    q: 'How long does a typical formwork lease period last?',
    a: 'We support flexible commercial lease structures fitting your concrete progress schedule. Standard rental terms start at 1 month, with sequential weekly extensions as you climb upper levels.',
  },
];

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a,
      },
    })),
  };

  return (
    <div className="bg-zinc-50 py-12 md:py-20 relative overflow-hidden">
      {/* Brand Blueprint Watermarks */}
      <SlabformBlueprint className="absolute -left-16 top-10 w-[450px] h-[450px] opacity-[0.015] text-zinc-900 pointer-events-none z-0 -rotate-12" />
      <SlabformBlueprint className="absolute -right-20 bottom-10 w-[500px] h-[500px] opacity-[0.02] text-zinc-900 pointer-events-none z-0 rotate-12" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Intro */}
        <div className="text-center space-y-3">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Technical Support</span>
          <h1 className="font-sans text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Frequently Asked Engineering Questions
          </h1>
          <p className="max-w-xl mx-auto text-xs text-zinc-500 leading-relaxed font-semibold">
            Clear, zero-fluff answers outlining structural boundaries, EN loading ratings, OSHA safety rules, and rental cycle logistics.
          </p>
        </div>

        {/* Dynamic Accordion */}
        <div className="bg-white border border-zinc-200 rounded-sm p-6 shadow-xs">
          <FAQAccordion items={FAQ_ITEMS} />
        </div>

        {/* Contact panel */}
        <div className="rounded-sm border border-zinc-200 bg-zinc-50 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-sans text-sm font-bold text-zinc-900">Have a specific concrete mix or spacing query?</h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
              Reach out directly to our CAD modeling engineers with your structural drawing files.
            </p>
          </div>
          <div className="shrink-0 max-w-xs w-full">
            <MathGateEmailReveal />
          </div>
        </div>

      </div>
    </div>
  );
}
