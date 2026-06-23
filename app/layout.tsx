import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://slabform.com'),
  title: {
    default: 'Slabform | Technical Authority on Modular Slab Formwork Systems',
    template: '%s | Slabform USA'
  },
  description: 'U.S. supplier and technical authority on slab formwork systems, shoring props, early stripping dropheads, and aluminum panels.',
  keywords: [
    'slab formwork system',
    'aluminum slab formwork',
    'shoring props',
    'drophead formwork panels',
    'concrete slab construction shoring'
  ],
  authors: [{ name: 'Slabform Engineering Team' }],
  creator: 'Slabform USA',
  publisher: 'Slabform USA',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Slabform | Modular Slab Formwork Systems USA',
    description: 'Expert-grade, hand-set aluminum slab formwork systems and telescopic shoring props. Engineered for rapid construction cycles.',
    url: 'https://slabform.com',
    siteName: 'Slabform USA',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Slabform | Slab Shoring Authority',
    description: 'Structural slab formwork systems and quick-release dropheads. Engineered safety for high-rise residential & commercial decks.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Sitewide organization schema
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Slabform',
    'url': 'https://slabform.com',
    'logo': 'https://slabform.com/logo.png',
    'description': 'Technical supplier and engineering authority of modular horizontal slab formwork systems in the United States.',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+1-800-555-7522',
      'contactType': 'technical procurement division',
      'areaServed': 'US',
      'availableLanguage': 'en'
    },
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Dallas',
      'addressRegion': 'TX',
      'addressCountry': 'US'
    }
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Organization SEO Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="font-sans text-zinc-900 bg-zinc-50 min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <Header />
        <Breadcrumbs />
        
        {/* Main page stage */}
        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
