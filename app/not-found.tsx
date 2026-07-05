import React from 'react';
import Link from 'next/link';
import { ArrowRight, Hammer, HelpCircle, HardHat } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div id="not-found-page" className="min-h-[70vh] bg-zinc-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-sm p-8 text-center shadow-xs space-y-6">
        
        {/* Themed Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-50 border border-zinc-200 text-zinc-650">
          <HardHat className="h-6 w-6" />
        </div>

        {/* Technical Title */}
        <div className="space-y-2">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">
            Error Code 404
          </span>
          <h1 className="font-sans text-2xl font-extrabold tracking-tight text-zinc-950">
            Page Not Found
          </h1>
          <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
            The requested slab drawing or resource did not resolve. Let&apos;s get your team back on the right track.
          </p>
        </div>

        {/* Action Button Links */}
        <div className="flex flex-col gap-2 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-sm bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 hover:from-zinc-100 hover:to-zinc-200 border border-zinc-350 shadow-xs text-zinc-950 py-2.5 text-xs font-bold uppercase tracking-wider transition-all"
          >
            Return to Core Foundations
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-sm border border-zinc-200 bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 hover:bg-zinc-50 transition-colors"
          >
            Browse Products Inventory
          </Link>
        </div>

        {/* Status indicator */}
        <div className="pt-4 border-t border-zinc-100 flex items-center justify-center space-x-1.5 text-[9px] font-mono text-zinc-450">
          <span>Slabform Engineering Support</span>
        </div>

      </div>
    </div>
  );
}
