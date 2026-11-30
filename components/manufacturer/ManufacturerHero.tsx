import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Phone, Calendar, Wrench } from 'lucide-react';
import ManufacturerLogoMark from './ManufacturerLogoMark';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';
import type { ManufacturerRecord } from '@/types/manufacturer';

interface ManufacturerHeroProps {
  manufacturer: ManufacturerRecord;
  onOpenBooking: () => void;
}

export default function ManufacturerHero({
  manufacturer,
  onOpenBooking,
}: ManufacturerHeroProps) {
  return (
    <section className="relative bg-[#0055E7] text-white overflow-hidden py-10 sm:py-14 md:py-16 lg:py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] opacity-90 pointer-events-none" />
      <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-200 font-body">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-electric" />
            </li>
            <li>
              <Link href="/manufacturers" className="hover:text-white hover:underline">
                Manufacturers
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-electric" />
            </li>
            <li className="text-white font-semibold" aria-current="page">
              {manufacturer.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-4">
              <ManufacturerLogoMark
                name={manufacturer.name}
                logo={manufacturer.logo}
                logoAlt={manufacturer.logoAlt}
                size="lg"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider font-heading text-brightYellow">
                <Wrench className="w-3.5 h-3.5" />
                {manufacturer.name} Equipment Support
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight leading-tight mb-4">
              {manufacturer.seo.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-100 font-body leading-relaxed mb-3 max-w-2xl">
              {manufacturer.description}
            </p>
            <p className="text-sm text-electric font-semibold font-heading uppercase tracking-wider mb-6">
              {manufacturer.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brightRed hover:bg-brightRed-hover text-white font-black font-heading text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {PHONE_NUMBER}</span>
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-black font-heading text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Service</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-navy-dark">
              <Image
                src={manufacturer.heroImage}
                alt={manufacturer.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
