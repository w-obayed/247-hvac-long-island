'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, RotateCcw } from 'lucide-react';
import { getAllLocations, getLocationCoordinates } from '@/lib/routing';
import type { LocationRoute } from '@/types/routing';

export default function ServiceAreasOverviewMap() {
  const { regionHubs, muniHubs, featuredLeafs } = useMemo(() => {
    const all = getAllLocations();
    const regions = all.filter((l) => l.Dynamic_Route_Pattern === '/service-areas/[region]');
    const munis = all.filter(
      (l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]'
    );
    const leafs = all.filter(
      (l) => l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]'
    );
    return {
      regionHubs: regions,
      muniHubs: munis,
      featuredLeafs: leafs,
    };
  }, []);

  const [activeRegionSlug, setActiveRegionSlug] = useState<string>('all');
  const [selectedLoc, setSelectedLoc] = useState<LocationRoute | null>(null);

  const visibleMunis = useMemo(() => {
    if (activeRegionSlug === 'all') return muniHubs;
    return muniHubs.filter((m) => m.Region_Slug === activeRegionSlug);
  }, [activeRegionSlug, muniHubs]);

  const activeCoords = selectedLoc ? getLocationCoordinates(selectedLoc.Route_ID) : undefined;
  const activeQuery = activeCoords
    ? `${activeCoords.lat},${activeCoords.lng}`
    : selectedLoc
      ? `${
          selectedLoc.Municipality_Slug === 'independent-cities'
            ? selectedLoc.Region
            : selectedLoc.Location_Name
        }, NY`
      : activeRegionSlug === 'nassau-county'
        ? 'Nassau County, NY'
        : activeRegionSlug === 'suffolk-county'
          ? 'Suffolk County, NY'
          : activeRegionSlug === 'new-york-city'
            ? 'New York City, NY'
            : 'Long Island, NY';

  const zoom = selectedLoc ? 12 : activeRegionSlug === 'all' ? 9 : 10;

  const handleSelectRegion = (slug: string) => {
    setActiveRegionSlug(slug);
    setSelectedLoc(null);
  };

  return (
    <section
      id="service-areas-map"
      className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-800 border-t border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-black uppercase tracking-wider text-navy mb-3 font-heading">
            <MapPin className="w-3.5 h-3.5 text-royal" />
            <span>Interactive Territory Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight font-heading mb-3">
            Long Island &amp; New York City Service Area Map
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body">
            Select a county, town, or borough below to focus the map across our {featuredLeafs.length} covered communities and jump directly to its local service hub.
          </p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 font-heading">
          <button
            type="button"
            onClick={() => handleSelectRegion('all')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider border transition-colors ${
              activeRegionSlug === 'all' && !selectedLoc
                ? 'bg-royal text-white border-royal shadow-sm'
                : 'bg-white text-navy border-slate-200 hover:border-royal'
            }`}
          >
            All Regions ({featuredLeafs.length})
          </button>
          {regionHubs.map((reg) => (
            <button
              key={reg.Route_ID}
              type="button"
              onClick={() => handleSelectRegion(reg.Region_Slug)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider border transition-colors ${
                activeRegionSlug === reg.Region_Slug
                  ? 'bg-royal text-white border-royal shadow-sm'
                  : 'bg-white text-navy border-slate-200 hover:border-royal'
              }`}
            >
              {reg.Location_Name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Map (Left) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white">
              <div className="h-[360px] sm:h-[450px] w-full relative">
                <iframe
                  key={`${activeQuery}-${zoom}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(activeQuery)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="247 HVAC of Long Island & NYC Service Area Map"
                  className="w-full h-full"
                />
              </div>

              <div className="bg-slate-50 border-t border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="w-5 h-5 text-brightRed flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-navy font-heading truncate">
                      {selectedLoc
                        ? `${selectedLoc.Location_Name}, NY`
                        : activeRegionSlug === 'all'
                          ? 'Long Island & New York City, NY'
                          : `${
                              regionHubs.find((r) => r.Region_Slug === activeRegionSlug)
                                ?.Location_Name || 'Service Area'
                            }, NY`}
                    </p>
                    <p className="text-xs text-slate-500 font-body truncate">
                      {selectedLoc
                        ? `${selectedLoc.Region} • Click to open local hub`
                        : `${muniHubs.length} towns & boroughs • ${featuredLeafs.length} communities`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {(selectedLoc || activeRegionSlug !== 'all') && (
                    <>
                      <Link
                        href={
                          selectedLoc
                            ? selectedLoc.Target_URL_Path
                            : `/service-areas/${activeRegionSlug}`
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white text-xs font-extrabold uppercase tracking-wider font-heading transition-colors"
                      >
                        <span>
                          View{' '}
                          {selectedLoc
                            ? selectedLoc.Location_Name
                            : regionHubs.find((r) => r.Region_Slug === activeRegionSlug)
                                ?.Location_Name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleSelectRegion('all')}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-royal text-xs font-bold text-navy font-heading transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Towns & Boroughs Marker List (Right) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-lg font-extrabold text-navy font-heading">
                Towns &amp; Boroughs ({visibleMunis.length})
              </h3>
              <span className="text-[11px] font-bold uppercase tracking-wider text-royal font-heading">
                Click to Focus Map
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {visibleMunis.map((muni) => {
                const isSelected = selectedLoc?.Route_ID === muni.Route_ID;
                return (
                  <div
                    key={muni.Route_ID}
                    className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-[#EAF4FF] border-royal'
                        : 'bg-slate-50 border-slate-200 hover:border-royal/60'
                    }`}
                  >
                    <Link
                      href={muni.Target_URL_Path}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="text-xs font-bold text-navy group-hover:text-royal group-hover:underline font-heading truncate">
                        {muni.Location_Name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-body truncate">
                        {muni.Region}
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedLoc(muni)}
                      aria-label={`Focus map on ${muni.Location_Name}`}
                      className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${
                        isSelected
                          ? 'bg-royal text-white'
                          : 'bg-white text-royal border border-slate-200 hover:bg-royal hover:text-white'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
