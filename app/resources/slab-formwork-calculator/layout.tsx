import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interactive Slab Formwork Spacing & Load Calculator | Slabform',
  description: 'Estimate concrete slab dead loads, calculate EN 1065 prop shoring capacities, and determine maximum panel grids with our free B2B engineering calculator.',
  alternates: {
    canonical: 'https://slabform.com/resources/slab-formwork-calculator',
  },
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
