import React from 'react';
import Image from 'next/image';

interface ManufacturerLogoMarkProps {
  name: string;
  logo: string | null;
  logoAlt: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ManufacturerLogoMark({
  name,
  logo,
  logoAlt,
  size = 'md',
}: ManufacturerLogoMarkProps) {
  const sizeClasses =
    size === 'lg'
      ? 'w-44 h-16 sm:w-52 sm:h-20 px-4 py-2.5'
      : size === 'sm'
        ? 'w-32 h-12 px-3 py-1.5'
        : 'w-40 h-14 px-3.5 py-2';

  if (logo) {
    return (
      <div
        className={`relative bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-center ${sizeClasses}`}
      >
        <div className="relative w-full h-full">
          <Image
            src={logo}
            alt={logoAlt}
            fill
            unoptimized={logo.endsWith('.svg')}
            sizes="220px"
            className="object-contain object-center"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-center ${sizeClasses}`}
      aria-label={logoAlt}
    >
      <span className="font-heading font-black tracking-tight text-navy text-lg sm:text-xl whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}
