import React from 'react';
import type { LocationRoute } from '@/types/routing';
import { resolveFeaturedServices } from '@/lib/routing';
import { BUSINESS_NAME, PHONE_NUMBER } from '@/lib/utils';

const SITE_URL = 'https://www.247hvaclongisland.com';

interface LocationStructuredDataProps {
  route: LocationRoute;
}

export default function LocationStructuredData({ route }: LocationStructuredDataProps) {
  const featuredServices = resolveFeaturedServices(route.Featured_Service_Slugs);
  const pageUrl = `${SITE_URL}${route.Target_URL_Path}`;

  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${SITE_URL}/service-areas` },
    {
      '@type': 'ListItem',
      position: 3,
      name: route.Region,
      item: `${SITE_URL}/service-areas/${route.Region_Slug}`,
    },
  ];

  if (route.Dynamic_Route_Pattern !== '/service-areas/[region]') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 4,
      name: route.Municipality_or_Borough,
      item: `${SITE_URL}/service-areas/${route.Region_Slug}/${route.Municipality_Slug}`,
    });
  }

  if (route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 5,
      name: route.Location_Name,
      item: pageUrl,
    });
  }

  const localBusinessSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['HVACBusiness', 'Plumber'],
    '@id': `${pageUrl}#business`,
    name: `${BUSINESS_NAME} — ${route.Location_Name}`,
    url: pageUrl,
    telephone: PHONE_NUMBER,
    image: route.Image_Public_Path
      ? `${SITE_URL}${route.Image_Public_Path}`
      : `${SITE_URL}/logo.png`,
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: `${route.Location_Name}, NY`,
      },
      {
        '@type': 'AdministrativeArea',
        name: `${route.Municipality_or_Borough}, NY`,
      },
      {
        '@type': 'AdministrativeArea',
        name: `${route.Region}, NY`,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `HVAC & Plumbing Services in ${route.Location_Name}`,
      itemListElement: featuredServices.map((srv) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: srv.Service_Name,
          url: `${SITE_URL}${srv.Canonical_URL_Path}`,
        },
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
