'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Navigation, RotateCcw } from 'lucide-react';
import type { LocationCoordinates, NearbyLocationItem } from '@/lib/routing';
import type { LocationRoute } from '@/types/routing';

interface LocalLocationMapSectionProps {
  route: LocationRoute;
  nearbyLocations: NearbyLocationItem[];
  currentCoordinates?: LocationCoordinates;
}

function formatAreaLabel(loc: LocationRoute): string {
  if (loc.Municipality_Slug === 'independent-cities') {
    return loc.Region;
  }
  return loc.Municipality_or_Borough !== loc.Location_Name
    ? loc.Municipality_or_Borough
    : loc.Region;
}

export default function LocalLocationMapSection({
  route,
  nearbyLocations,
  currentCoordinates,
}: LocalLocationMapSectionProps) {
  const [selectedItem, setSelectedItem] = useState<NearbyLocationItem | null>(null);
  const [zoom, setZoom] = useState<number>(13);

  const activeLocation = selectedItem ? selectedItem.location : route;
  const activeCoords = selectedItem ? selectedItem.coordinates : currentCoordinates;

  const activeQuery = activeCoords
    ? `${activeCoords.lat},${activeCoords.lng}`
    : `${activeLocation.Location_Name}, ${formatAreaLabel(activeLocation)}, NY`;

  const handleSelectNearby = (item: NearbyLocationItem) => {
    setSelectedItem(item);
    setZoom(13);
  };

  const handleReset = () => {
    setSelectedItem(null);
    setZoom(13);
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
            <span>{route.Location_Name} Service Area Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight font-heading mb-3">
            Our {route.Location_Name} HVAC Service Area &amp; Nearby Locations
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body">
            Serving {route.Location_Name} and nearby {route.Region} communities with 24/7 emergency HVAC and plumbing dispatch. Select any marker to focus the map or visit its local page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Map (Left) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
              <div className="h-[360px] sm:h-[460px] w-full relative">
                <iframe
                  key={`${activeQuery}-${zoom}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(activeQuery)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${activeLocation.Location_Name}, NY HVAC Service Area Interactive Map`}
                  className="w-full h-full"
                />
              </div>

              {/* Selected Marker Info Bar */}
              <div className="bg-slate-50 border-t border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="w-5 h-5 text-brightRed flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-navy font-heading truncate">
                      {activeLocation.Location_Name}, NY
                    </p>
                    <p className="text-xs text-slate-500 font-body truncate">
                      {activeLocation.Municipality_or_Borough} • {activeLocation.Region}
                      {activeCoords
                        ? ` (${activeCoords.lat.toFixed(4)}, ${activeCoords.lng.toFixed(4)})`
                        : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {selectedItem ? (
                    <>
                      <Link
                        href={selectedItem.location.Target_URL_Path}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white text-xs font-extrabold uppercase tracking-wider font-heading transition-colors"
                      >
                        <span>View {selectedItem.location.Location_Name}</span>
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
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF4FF] text-royal text-xs font-bold font-heading">
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Primary Service Center</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Service Areas List (Right) */}
          <div className="lg:col-span-5 bg-slate-50 rounded-3xl border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-lg font-extrabold text-navy font-heading">
                Nearby HVAC Service Areas ({nearbyLocations.length})
              </h3>
              <span className="text-[11px] font-bold uppercase tracking-wider text-royal font-heading">
                Focus Map or Visit
              </span>
            </div>

            {/* Current Location Marker Button */}
            <button
              type="button"
              onClick={handleReset}
              className={`w-full mb-3 px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                !selectedItem
                  ? 'bg-royal text-white border-royal shadow-sm'
                  : 'bg-white text-navy border-slate-200 hover:border-royal'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <MapPin
                  className={`w-4 h-4 flex-shrink-0 ${
                    !selectedItem ? 'text-brightYellow' : 'text-brightRed'
                  }`}
                />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold font-heading truncate">
                    {route.Location_Name} (Current Location)
                  </div>
                  <div
                    className={`text-[11px] font-body truncate ${
                      !selectedItem ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {route.Municipality_or_Borough} • {route.Region}
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded font-heading flex-shrink-0 ${
                  !selectedItem
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Center
              </span>
            </button>

            {/* Nearby Locations */}
            <ul className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {nearbyLocations.map((item) => {
                const isSelected = selectedItem?.location.Route_ID === item.location.Route_ID;
                return (
                  <li
                    key={item.location.Route_ID}
                    className={`rounded-xl border transition-colors flex items-center justify-between gap-2 px-3 py-2 ${
                      isSelected
                        ? 'bg-[#EAF4FF] border-royal shadow-xs'
                        : 'bg-white border-slate-200 hover:border-royal/60'
                    }`}
                  >
                    <Link
                      href={item.location.Target_URL_Path}
                      className="flex-1 min-w-0 group"
                    >
                      <div className="text-xs sm:text-sm font-bold text-navy group-hover:text-royal group-hover:underline font-heading truncate">
                        {item.location.Location_Name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-body truncate">
                        {item.location.Municipality_or_Borough}
                        {item.distanceMiles > 0 ? ` • ${item.distanceMiles} mi` : ''}
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleSelectNearby(item)}
                      aria-label={`Focus map on ${item.location.Location_Name}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold font-heading flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-royal text-white'
                          : 'bg-slate-100 hover:bg-royal hover:text-white text-navy'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      <span>Map</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Parent Hub Links */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-heading">
              {route.Sitemap_Parent_URL && (
                <Link
                  href={route.Sitemap_Parent_URL}
                  className="font-extrabold text-royal hover:underline"
                >
                  &larr; {route.Municipality_or_Borough} Hub
                </Link>
              )}
              <Link
                href={`/service-areas/${route.Region_Slug}`}
                className="font-extrabold text-navy hover:text-royal hover:underline"
              >
                All {route.Region} Areas &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
