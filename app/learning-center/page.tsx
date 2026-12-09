import type { Metadata } from 'next';
import LearningCenterLanding from '@/components/learning-center/LearningCenterLanding';
import { getAllArticles } from '@/data/learning-center';
import { BUSINESS_NAME, getSiteUrl } from '@/lib/utils';

const pageTitle = `247 HVAC Learning Center | Heating, Cooling & Plumbing Guides | ${BUSINESS_NAME}`;
const pageDescription =
  'Expert Knowledge. Better Comfort. Smarter Decisions. Explore 30+ heating, cooling, boiler, heat pump, water heater, and HVAC maintenance guides for Long Island and NYC.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/learning-center',
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/learning-center',
    siteName: BUSINESS_NAME,
    type: 'website',
    images: [
      {
        url: '/images/learning-center/hvac-heating-cooling-guide-long-island.webp',
        alt: 'Residential heating and air conditioning equipment on Long Island.',
      },
    ],
  },
};

export default function LearningCenterPage() {
  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Learning Center',
        item: `${siteUrl}/learning-center`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LearningCenterLanding articles={getAllArticles()} />
    </>
  );
}
