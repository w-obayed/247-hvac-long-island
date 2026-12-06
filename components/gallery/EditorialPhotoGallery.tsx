'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryPhoto, GalleryTileSpan } from '@/data/gallery';

interface EditorialPhotoGalleryProps {
  photos: GalleryPhoto[];
}

const SPAN_CLASSES: Record<GalleryTileSpan, string> = {
  hero: 'sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[280px] sm:min-h-[360px]',
  tall: 'lg:col-span-5 lg:row-span-2 min-h-[280px] sm:min-h-[360px]',
  wide: 'sm:col-span-2 lg:col-span-8 lg:row-span-1 min-h-[240px]',
  square: 'lg:col-span-4 lg:row-span-1 min-h-[240px]',
};

const TILE_SIZES: Record<GalleryTileSpan, string> = {
  hero: '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 58vw',
  tall: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw',
  wide: '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw',
  square: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
};

function GalleryTile({
  photo,
  index,
  onOpen,
}: {
  photo: GalleryPhoto;
  index: number;
  onOpen: (index: number) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group relative overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-2xl text-left focus:outline-hidden focus:ring-2 focus:ring-royal focus:ring-offset-2 transition-shadow duration-300 ${
        SPAN_CLASSES[photo.span]
      }`}
      aria-label={`View larger photo: ${photo.caption}`}
    >
      {/* Subtle loading placeholder until image finishes decoding */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-200/70 animate-pulse motion-reduce:animate-none"
        />
      )}

      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={TILE_SIZES[photo.span]}
        onLoad={() => setLoaded(true)}
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Editorial Hover Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 motion-reduce:transition-none" />

      {/* Top-Right Expand Pill */}
      <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-navy flex items-center justify-center shadow-lg opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-300 motion-reduce:transition-none">
        <Maximize2 className="w-4 h-4" aria-hidden="true" />
      </span>

      {/* Bottom Caption Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300 motion-reduce:transition-none">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal text-white text-[11px] font-bold uppercase tracking-wider font-heading mb-1.5">
          {photo.category}
        </span>
        <p className="text-sm sm:text-base font-bold text-white font-heading leading-snug line-clamp-2">
          {photo.caption}
        </p>
      </div>
    </button>
  );
}

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_STEP = 12;

export default function EditorialPhotoGallery({ photos }: EditorialPhotoGalleryProps) {
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = photos.slice(0, visibleCount);
  const hasMore = visibleCount < photos.length;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      aria-label="Project Photo Gallery"
      className="py-12 sm:py-16 md:py-20 bg-white"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[230px] sm:auto-rows-[245px] lg:auto-rows-[255px] gap-4 sm:gap-5 grid-flow-dense">
          {visiblePhotos.map((photo, idx) => (
            <GalleryTile
              key={photo.id}
              photo={photo}
              index={idx}
              onOpen={setActiveIndex}
            />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => Math.min(prev + LOAD_MORE_STEP, photos.length))
              }
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm sm:text-base shadow-lg active:scale-95 transition-all duration-200 font-heading uppercase tracking-wider min-h-[44px]"
            >
              Load More Photos ({photos.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fadeIn motion-reduce:animate-none"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-electric"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous Button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-electric"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-electric"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex flex-col items-center"
          >
            <div className="relative w-full h-[65vh] sm:h-[74vh] rounded-2xl overflow-hidden bg-slate-900 shadow-2xl border border-white/10">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-white">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-royal text-white text-xs font-bold uppercase tracking-wider font-heading">
                  {activePhoto.category}
                </span>
                <p className="text-sm sm:text-base font-bold font-heading text-white">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-bold text-slate-300 font-heading tracking-wider">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
