'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, Droplets, Snowflake, Wrench, Home, Building2 } from 'lucide-react';
import { getAllServices } from '@/lib/routing';
import RelatedServicesCarousel from '@/components/service/RelatedServicesCarousel';
import type { PillarSlug } from '@/types/routing';

const CATEGORY_ORDER: Array<{
  slug: PillarSlug;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    slug: 'heating-service',
    title: 'Heating Services',
    description: 'Furnaces, boilers, heat pumps, radiant heating, and 24/7 winter emergency repairs.',
    icon: Flame,
  },
  {
    slug: 'plumbing-service',
    title: 'Plumbing Services',
    description: 'Drain cleaning, leak detection, water heaters, gas lines, and backflow prevention.',
    icon: Droplets,
  },
  {
    slug: 'cooling-service',
    title: 'Cooling Services',
    description: 'Central air conditioning, ductless mini-splits, coil care, and commercial cooling.',
    icon: Snowflake,
  },
  {
    slug: 'maintenance-service',
    title: 'Maintenance Services',
    description: 'Preventive HVAC tune-ups, brand-specific equipment care, and diagnostic guides.',
    icon: Wrench,
  },
  {
    slug: 'residential-service',
    title: 'Residential Services',
    description: 'Whole-home comfort, indoor air quality, duct sealing, financing, and utility rebates.',
    icon: Home,
  },
  {
    slug: 'commercial-service',
    title: 'Commercial Services',
    description: 'Commercial heating, rooftop units, VRF/VRV zoning, and preventive maintenance contracts.',
    icon: Building2,
  },
];

export default function ServiceCategoriesCarousels() {
  const servicesByPillar = useMemo(() => {
    const all = getAllServices().filter((s) => s.Route_Type !== 'Pillar Hub');
    const grouped = new Map<PillarSlug, typeof all>();
    for (const s of all) {
      const list = grouped.get(s.Pillar_Slug) || [];
      list.push(s);
      grouped.set(s.Pillar_Slug, list);
    }
    return grouped;
  }, []);

  return (
    <section
      id="services-by-category"
      className="py-16 sm:py-20 md:py-24 bg-slate-50 border-t border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest font-black text-royal mb-2 block font-heading">
            Complete HVAC &amp; Plumbing Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy tracking-tight mb-4 font-heading">
            Services We Provide Across Every Category
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed">
            Explore all six service categories below. Every service card links directly to its dedicated page with Long Island &amp; NYC details.
          </p>
        </div>

        <div className="space-y-14">
          {CATEGORY_ORDER.map((cat) => {
            const list = servicesByPillar.get(cat.slug) || [];
            if (list.length === 0) return null;
            const Icon = cat.icon;

            return (
              <div
                key={cat.slug}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-1">
                      <Icon className="w-4 h-4" />
                      <span>{list.length} Services</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-slate-600 font-body mt-1">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    href={`/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EAF4FF] hover:bg-royal text-navy hover:text-white font-extrabold text-xs uppercase tracking-wider font-heading transition-colors flex-shrink-0"
                  >
                    <span>Explore {cat.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <RelatedServicesCarousel
                  services={list}
                  ariaLabel={cat.title}
                  intervalMs={5000}
                  transitionMs={500}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
