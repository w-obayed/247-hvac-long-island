import React from 'react';
import type { ServiceRoute } from '@/types/routing';
import type { ServiceFAQItem } from '@/types/service-content';
import { BUSINESS_NAME, PHONE_NUMBER } from '@/lib/utils';

const SITE_URL = 'https://www.247hvaclongisland.com';

interface ServiceStructuredDataProps {
  service: ServiceRoute;
  faqs?: ServiceFAQItem[];
}

export default function ServiceStructuredData({
  service,
  faqs = [],
}: ServiceStructuredDataProps) {
  const pageUrl = `${SITE_URL}${service.Canonical_URL_Path}`;
  const imageUrl = service.Image_Public_Path
    ? `${SITE_URL}${service.Image_Public_Path}`
    : `${SITE_URL}/logo.png`;

  let primarySchema: Record<string, unknown>;

  if (service.Route_Type === 'Brand / Equipment Page') {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': ['Product', 'Service'],
      name: service.Service_Name,
      description: service.Meta_Description,
      url: pageUrl,
      image: imageUrl,
      provider: {
        '@type': ['HVACBusiness', 'Plumber'],
        name: BUSINESS_NAME,
        telephone: PHONE_NUMBER,
      },
      areaServed: ['Nassau County, NY', 'Suffolk County, NY', 'New York City, NY'],
    };
  } else if (service.Route_Type === 'Resource / Guide') {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': service.Service_Slug.includes('faq') ? 'FAQPage' : 'Article',
      headline: service.H1_Heading,
      name: service.Service_Name,
      description: service.Meta_Description,
      url: pageUrl,
      image: imageUrl,
      publisher: {
        '@type': 'Organization',
        name: BUSINESS_NAME,
      },
    };
  } else {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.Service_Name,
      serviceType: service.Primary_Pillar,
      description: service.Meta_Description,
      url: pageUrl,
      image: imageUrl,
      provider: {
        '@type': ['HVACBusiness', 'Plumber'],
        name: BUSINESS_NAME,
        telephone: PHONE_NUMBER,
        url: SITE_URL,
      },
      areaServed: ['Nassau County, NY', 'Suffolk County, NY', 'New York City, NY'],
    };
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: service.Primary_Pillar,
        item: `${SITE_URL}/${service.Pillar_Slug}`,
      },
      ...(service.Route_Type !== 'Pillar Hub'
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: service.Service_Name,
              item: pageUrl,
            },
          ]
        : []),
    ],
  };

  const faqSchema =
    faqs.length > 0 && service.Route_Type !== 'Resource / Guide'
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(primarySchema) }}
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
