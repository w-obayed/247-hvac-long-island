import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Air Duct & Ventilation Cleaning Service on Long Island & NYC | 247 HVAC',
  description:
    'Thorough residential and commercial air duct and ventilation cleaning across Long Island and NYC. Remove dust, debris, and allergens from supply vents, return vents, and trunk lines.',
  alternates: {
    canonical: '/air-duct-and-ventilation-cleaning-service',
  },
  openGraph: {
    title: 'Air Duct & Ventilation Cleaning Service on Long Island & NYC | 247 HVAC',
    description:
      'Professional air duct and ventilation cleaning for supply vents, return vents, main trunk lines, and blowers across Long Island and NYC.',
    url: '/air-duct-and-ventilation-cleaning-service',
  },
};

export default function AirDuctCleaningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
