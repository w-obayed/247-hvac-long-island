import React from 'react';
import type { ManufacturerRecord } from '@/types/manufacturer';
import { BUSINESS_NAME, PHONE_NUMBER } from '@/lib/utils';

const SITE_URL = 'https://www.247hvaclongisland.com';

interface ManufacturerStructuredDataProps {
  manufacturer: ManufacturerRecord;
}

export default function ManufacturerStructuredData({
  manufacturer,
}: ManufacturerStructuredDataProps) {
  const pageUrl = `${SITE_URL}${manufacturer.canonicalPath}`;
  const imageUrl = manufacturer.heroImage
    ? `${SITE_URL}${manufacturer.heroImage}`
    : `${SITE_URL}/logo.png`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${manufacturer.name} HVAC Installation, Repair & Maintenance`,
    serviceType: `${manufacturer.name} Heating, Cooling & Water Heating Services`,
    description: manufacturer.seo.description,
    url: pageUrl,
    image: imageUrl,
    brand: {
      '@type': 'Brand',
      name: manufacturer.name,
    },
    provider: {
      '@type': ['HVACBusiness', 'Plumber'],
      name: BUSINESS_NAME,
      telephone: PHONE_NUMBER,
      url: SITE_URL,
    },
    areaServed: ['Nassau County, NY', 'Suffolk County, NY', 'New York City, NY'],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Manufacturers',
        item: `${SITE_URL}/manufacturers`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: manufacturer.name,
        item: pageUrl,
      },
    ],
  };

  const faqSchema =
    manufacturer.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: manufacturer.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
