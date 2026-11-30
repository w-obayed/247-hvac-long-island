import React from 'react';
import Link from 'next/link';
import {
  Info,
  Layers,
  Wrench,
  Settings,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Hammer,
} from 'lucide-react';
import type { ManufacturerRecord, ManufacturerServiceLink } from '@/types/manufacturer';
import type { ServiceRoute } from '@/types/routing';

interface ManufacturerServiceBlocksProps {
  manufacturer: ManufacturerRecord;
  serviceMap: Map<string, ServiceRoute>;
}

function ServiceBucketSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  serviceMap,
  bgClass,
  icon,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ManufacturerServiceLink[];
  serviceMap: Map<string, ServiceRoute>;
  bgClass: string;
  icon: React.ReactNode;
}) {
  if (items.length === 0) return null;

  return (
    <section id={id} className={`py-12 sm:py-14 border-b border-slate-200 ${bgClass}`}>
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
          {icon}
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-2">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-body max-w-3xl mb-7">
          {subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => {
            const target = serviceMap.get(item.serviceId);
            return (
              <div
                key={`${item.serviceId}-${item.title}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-navy font-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {target && (
                  <Link
                    href={target.Canonical_URL_Path}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-royal hover:text-navy uppercase tracking-wider font-heading mt-5"
                  >
                    <span>{item.anchorText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ManufacturerServiceBlocks({
  manufacturer,
  serviceMap,
}: ManufacturerServiceBlocksProps) {
  return (
    <>
      {/* Section 02 – About the Manufacturer */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
            <Info className="w-4 h-4" />
            <span>Brand Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-6">
            About {manufacturer.name} HVAC Equipment
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-extrabold text-navy font-heading mb-2">
                Manufacturer Background
              </h3>
              <p className="text-sm text-slate-700 font-body leading-relaxed">
                {manufacturer.about.overview}
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-extrabold text-navy font-heading mb-2">
                Product Focus
              </h3>
              <p className="text-sm text-slate-700 font-body leading-relaxed">
                {manufacturer.about.productFocus}
              </p>
            </div>
            <div className="bg-[#EAF4FF]/60 rounded-2xl border border-[#006BFF]/20 p-6">
              <h3 className="text-lg font-extrabold text-navy font-heading mb-2">
                247 HVAC Support Scope
              </h3>
              <p className="text-sm text-slate-700 font-body leading-relaxed">
                {manufacturer.about.equipmentSummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 – Products and Equipment */}
      <section className="py-12 sm:py-14 bg-[#EAF4FF]/45 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
            <Layers className="w-4 h-4" />
            <span>Equipment Categories</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-6">
            {manufacturer.name} Products &amp; Systems We Service
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {manufacturer.equipmentCategories.map((cat) => (
              <div
                key={cat.name}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
              >
                <h3 className="text-base sm:text-lg font-extrabold text-navy font-heading mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm text-slate-600 font-body leading-relaxed">
                  {cat.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04 – Installation Services */}
      <ServiceBucketSection
        id="installation"
        eyebrow="Installation & Replacement"
        title={`${manufacturer.name} Installation Services`}
        subtitle={`Proper sizing, code-compliant venting, and commissioning for new ${manufacturer.name} equipment across Long Island and NYC.`}
        items={manufacturer.installationServices}
        serviceMap={serviceMap}
        bgClass="bg-white"
        icon={<Hammer className="w-4 h-4" />}
      />

      {/* Section 05 – Repair Services */}
      <ServiceBucketSection
        id="repair"
        eyebrow="24/7 Diagnostics & Repair"
        title={`${manufacturer.name} Repair Services`}
        subtitle={`Rapid troubleshooting for ${manufacturer.name} heating, cooling, and water-heating equipment issues.`}
        items={manufacturer.repairServices}
        serviceMap={serviceMap}
        bgClass="bg-slate-50"
        icon={<Wrench className="w-4 h-4" />}
      />

      {/* Section 06 – Maintenance & Inspection */}
      <ServiceBucketSection
        id="maintenance"
        eyebrow="Preventive Care"
        title={`${manufacturer.name} Maintenance & Inspection`}
        subtitle={`Seasonal tune-ups and inspections to keep ${manufacturer.name} systems operating safely and efficiently.`}
        items={manufacturer.maintenanceServices}
        serviceMap={serviceMap}
        bgClass="bg-white"
        icon={<Settings className="w-4 h-4" />}
      />

      {/* Section 07 – Why Choose 247 HVAC */}
      <section className="py-12 sm:py-14 bg-[#003399] text-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brightYellow font-heading mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Why 247 HVAC of Long Island</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-heading mb-7">
            Why Homeowners &amp; Businesses Choose Us for {manufacturer.name}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {manufacturer.whyChoosePoints.map((pt) => (
              <div
                key={pt.title}
                className="bg-white/10 border border-white/15 rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-brightYellow flex-shrink-0" />
                  <h3 className="text-base font-extrabold font-heading text-white">
                    {pt.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-100 font-body leading-relaxed">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
