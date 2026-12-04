import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ApprovedLocationTemplate from '@/components/service-areas/ApprovedLocationTemplate';
import LocationStructuredData from '@/components/seo/LocationStructuredData';
import {
  getAllLocations,
  getLocationByParams,
  getChildLocations,
  getSiblingLocations,
  getPillarHubs,
  getNearbyLocations,
  getLocationCoordinates,
} from '@/lib/routing';
import { getLocationExtras } from '@/lib/location-extras';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocations()
    .filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]')
    .map((l) => ({
      region: l.Region_Slug,
      municipality: l.Municipality_Slug,
      location: l.Location_Slug,
    }));
}

export function generateMetadata({
  params,
}: {
  params: { region: string; municipality: string; location: string };
}): Metadata {
  const route = getLocationByParams(params.region, params.municipality, params.location);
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

export default function LocalLocationPage({
  params,
}: {
  params: { region: string; municipality: string; location: string };
}) {
  const route = getLocationByParams(params.region, params.municipality, params.location);
  if (!route) notFound();

  const imageAvailable = Boolean(
    route.Image_Public_Path &&
      fs.existsSync(path.join(process.cwd(), 'public', route.Image_Public_Path.replace(/^\/+/, '')))
  );

  return (
    <>
      <LocationStructuredData route={route} />
      <ApprovedLocationTemplate
        route={route}
        pillarHubs={getPillarHubs()}
        childLocations={getChildLocations(route)}
        siblingLocations={getSiblingLocations(route)}
        imageAvailable={imageAvailable}
        nearbyLocations={getNearbyLocations(route, 12)}
        currentCoordinates={getLocationCoordinates(route.Route_ID)}
        extras={getLocationExtras(route)}
      />
    </>
  );
}
