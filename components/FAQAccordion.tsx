'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

interface Props {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
    } else {
      setOpenIndex(idx);
    }
  };

  return (
    <div id="faq-accordion" className="divide-y divide-zinc-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-4 first:pt-0 last:pb-0">
            <button
              onClick={() => toggle(idx)}
              className="flex w-full items-center justify-between text-left focus:outline-hidden"
              aria-expanded={isOpen}
            >
              <span className="font-sans text-sm font-bold text-zinc-900 pr-4">
                {item.q}
              </span>
              <span className="shrink-0 text-zinc-500">
                {isOpen ? (
                  <Minus className="h-4 w-4 text-amber-500" />
                ) : (
                  <Plus className="h-4 w-4 text-zinc-400" />
                )}
              </span>
            </button>
            
            {/* Smooth height transition */}
            <div
              className={`overflow-hidden transition-all duration-200 ${
                isOpen ? 'max-h-80 opacity-100 mt-2' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-xs text-zinc-650 leading-relaxed font-semibold">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
