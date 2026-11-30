'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useAutoCarousel } from '@/lib/useAutoCarousel';
import type { ServiceRoute } from '@/types/routing';

interface ServiceCarouselProps {
  services: ServiceRoute[];
  ariaLabel: string;
}

export default function ServiceCarousel({
  services,
  ariaLabel,
}: ServiceCarouselProps) {
  const {
    viewportRef,
    trackRef,
    trackStyle,
    canPrev,
    canNext,
    scrollByDirection,
    containerProps,
  } = useAutoCarousel({
    itemCount: services.length,
    intervalMs: 500,
    transitionMs: 400,
  });

  if (services.length === 0) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      {...containerProps}
    >
      {/* Carousel Controls */}
      {services.length > 1 && (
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

      {/* CSS Transform Track (500ms interval / 400ms transition + touch/swipe) */}
      <div ref={viewportRef} className="overflow-hidden pb-2">
        <div
          ref={trackRef}
          style={trackStyle}
          tabIndex={0}
          className="flex gap-5 focus:outline-none"
        >
          {services.map((srv) => (
            <div
              key={srv.Service_ID}
              className="w-[86%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex-shrink-0"
            >
              <Link
                href={srv.Canonical_URL_Path}
                className="h-full bg-white rounded-2xl border border-slate-200 hover:border-royal/50 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {srv.Image_Public_Path && srv.Image_Status === 'Verified' && (
                    <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
                      <Image
                        src={srv.Image_Public_Path}
                        alt={srv.Image_ALT_Text || srv.Service_Name}
                        fill
                        sizes="(max-width: 640px) 86vw, (max-width: 1024px) 48vw, 32vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF4FF] text-navy text-[11px] font-bold uppercase tracking-wider font-heading mb-2">
                      {srv.Subcategory}
                    </span>
                    <h3 className="text-lg font-extrabold text-navy group-hover:text-royal font-heading mb-1.5">
                      {srv.Service_Name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-body line-clamp-3 leading-relaxed">
                      {srv.Meta_Description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-royal uppercase tracking-wider font-heading">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
