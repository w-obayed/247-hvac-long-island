import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GalleryPageTemplate from '@/components/gallery/GalleryPageTemplate';
import { GALLERY_NAV_ITEMS, GALLERY_PAGES, type GallerySlug } from '@/data/gallery';

export const dynamicParams = false;

export function generateStaticParams() {
  return GALLERY_NAV_ITEMS.map((item) => ({ category: item.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const page = GALLERY_PAGES[params.category as GallerySlug];
  if (!page || page.slug === 'index') return {};

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: {
      canonical: page.href,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: page.href,
      images: [{ url: page.heroImage, alt: page.heroAlt }],
    },
  };
}

export default function GalleryCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const page = GALLERY_PAGES[params.category as GallerySlug];
  if (!page || page.slug === 'index') {
    notFound();
  }

  return <GalleryPageTemplate page={page} />;
}
