import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicePageBlueprint from '@/components/service/ServicePageBlueprint';
import ServiceStructuredData from '@/components/seo/ServiceStructuredData';
import { getManufacturersForService } from '@/lib/manufacturers';
import { getServiceContent } from '@/lib/service-content';
import {
  isAllowedPillarSlug,
  getAllServices,
  getServiceByParams,
  getServicesForPillar,
  getRegionHubs,
} from '@/lib/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllServices()
    .filter((s) => s.Route_Type !== 'Pillar Hub')
    .map((s) => ({
      pillarService: s.Pillar_Slug,
      service: s.Service_Slug,
    }));
}

export function generateMetadata({
  params,
}: {
  params: { pillarService: string; service: string };
}): Metadata {
  const srv = getServiceByParams(params.pillarService, params.service);
  if (!srv) return {};

  return {
    title: srv.SEO_Title,
    description: srv.Meta_Description,
    alternates: { canonical: srv.Canonical_URL_Path },
    openGraph: {
      title: srv.SEO_Title,
      description: srv.Meta_Description,
      url: srv.Canonical_URL_Path,
      images: srv.Image_Public_Path
        ? [{ url: srv.Image_Public_Path, alt: srv.Image_ALT_Text }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: srv.SEO_Title,
      description: srv.Meta_Description,
      images: srv.Image_Public_Path ? [srv.Image_Public_Path] : undefined,
    },
  };
}

export default function CanonicalServicePage({
  params,
}: {
  params: { pillarService: string; service: string };
}) {
  if (!isAllowedPillarSlug(params.pillarService)) notFound();
  const srv = getServiceByParams(params.pillarService, params.service);
  if (!srv) notFound();

  const content = getServiceContent(srv.Service_ID);
  if (!content) notFound();

  const imageAvailable = Boolean(
    srv.Image_Public_Path &&
      fs.existsSync(
        path.join(process.cwd(), 'public', srv.Image_Public_Path.replace(/^\/+/, ''))
      )
  );

  const related = getServicesForPillar(srv.Pillar_Slug)
    .filter((item) => item.Service_ID !== srv.Service_ID)
    .slice(0, 6);

  const relatedManufacturers = getManufacturersForService(srv.Service_ID);

  return (
    <>
      <ServiceStructuredData service={srv} faqs={content.faqs} />
      <ServicePageBlueprint
        service={srv}
        content={content}
        relatedServices={related}
        relatedManufacturers={relatedManufacturers}
        regionHubs={getRegionHubs()}
        imageAvailable={imageAvailable}
      />
    </>
  );
}
