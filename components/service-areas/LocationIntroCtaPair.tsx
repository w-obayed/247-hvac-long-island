'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';

interface LocationIntroCtaPairProps {
  locationName: string;
  onOpenBooking: () => void;
}

function isTextWrapped(el: HTMLElement | null): boolean {
  if (!el) return false;
  const range = document.createRange();
  range.selectNodeContents(el);
  const rects = Array.from(range.getClientRects()).filter(
    (r) => r.width > 0 && r.height > 0
  );
  if (rects.length <= 1) return false;
  const firstTop = rects[0].top;
  return rects.some((r) => Math.abs(r.top - firstTop) > 2);
}

export default function LocationIntroCtaPair({
  locationName,
  onOpenBooking,
}: LocationIntroCtaPairProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureBookRef = useRef<HTMLSpanElement>(null);
  const measurePhoneRef = useRef<HTMLSpanElement>(null);
  const [stackMobile, setStackMobile] = useState(false);

  useLayoutEffect(() => {
    const updateLayout = () => {
      const container = containerRef.current;
      if (!container) return;

      // Only apply wrap-based stacking below the `sm` breakpoint (640px)
      if (window.innerWidth >= 640) {
        setStackMobile(false);
        return;
      }

      const wrapped =
        isTextWrapped(measureBookRef.current) ||
        isTextWrapped(measurePhoneRef.current);
      setStackMobile(wrapped);
    };

    updateLayout();

    const observer = new ResizeObserver(updateLayout);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
    };
  }, [locationName]);

  const mobileButtonClasses =
    'w-full sm:w-auto h-full sm:h-auto min-w-0 min-h-[48px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-6 py-3 rounded-xl font-bold text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-wider text-center leading-tight whitespace-normal sm:whitespace-nowrap';

  return (
    <div ref={containerRef} className="relative pt-2 w-full font-heading">
      {/* Hidden 2-column mobile probe to detect whether either label wraps side by side */}
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-x-0 top-2 -z-10 grid grid-cols-2 items-stretch gap-2.5 sm:hidden"
      >
        <div className={`${mobileButtonClasses} bg-hvacGreen text-white`}>
          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
          <span ref={measureBookRef}>Book Service in {locationName}</span>
        </div>
        <div className={`${mobileButtonClasses} bg-slate-100 text-navy`}>
          <Phone className="w-3.5 h-3.5 flex-shrink-0" />
          <span ref={measurePhoneRef}>{PHONE_NUMBER}</span>
        </div>
      </div>

      <div
        className={`grid ${
          stackMobile ? 'grid-cols-1 auto-rows-fr' : 'grid-cols-2'
        } sm:flex sm:flex-wrap items-stretch gap-2.5 sm:gap-4 w-full`}
      >
        <button
          type="button"
          onClick={onOpenBooking}
          className={`${mobileButtonClasses} bg-hvacGreen hover:bg-hvacGreen-hover text-white shadow-md transition-all`}
        >
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
          <span>Book Service in {locationName}</span>
        </button>

        <a
          href={PHONE_TEL}
          className={`${mobileButtonClasses} bg-slate-100 hover:bg-slate-200 text-navy transition-all`}
        >
          <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-royal flex-shrink-0" />
          <span>{PHONE_NUMBER}</span>
        </a>
      </div>
    </div>
  );
}
