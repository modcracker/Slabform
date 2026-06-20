'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Hammer, HardHat, FileText, ShieldAlert, Award } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const companyLinks = [
    { name: 'About Slabform', href: '/about' },
    { name: 'Engineering Standards', href: '/about/our-engineering-standards' },
    { name: 'Sustainability', href: '/about/sustainability' },
    { name: 'Careers', href: '/careers' },
  ];

  const productLinks = [
    { name: 'All Products', href: '/products' },
    { name: 'Aluminum Panels', href: '/products/aluminum-slab-formwork-panels' },
    { name: 'Slab Beams', href: '/products/slab-formwork-beams' },
    { name: 'Early Dropheads', href: '/products/dropheads-and-prop-heads' },
    { name: 'Shoring Props', href: '/products/shoring-props' },
    { name: 'Edge Protection', href: '/products/edge-protection-systems' },
    { name: 'Wall Accessories', href: '/products/column-and-wall-formwork-accessories' },
    { name: 'Ties & Hardware', href: '/products/formwork-ties-and-hardware' },
  ];

  const serviceLinks = [
    { name: 'All Services', href: '/services' },
    { name: 'Formwork Rental', href: '/services/formwork-rental' },
    { name: 'Formwork Sales', href: '/services/formwork-sales' },
    { name: 'Engineering & Layout', href: '/services/engineering-and-pour-design' },
    { name: 'Onsite Support', href: '/services/onsite-installation-support' },
    { name: 'Refurbishment', href: '/services/maintenance-and-inspection' },
  ];

  const useCaseLinks = [
    { name: 'All Use Cases', href: '/use-cases' },
    { name: 'Residential Slabs', href: '/use-cases/residential-slab-construction' },
    { name: 'High-Rise Floors', href: '/use-cases/high-rise-floor-slabs' },
    { name: 'Parking Structures', href: '/use-cases/parking-structures' },
    { name: 'Industrial Floors', href: '/use-cases/industrial-and-warehouse-floors' },
    { name: 'Tilt-Up Casting', href: '/use-cases/tilt-up-construction' },
  ];

  const resourceLinks = [
    { name: 'Shoring Grid Calculator', href: '/resources/slab-formwork-calculator' },
    { name: 'Resources Hub', href: '/resources' },
    { name: 'Technical Glossary', href: '/resources/glossary-of-slab-formwork-terms' },
    { name: 'Safety Checklist', href: '/resources/slab-formwork-safety-checklist' },
    { name: 'Load Calculations', href: '/resources/understanding-slab-load-classes' },
    { name: 'Cure & Stripping', href: '/resources/concrete-cure-time-and-formwork-removal' },
    { name: 'Cycle Optimization', href: '/resources/formwork-cycle-time-and-productivity' },
    { name: 'Common Mistakes', href: '/resources/common-slab-formwork-mistakes' },
    { name: 'OSHA Guidelines', href: '/resources/osha-formwork-compliance-basics' },
  ];

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header id="site-header" className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and Brand */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-zinc-900 font-mono text-lg font-bold text-amber-500">
              SF
            </span>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold tracking-tight text-zinc-900">
                SLABFORM
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                Slab Specialists
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:space-x-6">
          {/* Products Dropdown */}
          <div className="group relative">
            <button
              className={`flex items-center space-x-1 py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
                isActive('/products') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
              }`}
            >
              <span>Products</span>
            </button>
            <div className="absolute top-16 left-0 hidden w-64 rounded-sm border border-zinc-200 bg-white p-2 shadow-lg group-hover:block">
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2 text-xs rounded-xs hover:bg-zinc-50 hover:text-zinc-900 ${
                    pathname === link.href ? 'text-amber-500 font-medium' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="group relative">
            <button
              className={`flex items-center space-x-1 py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
                isActive('/services') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
              }`}
            >
              <span>Services</span>
            </button>
            <div className="absolute top-16 left-0 hidden w-64 rounded-sm border border-zinc-200 bg-white p-2 shadow-lg group-hover:block">
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2 text-xs rounded-xs hover:bg-zinc-50 hover:text-zinc-900 ${
                    pathname === link.href ? 'text-amber-500 font-medium' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Use Cases Dropdown */}
          <div className="group relative">
            <button
              className={`flex items-center space-x-1 py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
                isActive('/use-cases') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
              }`}
            >
              <span>Use Cases</span>
            </button>
            <div className="absolute top-16 left-0 hidden w-64 rounded-sm border border-zinc-200 bg-white p-2 shadow-lg group-hover:block">
              {useCaseLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2 text-xs rounded-xs hover:bg-zinc-50 hover:text-zinc-900 ${
                    pathname === link.href ? 'text-amber-500 font-medium' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources Dropdown */}
          <div className="group relative">
            <button
              className={`flex items-center space-x-1 py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
                isActive('/resources') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
              }`}
            >
              <span>Resources</span>
            </button>
            <div className="absolute top-16 left-0 hidden w-64 rounded-sm border border-zinc-200 bg-white p-2 shadow-lg group-hover:block">
              {resourceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2 text-xs rounded-xs hover:bg-zinc-50 hover:text-zinc-900 ${
                    pathname === link.href ? 'text-amber-500 font-medium' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* About Dropdown */}
          <div className="group relative">
            <button
              className={`flex items-center space-x-1 py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
                isActive('/about') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
              }`}
            >
              <span>Company</span>
            </button>
            <div className="absolute top-16 left-0 hidden w-64 rounded-sm border border-zinc-200 bg-white p-2 shadow-lg group-hover:block">
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2 text-xs rounded-xs hover:bg-zinc-50 hover:text-zinc-900 ${
                    pathname === link.href ? 'text-amber-500 font-medium' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/coverage-area"
            className={`py-5 text-sm font-medium transition-colors hover:text-amber-600 ${
              isActive('/coverage-area') ? 'text-amber-500 border-b-2 border-amber-500' : 'text-zinc-600'
            }`}
          >
            Coverage
          </Link>
        </nav>

        {/* CTA and Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <Link
            href="/get-a-quote"
            className="hidden items-center justify-center rounded-sm bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-500 transition-all hover:bg-zinc-800 md:inline-flex"
          >
            Request Quote
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-zinc-200 text-zinc-700 hover:bg-zinc-50 lg:hidden"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-zinc-950/20 backdrop-blur-xs lg:hidden" onClick={() => setIsOpen(false)}>
          <div
            className="absolute right-0 top-0 h-[calc(100vh-4rem)] w-80 overflow-y-auto bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col space-y-6">
              {/* Products Section */}
              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Products</h3>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {productLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-zinc-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Services Section */}
              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Services</h3>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-zinc-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Use Cases Section */}
              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Use Cases</h3>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {useCaseLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-zinc-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Resources Section */}
              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Resources</h3>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {resourceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-zinc-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Company Section */}
              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Company</h3>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {companyLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-zinc-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <Link
                  href="/coverage-area"
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-semibold text-zinc-800 hover:text-amber-500"
                >
                  Coverage Area
                </Link>
                <Link
                  href="/get-a-quote"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex w-full items-center justify-center rounded-sm bg-zinc-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-500 hover:bg-zinc-800"
                >
                  Request Quote
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
