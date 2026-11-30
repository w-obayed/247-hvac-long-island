import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RegionHubTemplate from '@/components/service-areas/RegionHubTemplate';
import LocationStructuredData from '@/components/seo/LocationStructuredData';
import { getAllLocations, getLocationByParams } from '@/lib/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocations()
    .filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]')
    .map((l) => ({ region: l.Region_Slug }));
}

export function generateMetadata({
  params,
}: {
  params: { region: string };
}): Metadata {
  const route = getLocationByParams(params.region);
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

export default function RegionHubPage({ params }: { params: { region: string } }) {
  const route = getLocationByParams(params.region);
  if (!route) notFound();

  return (
    <>
      <LocationStructuredData route={route} />
      <RegionHubTemplate route={route} />
    </>
  );
}
