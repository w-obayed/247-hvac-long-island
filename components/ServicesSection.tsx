'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Flame,
  Snowflake,
  Droplets,
  Wrench,
  Home,
  Building2,
  ArrowRight,
  Calendar,
  CheckCircle2
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  category: 'heating' | 'plumbing' | 'cooling' | 'maintenance' | 'residential' | 'commercial';
  description: string;
  fullDesc?: string;
  image: string;
  icon: any;
  bullets: string[];
  features?: string[];
  href?: string;
}

export const HVAC_SERVICES: ServiceItem[] = [
  {
    id: 'heating',
    title: 'Heating Installation, Repair & Boiler Service',
    badge: 'Heating',
    category: 'heating',
    description:
      'Reliable emergency heat restoration, gas and oil furnace repairs, and high-efficiency hydronic boiler installations engineered for freezing Long Island winters.',
    fullDesc:
      'Reliable emergency heat restoration, gas and oil furnace repairs, and high-efficiency hydronic boiler installations engineered for freezing Long Island winters.',
    image: '/images/services/heating-controls/heating-controls-image-7.jpg',
    icon: Flame,
    bullets: [
      '24/7 emergency furnace and boiler repairs',
      'High-efficiency gas, oil & steam heating replacements',
      'Zone valves, circulator pumps & thermostat diagnostics',
    ],
    features: [
      '24/7 emergency furnace and boiler repairs',
      'High-efficiency gas, oil & steam heating replacements',
      'Zone valves, circulator pumps & thermostat diagnostics',
    ],
    href: '/heating-service',
  },
  {
    id: 'plumbing',
    title: 'Licensed Plumbing Repairs, Piping & Water Heaters',
    badge: 'Plumbing',
    category: 'plumbing',
    description:
      'Fast residential and commercial plumbing solutions—from tankless water heater installations and burst pipe repairs to drain cleaning and main valve replacements.',
    fullDesc:
      'Fast residential and commercial plumbing solutions—from tankless water heater installations and burst pipe repairs to drain cleaning and main valve replacements.',
    image: '/images/services/boilers-water-heaters/boilers-water-heaters-image-10.jpg',
    icon: Droplets,
    bullets: [
      'Tankless & conventional water heater service',
      'Emergency leak detection, pipe & sewer line repairs',
      'Sump pumps, shutoff valves & fixture upgrades',
    ],
    features: [
      'Tankless & conventional water heater service',
      'Emergency leak detection, pipe & sewer line repairs',
      'Sump pumps, shutoff valves & fixture upgrades',
    ],
    href: '/plumbing-service',
  },
  {
    id: 'cooling',
    title: 'Central Air Conditioning & Ductless Mini-Splits',
    badge: 'Cooling',
    category: 'cooling',
    description:
      'Stay cool all summer with high-SEER2 central AC installations, multi-zone ductless mini-split heat pumps, and rapid same-day air conditioning repairs.',
    fullDesc:
      'Stay cool all summer with high-SEER2 central AC installations, multi-zone ductless mini-split heat pumps, and rapid same-day air conditioning repairs.',
    image: '/images/services/air-conditioning-installation/air-conditioning-installation-image-8.jpg',
    icon: Snowflake,
    bullets: [
      'Energy-saving central AC & mini-split installations',
      'Fast troubleshooting for frozen coils & refrigerant leaks',
      'Custom ductwork sizing for balanced room airflow',
    ],
    features: [
      'Energy-saving central AC & mini-split installations',
      'Fast troubleshooting for frozen coils & refrigerant leaks',
      'Custom ductwork sizing for balanced room airflow',
    ],
    href: '/cooling-service',
  },
  {
    id: 'maintenance',
    title: 'Preventive HVAC Tune-Ups & Seasonal Inspections',
    badge: 'Maintenance',
    category: 'maintenance',
    description:
      'Protect your equipment warranty, prevent unexpected breakdowns, and lower monthly utility bills with comprehensive multi-point heating and cooling maintenance.',
    fullDesc:
      'Protect your equipment warranty, prevent unexpected breakdowns, and lower monthly utility bills with comprehensive multi-point heating and cooling maintenance.',
    image: '/images/services/heat-pump-repair/heat-pump-repair-image-10.jpg',
    icon: Wrench,
    bullets: [
      '21-point seasonal heating & AC safety tune-ups',
      'Air filter replacement, coil cleaning & airflow testing',
      'Priority scheduling & annual maintenance plans',
    ],
    features: [
      '21-point seasonal heating & AC safety tune-ups',
      'Air filter replacement, coil cleaning & airflow testing',
      'Priority scheduling & annual maintenance plans',
    ],
    href: '/maintenance-service',
  },
  {
    id: 'residential',
    title: 'Complete Home Comfort & Mechanical Upgrades',
    badge: 'Residential',
    category: 'residential',
    description:
      'Tailored heating, cooling, indoor air quality, and plumbing solutions designed specifically for single-family homes, basements, attics, and multi-family residences.',
    fullDesc:
      'Tailored heating, cooling, indoor air quality, and plumbing solutions designed specifically for single-family homes, basements, attics, and multi-family residences.',
    image: '/images/work-gallery/hvac-installation/residential-hvac-installation-085.jpeg',
    icon: Home,
    bullets: [
      'Whole-home heating & central cooling conversions',
      'Smart zoning, humidifiers & air duct cleaning',
      'Clean, code-compliant residential installations',
    ],
    features: [
      'Whole-home heating & central cooling conversions',
      'Smart zoning, humidifiers & air duct cleaning',
      'Clean, code-compliant residential installations',
    ],
    href: '/residential-service',
  },
  {
    id: 'commercial',
    title: 'Commercial HVAC, Rooftop Units & Facility Service',
    badge: 'Commercial',
    category: 'commercial',
    description:
      'Dependable climate control and mechanical service for offices, retail stores, restaurants, and warehouses with minimal downtime to your daily operations.',
    fullDesc:
      'Dependable climate control and mechanical service for offices, retail stores, restaurants, and warehouses with minimal downtime to your daily operations.',
    image: '/images/work-gallery/commercial-hvac/commercial-rooftop-hvac-029.jpeg',
    icon: Building2,
    bullets: [
      'Commercial rooftop package units (RTUs) & split systems',
      'Heavy-duty commercial boilers, chillers & ductwork',
      'Scheduled preventive contracts & 24/7 rapid dispatch',
    ],
    features: [
      'Commercial rooftop package units (RTUs) & split systems',
      'Heavy-duty commercial boilers, chillers & ductwork',
      'Scheduled preventive contracts & 24/7 rapid dispatch',
    ],
    href: '/commercial-service',
  },
];

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: () => void;
}

