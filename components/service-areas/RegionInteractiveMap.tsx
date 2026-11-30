'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, RotateCcw } from 'lucide-react';
import { getAllLocations } from '@/lib/routing';
import type { LocationRoute } from '@/types/routing';

interface RegionInteractiveMapProps {
  region: LocationRoute;
  scope?: 'region' | 'municipality';
}

export default function RegionInteractiveMap({
  region,
  scope = 'region',
}: RegionInteractiveMapProps) {
  const regionLocations = useMemo(() => {
    const all = getAllLocations();
    if (scope === 'municipality') {
      return all.filter(
        (l) =>
          l.Region_Slug === region.Region_Slug &&
          l.Municipality_Slug === region.Municipality_Slug &&
          l.Dynamic_Route_Pattern ===
            '/service-areas/[region]/[municipality]/[location]'
      );
    }
    return all.filter(
      (l) =>
        l.Region_Slug === region.Region_Slug &&
        l.Dynamic_Route_Pattern !== '/service-areas/[region]'
    );
  }, [region.Municipality_Slug, region.Region_Slug, scope]);

  const [selectedLoc, setSelectedLoc] = useState<LocationRoute | null>(null);
  const [zoom, setZoom] = useState<number>(11);

  const activeQuery = selectedLoc
    ? encodeURIComponent(
        `${selectedLoc.Location_Name}, ${
          selectedLoc.Municipality_Slug === 'independent-cities'
            ? `${selectedLoc.Region}, `
            : selectedLoc.Municipality_or_Borough !== selectedLoc.Location_Name
              ? `${selectedLoc.Municipality_or_Borough}, `
              : ''
        }NY`
      )
    : encodeURIComponent(
        `${
          region.Municipality_Slug === 'independent-cities'
            ? region.Region
            : region.Location_Name
        }, NY`
      );

  const handleSelectLocation = (loc: LocationRoute) => {
    setSelectedLoc(loc);
    setZoom(13);
  };

  const handleReset = () => {
    setSelectedLoc(null);
    setZoom(11);
  };

  return (
    <section
      id="location-map"
      className="py-12 sm:py-16 md:py-20 bg-white text-slate-800 border-t border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-black uppercase tracking-wider text-navy mb-3 font-heading">
            <MapPin className="w-3.5 h-3.5 text-royal" />
            <span>Interactive {region.Location_Name} Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight font-heading mb-3">
            Our {region.Location_Name} HVAC Service Areas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body">
            Select any {region.Location_Name} location marker below to focus the map, zoom or pan directly, and open its local service page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Map Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
              <div className="h-[360px] sm:h-[440px] w-full relative">
                <iframe
                  key={`${activeQuery}-${zoom}`}
                  src={`https://maps.google.com/maps?q=${activeQuery}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Our ${region.Location_Name} HVAC Service Areas Interactive Map`}
                  className="w-full h-full"
                />
              </div>

              {/* Selected Marker Info Bar */}
              <div className="bg-slate-50 border-t border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-brightRed flex-shrink-0" />
                  <div>
                    <p className="text-sm font-extrabold text-navy font-heading">
                      {selectedLoc
                        ? `${selectedLoc.Location_Name}, NY`
                        : `${region.Location_Name}, NY`}
                    </p>
                    <p className="text-xs text-slate-500 font-body">
                      {selectedLoc
                        ? `${selectedLoc.Municipality_or_Borough} • ${selectedLoc.Region}`
                        : `Showing ${regionLocations.length} ${region.Location_Name} communities`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {selectedLoc && (
                    <>
                      <Link
                        href={selectedLoc.Target_URL_Path}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white text-xs font-extrabold uppercase tracking-wider font-heading transition-colors"
                      >
                        <span>View {selectedLoc.Location_Name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={handleReset}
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

          {/* Region-Only Location Markers Selector */}
          <div className="lg:col-span-5 bg-slate-50 rounded-3xl border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-lg font-extrabold text-navy font-heading">
                {region.Location_Name} Location Markers ({regionLocations.length})
              </h3>
              <span className="text-[11px] font-bold uppercase tracking-wider text-royal font-heading">
                Click to Focus Map
              </span>
            </div>

            <div className="max-h-[420px] overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {regionLocations.map((loc) => {
                const isSelected = selectedLoc?.Route_ID === loc.Route_ID;
                return (
                  <button
                    key={loc.Route_ID}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-semibold font-body border transition-all ${
                      isSelected
                        ? 'bg-royal text-white border-royal shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-royal hover:text-navy'
                    }`}
                  >
                    <MapPin
                      className={`w-3.5 h-3.5 flex-shrink-0 ${
                        isSelected ? 'text-brightYellow' : 'text-brightRed'
                      }`}
                    />
                    <span className="truncate">{loc.Location_Name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
