import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ManufacturerPageTemplate from '@/components/manufacturer/ManufacturerPageTemplate';
import ManufacturerStructuredData from '@/components/seo/ManufacturerStructuredData';
import {
  getAllManufacturers,
  getLocationsForManufacturer,
  getManufacturerBySlug,
  getServicesForManufacturer,
} from '@/lib/manufacturers';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllManufacturers().map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const mfg = getManufacturerBySlug(params.slug);
  if (!mfg) return {};

  const ogImage = mfg.heroImage || '/logo.png';

  return {
    title: mfg.seo.title,
    description: mfg.seo.description,
    keywords: mfg.seo.keywords,
    alternates: { canonical: mfg.canonicalPath },
    openGraph: {
      title: mfg.seo.title,
      description: mfg.seo.description,
      url: mfg.canonicalPath,
      images: [{ url: ogImage, alt: mfg.heroImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: mfg.seo.title,
      description: mfg.seo.description,
      images: [ogImage],
    },
  };
}

export default function ManufacturerDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const mfg = getManufacturerBySlug(params.slug);
  if (!mfg) notFound();

  const relatedServices = getServicesForManufacturer(mfg.id);
  const { regions, featuredLocations } = getLocationsForManufacturer(mfg.id);

  const sanitizedManufacturer = {
    ...mfg,
    credentials: mfg.credentials.filter(
      (c) => c.published && c.verificationStatus === 'verified'
    ),
  };

  return (
    <>
      <ManufacturerStructuredData manufacturer={sanitizedManufacturer} />
      <ManufacturerPageTemplate
        manufacturer={sanitizedManufacturer}
        relatedServices={relatedServices}
        regions={regions}
        featuredLocations={featuredLocations}
      />
    </>
  );
}
