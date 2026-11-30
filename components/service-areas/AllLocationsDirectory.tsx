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

function getSealForMunicipality(slug: string, regionSlug: string) {
  if (slug === 'queens') return <QueensSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'brooklyn') return <BrooklynSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'manhattan') return <ManhattanSeal className="w-10 h-10 flex-shrink-0" />;
  if (slug === 'the-bronx') return <BronxSeal className="w-10 h-10 flex-shrink-0" />;
  if (regionSlug === 'nassau-county') return <NassauSeal className="w-10 h-10 flex-shrink-0" />;
  if (regionSlug === 'suffolk-county') return <SuffolkSeal className="w-10 h-10 flex-shrink-0" />;
  return <MapPin className="w-8 h-8 text-royal flex-shrink-0" />;
}

export default function AllLocationsDirectory() {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [query, setQuery] = useState('');

  const { regions, municipalitiesByRegion, childrenByMunicipality, totalCount } = useMemo(() => {
    const all = getAllLocations();
    const regs = all.filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]');
    const munis = all.filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]');
    const leafs = all.filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]');

    const mByR = new Map<string, LocationRoute[]>();
    const existingMuniKeys = new Set<string>();
    for (const m of munis) {
      const list = mByR.get(m.Region_Slug) || [];
      list.push(m);
      mByR.set(m.Region_Slug, list);
      existingMuniKeys.add(`${m.Region_Slug}::${m.Municipality_Slug}`);
    }

    const cByM = new Map<string, LocationRoute[]>();
    for (const c of leafs) {
      const key = `${c.Region_Slug}::${c.Municipality_Slug}`;
      const list = cByM.get(key) || [];
      list.push(c);
      cByM.set(key, list);

      if (!existingMuniKeys.has(key)) {
        existingMuniKeys.add(key);
        const regList = mByR.get(c.Region_Slug) || [];
        regList.push({
          ...c,
          Route_ID: `GROUP-${c.Region_Slug}-${c.Municipality_Slug}`,
          Location_Name: c.Municipality_or_Borough,
          Target_URL_Path: `/service-areas/${c.Region_Slug}`,
        });
        mByR.set(c.Region_Slug, regList);
      }
    }

    return {
      regions: regs,
      municipalitiesByRegion: mByR,
      childrenByMunicipality: cByM,
      totalCount: all.length,
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleRegions = regions.filter(
    (r) => selectedRegion === 'all' || r.Region_Slug === selectedRegion
  );

  return (
    <section id="areas" className="py-14 sm:py-18 md:py-22 bg-white text-slate-800">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Section Main Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="text-xs uppercase tracking-widest font-black text-royal mb-2 block font-heading">
            Our Complete Service Territory ({totalCount} Locations)
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy tracking-tight mb-4 font-heading">
            Areas We Serve
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed">
            247 HVAC of Long Island provides 24/7 heating, cooling, and plumbing services across Nassau County, Suffolk County, and New York City. Select any county, municipality, or neighborhood below.
          </p>
        </div>

        {/* Region Filter Tabs & Quick Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 bg-slate-50 border border-slate-200 rounded-2xl p-4">
          <div className="flex flex-wrap items-center gap-2 font-heading">
            <button
              type="button"
              onClick={() => setSelectedRegion('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors ${
                selectedRegion === 'all'
                  ? 'bg-navy text-white shadow-xs'
                  : 'bg-white text-navy border border-slate-200 hover:border-royal'
              }`}
            >
              All Regions ({totalCount})
            </button>
            {regions.map((reg) => (
              <button
                key={reg.Route_ID}
                type="button"
                onClick={() => setSelectedRegion(reg.Region_Slug)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors ${
                  selectedRegion === reg.Region_Slug
                    ? 'bg-royal text-white shadow-xs'
                    : 'bg-white text-navy border border-slate-200 hover:border-royal'
                }`}
              >
                {reg.Location_Name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter towns or neighborhoods..."
              aria-label="Filter service area locations"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-body text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal"
            />
          </div>
        </div>

        {/* Regions -> Municipalities -> All Canonical Locations */}
        <div className="space-y-12">
          {visibleRegions.map((reg) => {
            const munis = municipalitiesByRegion.get(reg.Region_Slug) || [];
            const filteredMunis = munis
              .map((m) => {
                const key = `${m.Region_Slug}::${m.Municipality_Slug}`;
                const children = childrenByMunicipality.get(key) || [];
                const matchingChildren = normalizedQuery
                  ? children.filter((c) =>
                      c.Location_Name.toLowerCase().includes(normalizedQuery)
                    )
                  : children;
                const muniMatches = m.Location_Name.toLowerCase().includes(normalizedQuery);
                return {
                  muni: m,
                  children: muniMatches ? children : matchingChildren,
                  visible: !normalizedQuery || muniMatches || matchingChildren.length > 0,
                };
              })
              .filter((x) => x.visible);

            if (filteredMunis.length === 0) return null;

            return (
              <div
                key={reg.Route_ID}
                id={reg.Region_Slug}
                className="bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs scroll-mt-24"
              >
                {/* Region Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
                  <div className="flex items-center gap-4">
                    {reg.Region_Slug === 'nassau-county' && (
                      <NassauSeal className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0" />
                    )}
                    {reg.Region_Slug === 'suffolk-county' && (
                      <SuffolkSeal className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0" />
                    )}
                    {reg.Region_Slug === 'new-york-city' && (
                      <ManhattanSeal className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0" />
                    )}
                    <div>
                      <span className="text-xs uppercase tracking-widest font-black text-royal font-heading">
                        Regional Hub
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                        {reg.Location_Name}
                      </h3>
                    </div>
                  </div>
                  <Link
                    href={reg.Target_URL_Path}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-extrabold text-xs uppercase tracking-wider font-heading shadow-xs transition-colors"
                  >
                    <span>Explore {reg.Location_Name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Municipalities & Their Locations */}
                <div className="space-y-8">
                  {filteredMunis.map(({ muni, children }) => (
                    <div
                      key={muni.Route_ID}
                      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
                        <div className="flex items-center gap-3">
                          {getSealForMunicipality(muni.Municipality_Slug, muni.Region_Slug)}
                          <div>
                            <Link
                              href={muni.Target_URL_Path}
                              className="text-lg sm:text-xl font-black text-navy hover:text-royal font-heading transition-colors"
                            >
                              {muni.Location_Name}
                            </Link>
                            <p className="text-xs text-slate-500 font-body">
                              {children.length} communities served
                            </p>
                          </div>
                        </div>
                        <Link
                          href={muni.Target_URL_Path}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-royal hover:underline uppercase tracking-wider font-heading"
                        >
                          <span>View {muni.Location_Name}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      {children.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                          {children.map((loc) => (
                            <Link
                              key={loc.Route_ID}
                              href={loc.Target_URL_Path}
                              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-[#EAF4FF] border border-slate-200/80 hover:border-royal/40 text-xs font-semibold text-slate-700 hover:text-navy font-body transition-colors"
                            >
                              <MapPin className="w-3 h-3 text-royal flex-shrink-0" />
                              <span className="truncate">{loc.Location_Name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
