import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '24/7 Emergency HVAC Services on Long Island & NYC | 247 HVAC',
  description:
    'Fast 24/7 emergency HVAC repair on Long Island and NYC. Day or night heating, furnace, boiler, and air conditioning dispatch for homes and commercial properties.',
  alternates: {
    canonical: '/24-7-emergency-hvac-services',
  },
  openGraph: {
    title: '24/7 Emergency HVAC Services on Long Island & NYC | 247 HVAC',
    description:
      'Day or night emergency heating and cooling repair across Nassau County, Suffolk County, and New York City.',
    url: '/24-7-emergency-hvac-services',
  },
};

export default function EmergencyHvacLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
