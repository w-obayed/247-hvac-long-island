'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Wrench } from 'lucide-react';
import { useAutoCarousel } from '@/lib/useAutoCarousel';
import type { ServiceRoute } from '@/types/routing';

interface RelatedServicesCarouselProps {
  services: ServiceRoute[];
  ariaLabel: string;
  intervalMs?: number;
  transitionMs?: number;
}

export default function RelatedServicesCarousel({
  services,
  ariaLabel,
  intervalMs = 500,
  transitionMs = 400,
}: RelatedServicesCarouselProps) {
  const {
    viewportRef,
    trackRef,
    trackStyle,
    cloneCount,
    canPrev,
    canNext,
    activeIndex,
    scrollByDirection,
    scrollToIndex,
    containerProps,
  } = useAutoCarousel({
    itemCount: services.length,
    intervalMs,
    transitionMs,
    infinite: true,
  });

  const loopedSlides = useMemo(() => {
    if (cloneCount === 0) {
      return services.map((srv, idx) => ({ srv, key: srv.Service_ID, isClone: false, realIndex: idx }));
    }
    const tail = services.slice(-cloneCount).map((srv, idx) => ({
      srv,
      key: `tail-${srv.Service_ID}-${idx}`,
      isClone: true,
      realIndex: services.length - cloneCount + idx,
    }));
    const main = services.map((srv, idx) => ({
      srv,
      key: srv.Service_ID,
      isClone: false,
      realIndex: idx,
    }));
    const head = services.slice(0, cloneCount).map((srv, idx) => ({
      srv,
      key: `head-${srv.Service_ID}-${idx}`,
      isClone: true,
      realIndex: idx,
    }));
    return [...tail, ...main, ...head];
  }, [cloneCount, services]);

  if (services.length === 0) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      {...containerProps}
    >
      {/* Navigation Arrows */}
      {services.length > 1 && (
        <div className="flex items-center justify-end gap-2.5 mb-5">
          <button
            type="button"
            onClick={() => scrollByDirection(-1)}
            disabled={!canPrev}
            aria-label={`Previous ${ariaLabel}`}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-sm transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection(1)}
            disabled={!canNext}
            aria-label={`Next ${ariaLabel}`}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-sm transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* CSS Transform Viewport & Track */}
      <div ref={viewportRef} className="overflow-hidden pb-3">
        <div
          ref={trackRef}
          style={trackStyle}
          tabIndex={0}
          className="flex gap-5 focus:outline-none"
        >
          {loopedSlides.map(({ srv, key, isClone }) => (
            <div
              key={key}
              aria-hidden={isClone ? true : undefined}
              className="w-[88%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex-shrink-0"
            >
              <Link
                href={srv.Canonical_URL_Path}
                tabIndex={isClone ? -1 : undefined}
                className="h-full bg-white rounded-2xl border border-slate-200/90 hover:border-royal/50 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#EAF4FF] to-slate-100 overflow-hidden">
                    {srv.Image_Public_Path && srv.Image_Status === 'Verified' ? (
                      <Image
                        src={srv.Image_Public_Path}
                        alt={srv.Image_ALT_Text || srv.Service_Name}
                        fill
                        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 48vw, 32vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Wrench className="w-8 h-8 text-royal/60" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy/35 to-transparent pointer-events-none" />
                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-navy text-[11px] font-extrabold uppercase tracking-wider font-heading shadow-xs">
                      {srv.Subcategory}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 pb-3">
                    <h3 className="text-lg sm:text-xl font-extrabold text-navy group-hover:text-royal font-heading mb-2 leading-snug transition-colors">
                      {srv.Service_Name}
                    </h3>
                    <p className="text-sm text-slate-600 font-body line-clamp-3 leading-relaxed">
                      {srv.Meta_Description}
                    </p>
                  </div>
                </div>

                <div className="pb-5 pt-3 border-t border-slate-100 mx-5 sm:mx-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-royal uppercase tracking-wider font-heading">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 font-heading uppercase tracking-wider">
                    {srv.Primary_Pillar}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      {services.length > 1 && (
        <div
          className="flex items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label={`${ariaLabel} slide pagination`}
        >
          {services.map((srv, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={srv.Service_ID}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${srv.Service_Name}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-royal'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
