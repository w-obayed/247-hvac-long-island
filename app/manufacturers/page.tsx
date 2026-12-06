import type { Metadata } from 'next';
import ManufacturerDirectory from '@/components/manufacturer/ManufacturerDirectory';
import { getAllManufacturers } from '@/lib/manufacturers';
import { BUSINESS_NAME } from '@/lib/utils';

const SITE_URL = 'https://www.247hvaclongisland.com';

export const metadata: Metadata = {
  title: `HVAC & Water Heater Manufacturers We Service | ${BUSINESS_NAME}`,
  description:
    'Explore the 14 HVAC, ductless mini-split, boiler, furnace, and water heater manufacturers serviced and installed by 247 HVAC of Long Island across Nassau, Suffolk, and NYC.',
  alternates: { canonical: '/manufacturers' },
  openGraph: {
    title: `HVAC & Water Heater Manufacturers We Service | ${BUSINESS_NAME}`,
    description:
      'Explore Bosch, Fujitsu, Daikin, Mitsubishi, Carrier, Trane, Amana, Goodman, TCL, Rheem, Navien, Weil-McLain, Williamson, and A. O. Smith services.',
    url: '/manufacturers',
    images: [{ url: '/images/services/reference-images/ac-installation.jpg', alt: `${BUSINESS_NAME} Manufacturers` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `HVAC & Water Heater Manufacturers We Service | ${BUSINESS_NAME}`,
    description:
      'Explore the 14 heating, cooling, and water-heating brands serviced by 247 HVAC of Long Island.',
  },
};

export default function ManufacturersDirectoryPage() {
  const manufacturers = getAllManufacturers().map((m) => ({
    ...m,
    credentials: m.credentials.filter(
      (c) => c.published && c.verificationStatus === 'verified'
    ),
  }));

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
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'HVAC & Water Heater Manufacturers We Service',
    url: `${SITE_URL}/manufacturers`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: manufacturers.map((mfg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: mfg.name,
        url: `${SITE_URL}${mfg.canonicalPath}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <ManufacturerDirectory manufacturers={manufacturers} />
    </>
  );
}
