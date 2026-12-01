import React from 'react';
import Image from 'next/image';

interface LocationIntroMediaCardProps {
  src: string;
  alt: string;
  title: string;
  locationName: string;
}

export default function LocationIntroMediaCard({
  src,
  alt,
  title,
  locationName,
}: LocationIntroMediaCardProps) {
  return (
    <div className="lg:col-span-5">
      <div className="relative">
        {/* Image Frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
          <Image
            src={src}
            alt={alt}
            title={title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        </div>

        {/* Info Card: Mobile/Tablet = 25% overlap on image bottom / 75% below; Desktop (lg+) = exact original overlay */}
        <div className="relative z-10 mx-3.5 sm:mx-5 -translate-y-1/4 -mb-6 lg:mb-0 lg:translate-y-0 lg:mx-0 lg:absolute lg:bottom-4 lg:left-4 lg:right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200/80 lg:border-white/20">
          <p className="text-xs font-black text-royal uppercase tracking-wider font-heading">
            24/7 {locationName} Dispatch
          </p>
          <p className="text-sm font-bold text-navy font-body mt-0.5">
            Residential &amp; commercial HVAC and plumbing diagnostics and installations.
          </p>
        </div>
      </div>
    </div>
  );
}
