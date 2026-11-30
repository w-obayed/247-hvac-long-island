'use client';

import React from 'react';
import Image from 'next/image';

interface SliderLogo {
  id: number;
  src: string;
  alt: string;
}

const CERTIFIED_PARTNER_LOGOS: SliderLogo[] = [
  {
    id: 19,
    src: '/247 havc/logo/logo-1.jpg',
    alt: 'Bosch Home Comfort PRO',
  },
  {
    id: 20,
    src: '/247 havc/logo/logo-2.jpg',
    alt: 'Daikin Comfort PRO',
  },
  {
    id: 21,
    src: '/247 havc/logo/logo-3.jpg',
    alt: 'Bosch 2025 Gold Home Comfort PRO',
  },
  {
    id: 22,
    src: '/247 havc/logo/logo-4.jpg',
    alt: 'Fujitsu Airstage Contractor Elite Plus',
  },
  {
    id: 23,
    src: '/247 havc/logo/logo-5.jpg',
    alt: 'Daikin Design PRO Ductless',
  },
  {
    id: 24,
    src: '/247 havc/logo/logo-6.jpg',
    alt: 'Daikin Design PRO VRV',
  },
];

// Unified top-bar carousel: 18 manufacturer brand logos + 6 certified partner logos (24 total)
const MANUFACTURER_LOGOS: SliderLogo[] = [
  ...Array.from({ length: 18 }, (_, i) => ({
    id: i + 1,
    src: `/slider-images/brand-logo-${i + 1}.webp`,
    alt: `HVAC Manufacturer Partner Brand Logo ${i + 1}`,
  })),
  ...CERTIFIED_PARTNER_LOGOS,
];

export default function ManufacturerStrip() {
  // Duplicate the 24 logos to create a seamless infinite continuous marquee loop
  const duplicatedLogos = [...MANUFACTURER_LOGOS, ...MANUFACTURER_LOGOS];

  return (
    <div
      className="w-full bg-white border-b border-slate-200 py-3.5 sm:py-4 overflow-hidden select-none relative z-10"
      aria-label="Authorized HVAC Manufacturer Logos"
    >
      <div className="relative w-full overflow-hidden">
        {/* Continuous Marquee Track */}
        <div className="animate-marquee-continuous flex items-center gap-6 sm:gap-8 md:gap-10">
          {duplicatedLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="flex-shrink-0 flex items-center justify-center w-[160px] sm:w-[180px] md:w-[200px] h-10 sm:h-12 px-3 py-1 transition-transform duration-200 hover:scale-105 cursor-pointer"
              title={logo.alt}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 768px) 180px, 200px"
                  className="object-contain object-center select-none pointer-events-none"
                  priority={idx < 8}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
