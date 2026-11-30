'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  MapPin,
  HelpCircle,
  ChevronDown,
  Wrench,
} from 'lucide-react';
import type { ManufacturerRecord } from '@/types/manufacturer';
import type { LocationRoute, ServiceRoute } from '@/types/routing';

interface ManufacturerRelatedAndAreasProps {
  manufacturer: ManufacturerRecord;
  relatedServices: ServiceRoute[];
  regions: LocationRoute[];
  featuredLocations: LocationRoute[];
}

export default function ManufacturerRelatedAndAreas({
  manufacturer,
  relatedServices,
  regions,
  featuredLocations,
}: ManufacturerRelatedAndAreasProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section 09 – Related HVAC Services */}
      {relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#EAF4FF]/45 border-b border-slate-200">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
              <Wrench className="w-4 h-4" />
              <span>Connected Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-2">
              Related {manufacturer.name} HVAC Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-body mb-7 max-w-3xl">
              Explore the core installation, repair, and maintenance services 247 HVAC
              provides for {manufacturer.name} equipment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.Service_ID}
                  href={srv.Canonical_URL_Path}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-royal/50 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF4FF] text-navy text-[11px] font-bold uppercase tracking-wider font-heading mb-2">
                      {srv.Primary_Pillar}
                    </span>
                    <h3 className="text-lg font-extrabold text-navy group-hover:text-royal font-heading mb-1.5">
                      {srv.Service_Name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-body line-clamp-2">
                      {srv.Meta_Description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-royal uppercase tracking-wider font-heading mt-4">
                    <span>Explore {srv.Service_Name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 10 – Service Areas */}
      <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
            <MapPin className="w-4 h-4" />
            <span>Service Coverage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-2">
            {manufacturer.name} Service Areas Across Long Island &amp; NYC
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body mb-6 max-w-3xl">
            Our technicians dispatch 24/7 for {manufacturer.name} service, repair, and
            installation throughout these regions and municipalities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {regions.map((reg) => (
              <Link
                key={reg.Route_ID}
                href={reg.Target_URL_Path}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-royal hover:bg-[#EAF4FF]/50 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-royal flex-shrink-0" />
                  <span className="font-extrabold text-navy group-hover:text-royal font-heading text-base">
                    {reg.Location_Name}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-royal" />
              </Link>
            ))}
          </div>

          {featuredLocations.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {featuredLocations.map((loc) => (
                <Link
                  key={loc.Route_ID}
                  href={loc.Target_URL_Path}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-royal text-xs font-bold text-navy hover:text-royal font-heading transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-royal" />
                  <span>{loc.Location_Name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 11 – Manufacturer FAQs */}
      {manufacturer.faq.length > 0 && (
        <section className="py-12 sm:py-16 bg-slate-50">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-6">
              {manufacturer.name} Service &amp; Equipment FAQs
            </h2>

            <div className="space-y-3 max-w-4xl">
              {manufacturer.faq.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-extrabold text-navy font-heading text-base sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-royal flex-shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-slate-700 font-body leading-relaxed border-t border-slate-100">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
