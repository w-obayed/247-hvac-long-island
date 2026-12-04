import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RegionHubTemplate from '@/components/service-areas/RegionHubTemplate';
import LocationStructuredData from '@/components/seo/LocationStructuredData';
import {
  getAllLocations,
  getLocationByParams,
} from '@/lib/routing';
import { getLocationExtras } from '@/lib/location-extras';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocations()
    .filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]')
    .map((l) => ({
      region: l.Region_Slug,
      municipality: l.Municipality_Slug,
    }));
}

export function generateMetadata({
  params,
}: {
  params: { region: string; municipality: string };
}): Metadata {
  const route = getLocationByParams(params.region, params.municipality);
  if (!route) return {};

  return {
    title: route.SEO_Title_Template,
    description: route.Meta_Description_Template,
    alternates: { canonical: route.Target_URL_Path },
    openGraph: {
      title: route.SEO_Title_Template,
      description: route.Meta_Description_Template,
      url: route.Target_URL_Path,
      images: route.Image_Public_Path
        ? [{ url: route.Image_Public_Path, alt: route.Image_ALT_Text }]
        : undefined,
    },
  };
}

export default function MunicipalityHubPage({
  params,
}: {
  params: { region: string; municipality: string };
}) {
  const route = getLocationByParams(params.region, params.municipality);
  if (!route) notFound();

  const imageAvailable = Boolean(
    route.Image_Public_Path &&
      fs.existsSync(path.join(process.cwd(), 'public', route.Image_Public_Path.replace(/^\/+/, '')))
  );

  return (
    <>
      <LocationStructuredData route={route} />
      <RegionHubTemplate
        route={route}
        scope="municipality"
        imageAvailable={imageAvailable}
        extras={getLocationExtras(route)}
      />
    </>
  );
}
