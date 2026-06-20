'use client';

import React, { useState } from 'react';
import { Search, Construction, HelpCircle } from 'lucide-react';
import { GLOSSARY_TERMS } from '@/lib/content-db';

export default function GlossaryRenderer() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(
    (item) =>
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => a.term.localeCompare(b.term));

  // Group terms by first letter
  const groupedTerms: Record<string, typeof GLOSSARY_TERMS> = {};
  filteredTerms.forEach((item) => {
    const firstLetter = item.term.charAt(0).toUpperCase();
    if (!groupedTerms[firstLetter]) {
      groupedTerms[firstLetter] = [];
    }
    groupedTerms[firstLetter].push(item);
  });

  const alphabet = Object.keys(groupedTerms).sort();

  return (
    <div id="glossary-explorer" className="space-y-6">
      
      {/* Search Input */}
      <div className="relative max-w-lg">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-4 w-4 text-zinc-400" />
        </div>
        <input
          type="text"
          placeholder="Filter 40+ technical formwork terms..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-sm border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:border-zinc-900 focus:bg-white transition-all"
        />
      </div>

      {filteredTerms.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 rounded-sm bg-zinc-50">
          <HelpCircle className="h-8 w-8 text-zinc-300 mx-auto" />
          <p className="mt-2 text-xs font-semibold text-zinc-500">No technical matching terms found.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {alphabet.map((letter) => (
            <div key={letter} className="scroll-mt-20">
              {/* Group Header */}
              <div className="sticky top-16 z-10 bg-white/90 backdrop-blur-md border-b border-zinc-200 py-1 mb-4 flex items-center space-x-2">
                <span className="font-mono text-sm font-bold text-amber-500">{letter}</span>
                <span className="h-px bg-zinc-100 flex-1"></span>
              </div>

              {/* Terms Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupedTerms[letter].map((item, idx) => (
                  <div
                    key={idx}
                    className="group border border-zinc-150 p-4 rounded-sm hover:border-zinc-300 hover:bg-zinc-50/10 transition-colors"
                  >
                    <h3 className="font-sans text-sm font-bold text-zinc-900 group-hover:text-amber-600 transition-colors">
                      {item.term}
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-500 leading-relaxed font-semibold">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
