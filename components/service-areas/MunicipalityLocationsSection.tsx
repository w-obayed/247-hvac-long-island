'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, Search } from 'lucide-react';
import { getAllLocations } from '@/lib/routing';
import {
  NassauSeal,
  SuffolkSeal,
  ManhattanSeal,
  QueensSeal,
  BrooklynSeal,
  BronxSeal,
} from '@/components/CountyEmblems';
import type { LocationRoute } from '@/types/routing';

function MunicipalitySeal({ municipality }: { municipality: LocationRoute }) {
  if (municipality.Region_Slug === 'suffolk-county') {
    return <SuffolkSeal className="w-10 h-10 flex-shrink-0" />;
  }
  switch (municipality.Municipality_Slug) {
    case 'manhattan':
    case 'staten-island':
      return <ManhattanSeal className="w-10 h-10 flex-shrink-0" />;
    case 'queens':
      return <QueensSeal className="w-10 h-10 flex-shrink-0" />;
    case 'brooklyn':
      return <BrooklynSeal className="w-10 h-10 flex-shrink-0" />;
    case 'the-bronx':
      return <BronxSeal className="w-10 h-10 flex-shrink-0" />;
    default:
      return <NassauSeal className="w-10 h-10 flex-shrink-0" />;
  }
}

interface MunicipalityLocationsSectionProps {
  municipality: LocationRoute;
}

export default function MunicipalityLocationsSection({
  municipality,
}: MunicipalityLocationsSectionProps) {
  const [query, setQuery] = useState('');

  const childLocations = useMemo(() => {
    return getAllLocations().filter(
      (l) =>
        l.Region_Slug === municipality.Region_Slug &&
        l.Municipality_Slug === municipality.Municipality_Slug &&
        l.Dynamic_Route_Pattern ===
          '/service-areas/[region]/[municipality]/[location]'
    );
  }, [municipality.Municipality_Slug, municipality.Region_Slug]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleLocations = normalizedQuery
    ? childLocations.filter((c) =>
        c.Location_Name.toLowerCase().includes(normalizedQuery)
      )
    : childLocations;

  return (
    <section
      id="municipality-locations"
      className="py-12 sm:py-16 md:py-20 bg-white text-slate-800 border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-black text-royal mb-2 block font-heading">
              {municipality.Location_Name} Service Territory ({childLocations.length} Locations)
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-3 font-heading">
              {municipality.Location_Name} Communities &amp; Villages We Serve
            </h2>
            <p className="text-base text-slate-600 font-body leading-relaxed">
              {municipality.Intro_Section_Brief}
            </p>
          </div>

          <div className="relative w-full lg:w-80 flex-shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${municipality.Location_Name} locations...`}
              aria-label={`Filter ${municipality.Location_Name} locations`}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-body text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal"
            />
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 mb-5">
            <div className="flex items-center gap-3">
              <MunicipalitySeal municipality={municipality} />
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-navy font-heading">
                  {municipality.Location_Name}
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  {childLocations.length} communities served • {municipality.Region}
                </p>
              </div>
            </div>
            <Link
              href={`/service-areas/${municipality.Region_Slug}`}
              className="text-xs font-extrabold text-royal hover:underline uppercase tracking-wider font-heading"
            >
              &larr; Back to {municipality.Region}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
            {visibleLocations.map((loc) => (
              <Link
                key={loc.Route_ID}
                href={loc.Target_URL_Path}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#EAF4FF] border border-slate-200/90 hover:border-royal/50 text-xs font-semibold text-slate-700 hover:text-navy font-body transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-royal flex-shrink-0" />
                <span className="truncate">{loc.Location_Name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
