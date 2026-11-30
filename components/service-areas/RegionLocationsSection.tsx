'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, Search } from 'lucide-react';
import { getAllLocations } from '@/lib/routing';
import {
  NassauSeal,
  SuffolkSeal,
  QueensSeal,
  BrooklynSeal,
  ManhattanSeal,
  BronxSeal,
} from '@/components/CountyEmblems';
import type { LocationRoute } from '@/types/routing';

interface RegionLocationsSectionProps {
  region: LocationRoute;
}

function getSealForMunicipality(slug: string, regionSlug: string) {
  if (slug === 'queens') return <QueensSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'brooklyn') return <BrooklynSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'manhattan') return <ManhattanSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'the-bronx') return <BronxSeal className="w-10 h-10 flex-shrink-0" />;
  if (regionSlug === 'nassau-county') return <NassauSeal className="w-10 h-10 flex-shrink-0" />;
  if (regionSlug === 'suffolk-county') return <SuffolkSeal className="w-10 h-10 flex-shrink-0" />;
  return <MapPin className="w-8 h-8 text-royal flex-shrink-0" />;
}

export default function RegionLocationsSection({
  region,
}: RegionLocationsSectionProps) {
  const [query, setQuery] = useState('');

  const { groups, totalRegionLocations } = useMemo(() => {
    const all = getAllLocations().filter((l) => l.Region_Slug === region.Region_Slug);
    const munis = all.filter(
      (l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]'
    );
    const leafs = all.filter(
      (l) =>
        l.Dynamic_Route_Pattern ===
        '/service-areas/[region]/[municipality]/[location]'
    );

    const groupMap = new Map<
      string,
      { muni: LocationRoute; children: LocationRoute[] }
    >();

    for (const m of munis) {
      const key = m.Municipality_Slug;
      groupMap.set(key, { muni: m, children: [] });
    }

    for (const leaf of leafs) {
      const key = leaf.Municipality_Slug;
      let entry = groupMap.get(key);
      if (!entry) {
        entry = {
          muni: {
            ...leaf,
            Route_ID: `GROUP-${leaf.Region_Slug}-${leaf.Municipality_Slug}`,
            Location_Name: leaf.Municipality_or_Borough,
            Target_URL_Path: region.Target_URL_Path,
          },
          children: [],
        };
        groupMap.set(key, entry);
      }
      entry.children.push(leaf);
    }

    return {
      groups: Array.from(groupMap.values()),
      totalRegionLocations: munis.length + leafs.length,
    };
  }, [region.Region_Slug, region.Target_URL_Path]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = groups
    .map(({ muni, children }) => {
      const muniMatches = muni.Location_Name.toLowerCase().includes(normalizedQuery);
      const matchingChildren = normalizedQuery
        ? children.filter((c) =>
            c.Location_Name.toLowerCase().includes(normalizedQuery)
          )
        : children;
      return {
        muni,
        children: muniMatches ? children : matchingChildren,
        visible: !normalizedQuery || muniMatches || matchingChildren.length > 0,
      };
    })
    .filter((g) => g.visible);

  return (
    <section
      id="region-locations"
      className="py-12 sm:py-16 md:py-20 bg-white text-slate-800 border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-black text-royal mb-2 block font-heading">
              {region.Location_Name} Service Territory ({totalRegionLocations} Locations)
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-3 font-heading">
              {region.Location_Name} Communities &amp; Neighborhoods We Serve
            </h2>
            <p className="text-base text-slate-600 font-body leading-relaxed">
              {region.Intro_Section_Brief}
            </p>
          </div>

          <div className="relative w-full lg:w-80 flex-shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${region.Location_Name} locations...`}
              aria-label={`Filter ${region.Location_Name} locations`}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-body text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal"
            />
          </div>
        </div>

        <div className="space-y-8">
          {filteredGroups.map(({ muni, children }) => (
            <div
              key={muni.Route_ID}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  {getSealForMunicipality(muni.Municipality_Slug, region.Region_Slug)}
                  <div>
                    <Link
                      href={muni.Target_URL_Path}
                      className="text-xl sm:text-2xl font-black text-navy hover:text-royal font-heading transition-colors"
                    >
                      {muni.Location_Name}
                    </Link>
                    <p className="text-xs text-slate-500 font-body">
                      {children.length} communities served
                    </p>
                  </div>
                </div>
                {muni.Target_URL_Path !== region.Target_URL_Path && (
                  <Link
                    href={muni.Target_URL_Path}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-royal hover:underline uppercase tracking-wider font-heading"
                  >
                    <span>Explore {muni.Location_Name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {children.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
                  {children.map((loc) => (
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
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
