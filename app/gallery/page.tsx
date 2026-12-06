import type { Metadata } from 'next';
import GalleryPageTemplate from '@/components/gallery/GalleryPageTemplate';
import { GALLERY_PAGES } from '@/data/gallery';

const page = GALLERY_PAGES.index;

export const metadata: Metadata = {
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

export default function GalleryIndexPage() {
  return <GalleryPageTemplate page={page} />;
}
