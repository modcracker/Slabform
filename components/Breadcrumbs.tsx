'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();

  // Don't render on home page
  if (pathname === '/') return null;

  // Split and filter slugs
  const segments = pathname.split('/').filter(Boolean);

  // Capitalize hyphenated strings for displaying
  const formatLabel = (str: string) => {
    return str
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Build cumulative paths
  const breadcrumbItems = segments.map((segment, index) => {
    const url = '/' + segments.slice(0, index + 1).join('/');
    return {
      label: formatLabel(segment),
      url,
    };
  });

  // Construct JSON-LD Schema
  const schemaListItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Slabform Home',
      item: 'https://slabform.com',
    },
    ...breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: item.label,
      item: `https://slabform.com${item.url}`,
    })),
  ];

  const breadcrumbSchemaJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: schemaListItems,
  };

  return (
    <div id="breadcrumbs-nav" className="bg-zinc-50 border-b border-zinc-200 py-3 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        
        {/* Visible breadcrumbs list */}
        <nav className="flex space-x-1.5 items-center text-zinc-500 font-medium" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-zinc-900 flex items-center transition-colors">
            <Home className="h-3.5 w-3.5 mr-1" />
            <span>Home</span>
          </Link>

          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <React.Fragment key={item.url}>
                <ChevronRight className="h-3 w-3 text-zinc-300 pointer-events-none" />
                {isLast ? (
                  <span className="text-zinc-900 font-semibold truncate max-w-xs md:max-w-md" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.url} className="hover:text-zinc-900 transition-colors uppercase tracking-wider text-[10px]">
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Page Location */}
        <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-450 select-all shrink-0">
          LOCATION: {segments.join(' / ').toUpperCase()}
        </div>

        {/* Microdata JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchemaJson) }}
        />
      </div>
    </div>
  );
}
