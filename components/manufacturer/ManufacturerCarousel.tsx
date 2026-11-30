'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAutoCarousel } from '@/lib/useAutoCarousel';
import type { ManufacturerRecord } from '@/types/manufacturer';

interface ManufacturerCarouselProps {
  manufacturers: ManufacturerRecord[];
  ariaLabel?: string;
}

export default function ManufacturerCarousel({
  manufacturers,
  ariaLabel = 'Trusted HVAC Brands We Service',
}: ManufacturerCarouselProps) {
  const {
    viewportRef,
    trackRef,
    trackStyle,
    canPrev,
    canNext,
    scrollByDirection,
    containerProps,
  } = useAutoCarousel({
    itemCount: manufacturers.length,
    intervalMs: 500,
    transitionMs: 400,
  });

  if (manufacturers.length === 0) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      {...containerProps}
    >
      {manufacturers.length > 1 && (
        <div className="flex items-center justify-end gap-2 mb-4">
          <button
            type="button"
            onClick={() => scrollByDirection(-1)}
            disabled={!canPrev}
            aria-label={`Previous ${ariaLabel}`}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-xs transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection(1)}
            disabled={!canNext}
            aria-label={`Next ${ariaLabel}`}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-xs transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      <div ref={viewportRef} className="overflow-hidden pb-2">
        <div
          ref={trackRef}
          style={trackStyle}
          tabIndex={0}
          className="flex gap-4 focus:outline-none"
        >
          {manufacturers.map((mfg) => (
            <div
              key={mfg.id}
              className="w-[46%] sm:w-[calc(33.333%-11px)] md:w-[calc(25%-12px)] lg:w-[calc(20%-13px)] flex-shrink-0"
            >
              <Link
                href={mfg.canonicalPath}
                aria-label={`${mfg.name} HVAC manufacturer page`}
                className="bg-white rounded-xl border border-slate-200/90 hover:border-royal/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-4 h-24 flex items-center justify-center group"
              >
                {mfg.logo ? (
                  <div className="relative w-full h-12">
                    <Image
                      src={mfg.logo}
                      alt={`${mfg.name} HVAC manufacturer logo`}
                      fill
                      sizes="(max-width: 640px) 44vw, 180px"
                      className="object-contain object-center group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                ) : (
                  <span className="font-heading font-black text-lg text-navy group-hover:text-royal tracking-tight text-center">
                    {mfg.name}
                  </span>
                )}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
