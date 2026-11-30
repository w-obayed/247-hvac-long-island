import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Chimney Sweep Services on Long Island & NYC | 247 HVAC',
  description:
    'Trusted chimney sweeping, flue cleaning, creosote removal, and safety inspections across Nassau County, Suffolk County, and NYC. Protect your home with trained chimney professionals.',
  alternates: {
    canonical: '/chimney-sweep',
  },
  openGraph: {
    title: 'Professional Chimney Sweep Services on Long Island & NYC | 247 HVAC',
    description:
      'Commercial suction vac chimney cleaning, creosote removal, and safety inspections across Long Island and NYC.',
    url: '/chimney-sweep',
  },
};

export default function ChimneySweepLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