export default function ServicesSection({ onSelectService, onOpenBooking }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 text-slate-800">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-xs uppercase tracking-widest font-black text-royal mb-2 block font-heading">
            Comprehensive Climate &amp; Plumbing Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight mb-4 font-heading">
            Our Residential &amp; Commercial HVAC &amp; Plumbing Services in Long Island &amp; NYC
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-body">
            We deliver complete heating, cooling, and plumbing solutions to keep homes and commercial properties across Long Island and New York City safe and comfortable year-round. From 24/7 emergency repairs to high-efficiency system installations and preventive tune-ups, our licensed technicians handle every job with upfront pricing.
          </p>
        </div>

        {/* 6 Professional Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {HVAC_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Service Card Image Container */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Category Pill */}
                  <div className="absolute top-3.5 left-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white shadow-md font-heading uppercase tracking-wider ${
                        service.category === 'heating' ? 'bg-brightRed' : 'bg-royal'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="whitespace-nowrap">{service.badge}</span>
                    </span>
                  </div>
                </div>

                {/* Service Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {service.href ? (
                      <Link href={service.href}>
                        <h3 className="text-[24px] font-bold text-navy mb-2.5 group-hover:text-royal transition-colors font-heading cursor-pointer">
                          {service.title}
                        </h3>
                      </Link>
                    ) : (
                      <h3 className="text-[24px] font-bold text-navy mb-2.5 group-hover:text-royal transition-colors font-heading">
                        {service.title}
                      </h3>
                    )}
                    <p className="text-base text-slate-600 leading-relaxed mb-4 font-body">
                      {service.description}
                    </p>

                    {/* Feature bullets */}
                    <ul className="space-y-1.5 mb-6 font-body">
                      {service.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs sm:text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-hvacGreen flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions: Learn More & Book Now */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 font-heading">
                    {service.href ? (
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-royal-hover group/link font-heading tracking-wide uppercase"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    ) : (
                      <button
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-royal-hover group/link font-heading tracking-wide uppercase"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </button>
                    )}

                    <button
                      onClick={onOpenBooking}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-hvacGreen text-white text-xs sm:text-xs font-black shadow hover:bg-hvacGreen-hover active:scale-95 transition-all font-heading uppercase tracking-wider"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Now</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
