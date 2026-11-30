import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicePageBlueprint from '@/components/service/ServicePageBlueprint';
import ServiceStructuredData from '@/components/seo/ServiceStructuredData';
import {
  ALLOWED_PILLAR_SLUGS,
  isAllowedPillarSlug,
  getServiceByParams,
  getServicesForPillar,
  getRegionHubs,
} from '@/lib/routing';
import { getServiceContent, getOtherPillarHubs } from '@/lib/service-content';
import { getManufacturersForService } from '@/lib/manufacturers';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALLOWED_PILLAR_SLUGS.map((pillarService) => ({ pillarService }));
}

export function generateMetadata({
  params,
}: {
  params: { pillarService: string };
}): Metadata {
  const service = getServiceByParams(params.pillarService);
  if (!service) return {};

  return {
    title: service.SEO_Title,
    description: service.Meta_Description,
    alternates: { canonical: service.Canonical_URL_Path },
    openGraph: {
      title: service.SEO_Title,
      description: service.Meta_Description,
      url: service.Canonical_URL_Path,
      images: service.Image_Public_Path
        ? [{ url: service.Image_Public_Path, alt: service.Image_ALT_Text }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: service.SEO_Title,
      description: service.Meta_Description,
      images: service.Image_Public_Path ? [service.Image_Public_Path] : undefined,
    },
  };
}

export default function PillarHubPage({
  params,
}: {
  params: { pillarService: string };
}) {
  if (!isAllowedPillarSlug(params.pillarService)) notFound();
  const service = getServiceByParams(params.pillarService);
  if (!service) notFound();

  const content = getServiceContent(service.Service_ID);
  if (!content) notFound();

  const imageAvailable = Boolean(
    service.Image_Public_Path &&
      fs.existsSync(
        path.join(process.cwd(), 'public', service.Image_Public_Path.replace(/^\/+/, ''))
      )
  );

  const pillarServices = getServicesForPillar(service.Pillar_Slug);
  const mfgById = new Map<string, ReturnType<typeof getManufacturersForService>[number]>();
  for (const srv of pillarServices) {
    for (const mfg of getManufacturersForService(srv.Service_ID)) {
      if (!mfgById.has(mfg.id)) mfgById.set(mfg.id, mfg);
    }
  }

  return (
    <>
      <ServiceStructuredData service={service} faqs={content.faqs} />
      <ServicePageBlueprint
        service={service}
        content={content}
        relatedServices={pillarServices}
        otherPillarHubs={getOtherPillarHubs(service.Pillar_Slug)}
        relatedManufacturers={Array.from(mfgById.values())}
        regionHubs={getRegionHubs()}
        imageAvailable={imageAvailable}
      />
    </>
  );
}
