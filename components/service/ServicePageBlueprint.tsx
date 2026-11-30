'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Wrench,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertTriangle,
  Layers,
  ListChecks,
  Award,
  Clock,
} from 'lucide-react';

import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';
import FloatingActionBar from '@/components/FloatingActionBar';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import RelatedServicesCarousel from '@/components/service/RelatedServicesCarousel';
import ServiceFAQSection from '@/components/service/ServiceFAQSection';
import ManufacturerCarousel from '@/components/manufacturer/ManufacturerCarousel';
import QuoteModal from '@/components/Modals/QuoteModal';
import BookingModal from '@/components/Modals/BookingModal';
import CouponModal from '@/components/Modals/CouponModal';
import FinancingModal from '@/components/Modals/FinancingModal';
import MaintenanceModal from '@/components/Modals/MaintenanceModal';
import ServiceDetailModal from '@/components/Modals/ServiceDetailModal';
import ServiceAreaModal from '@/components/Modals/ServiceAreaModal';
import { HVAC_SERVICES, ServiceItem } from '@/components/ServicesSection';
import { SERVICE_AREAS, ServiceAreaItem } from '@/components/ServiceAreasSection';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';
import type { ServiceRoute, LocationRoute } from '@/types/routing';
import type { ManufacturerRecord } from '@/types/manufacturer';
import type { ServiceContentRecord } from '@/types/service-content';

interface ServicePageBlueprintProps {
  service: ServiceRoute;
  content: ServiceContentRecord;
  relatedServices: ServiceRoute[];
  otherPillarHubs?: ServiceRoute[];
  relatedManufacturers?: ManufacturerRecord[];
  regionHubs: LocationRoute[];
  imageAvailable: boolean;
}

const HUB_SECTION_TITLES: Record<string, string> = {
  'heating-service': 'Our Heating Services',
  'cooling-service': 'Our Cooling Services',
  'plumbing-service': 'Our Plumbing Services',
  'maintenance-service': 'Our HVAC Maintenance Services',
  'residential-service': 'Our Residential HVAC Services',
  'commercial-service': 'Our Commercial HVAC Services',
};

export default function ServicePageBlueprint({
  service,
  content,
  relatedServices,
  otherPillarHubs = [],
  relatedManufacturers = [],
  regionHubs,
  imageAvailable,
}: ServicePageBlueprintProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [isFinancingOpen, setIsFinancingOpen] = useState(false);
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedArea, setSelectedArea] = useState<ServiceAreaItem | null>(null);

  const handleSelectServiceByName = (name: string) => {
    const found = HVAC_SERVICES.find(
      (s) => s.title.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(s.id)
    );
    setSelectedService(found || HVAC_SERVICES[0]);
  };

  const handleSelectAreaByName = (areaName: string) => {
    const found = SERVICE_AREAS.find(
      (a) => a.name.toLowerCase().includes(areaName.toLowerCase()) || areaName.toLowerCase().includes(a.id)
    );
    setSelectedArea(found || SERVICE_AREAS[0]);
  };

  const isHub = service.Route_Type === 'Pillar Hub';
  const displayName = isHub ? service.Primary_Pillar : service.Service_Name;
  const hubServicesHeading =
    HUB_SECTION_TITLES[service.Pillar_Slug] || content.solutionsHeading;

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <ManufacturerStrip />
      <MainHeader
        onOpenQuote={() => setIsQuoteOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <Navbar
        onSelectService={handleSelectServiceByName}
        onOpenCoupon={() => setIsCouponOpen(true)}
        onOpenFinancing={() => setIsFinancingOpen(true)}
        onOpenMaintenance={() => setIsMaintenanceOpen(true)}
        onOpenArea={handleSelectAreaByName}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenPhotos={() => setIsQuoteOpen(true)}
      />

      {/* Section 01 — Homepage-Style Service / Category Banner */}
      <section className="relative bg-[#0055E7] text-white overflow-hidden py-8 sm:py-12 md:py-16 lg:py-20">
        {/* Background Banner Image with Homepage-Style Soft Gradient Blend */}
        {content.bannerImage && (
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-2/3 h-full z-0 opacity-60 sm:opacity-75 lg:opacity-85 overflow-hidden pointer-events-none">
            <Image
              src={content.bannerImage}
              alt={content.bannerImageAlt}
              fill
              priority
              className="object-cover object-center lg:object-right"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0055E7] via-[#0055E7]/65 sm:via-[#0055E7]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0055E7] sm:from-[#0055E7]/80 via-transparent to-transparent" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0055E7] via-[#0055E7]/90 sm:via-[#0055E7]/80 via-50% to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#006BFF_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none z-10" />

        <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 z-20">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-200 font-body">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-electric" />
              </li>
              <li>
                <Link href={`/${service.Pillar_Slug}`} className="hover:text-white hover:underline">
                  {service.Primary_Pillar}
                </Link>
              </li>
              {!isHub && (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="w-3.5 h-3.5 text-electric" />
                  </li>
                  <li aria-current="page" className="font-bold text-white">
                    {service.Service_Name}
                  </li>
                </>
              )}
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start text-left w-full">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brightRed text-white font-black text-xs uppercase tracking-wider mb-3.5 shadow-lg font-heading">
                <span className="w-2 h-2 rounded-full bg-white animate-ping flex-shrink-0" />
                <span>{service.Primary_Pillar} • Long Island &amp; NYC</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] mb-4 text-white font-heading">
                {service.H1_Heading}
              </h1>

              <p className="text-base text-slate-100 max-w-2xl leading-relaxed mb-5 sm:mb-6 font-body">
                {content.heroIntro}
              </p>

              {/* Four Trust Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl mb-6 sm:mb-8">
                <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm px-3.5 py-2.5 rounded-lg border border-white/10">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-electric flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white font-heading">
                    Residential &amp; Commercial
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm px-3.5 py-2.5 rounded-lg border border-white/10">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-brightYellow flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white font-heading">
                    24/7 Emergency Dispatch
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto font-heading">
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25843D] hover:bg-[#1D6B31] text-white font-black text-sm sm:text-base shadow-xl transition-all uppercase tracking-wider min-h-[48px]"
                >
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Request Service</span>
                </button>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brightRed hover:bg-brightRed-hover text-white font-black text-sm sm:text-base shadow-xl transition-all uppercase tracking-wider min-h-[48px]"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
              </div>
            </div>

            {/* Right Column Dispatch Card */}
            <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
              <div className="rounded-2xl border border-white/20 bg-navy/75 backdrop-blur-md p-6 shadow-2xl">
                <p className="text-xs uppercase tracking-wider font-extrabold text-electric font-heading mb-1">
                  24/7 Local Dispatch
                </p>
                <h2 className="text-2xl font-bold text-white font-heading mb-2.5">
                  {displayName}
                </h2>
                <p className="text-xs text-slate-200 font-body mb-4 leading-relaxed">
                  Serving Nassau County, Suffolk County, and all 5 NYC boroughs with
                  upfront estimates and responsive field technicians.
                </p>
                <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <p className="text-[11px] uppercase font-bold text-slate-300 font-heading">
                    Direct 24/7 Line
                  </p>
                  <a
                    href={PHONE_TEL}
                    className="text-2xl xl:text-3xl font-black text-brightYellow hover:underline font-heading leading-tight whitespace-nowrap"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — Introduction (Text Left, Image Right) */}
      <section className="py-12 sm:py-16 bg-white text-slate-800 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-widest font-black text-royal font-heading">
                {service.Subcategory} • {service.Primary_Pillar}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mt-1 mb-4">
                {content.introHeading}
              </h2>
              <div className="space-y-4 text-base text-slate-600 leading-relaxed font-body mb-6">
                {content.introParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-heading text-sm font-bold text-navy mb-6">
                {content.introHighlights.map((hl) => (
                  <div key={hl} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-hvacGreen flex-shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-royal hover:bg-royal-hover text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider font-heading shadow-sm transition-colors"
              >
                <span>Get A Free Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] bg-[#EAF4FF] flex items-center justify-center">
                {imageAvailable && service.Image_Public_Path ? (
                  <Image
                    src={service.Image_Public_Path}
                    alt={service.Image_ALT_Text || service.Service_Name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                ) : (
                  <div className="p-8 text-center">
                    <Wrench className="w-10 h-10 text-royal mx-auto mb-3" />
                    <p className="text-base font-extrabold text-navy font-heading">
                      {displayName}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 font-body">
                      {service.Primary_Pillar} • Long Island &amp; NYC
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Related HVAC Services Carousel (Individual) */}
      {!isHub && relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#EAF4FF]/45 text-slate-800 border-b border-slate-200">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                Related {service.Primary_Pillar} Services
              </h2>
              <Link
                href={`/${service.Pillar_Slug}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-royal hover:underline uppercase tracking-wider font-heading"
              >
                <span>All {service.Primary_Pillar} Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {service.Service_ID === 'SRV-054' ? (
              <RelatedServicesCarousel
                services={relatedServices}
                ariaLabel={`Related ${service.Primary_Pillar} Services`}
              />
            ) : (
              <ServiceCarousel
                services={relatedServices}
                ariaLabel={`Related ${service.Primary_Pillar} Services`}
              />
            )}
          </div>
        </section>
      )}

      {/* Category Services Carousel (Hub) OR Our Solutions Cards (Individual) */}
      <section className="py-12 sm:py-16 bg-slate-50 text-slate-800 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-6">
            <span className="text-xs uppercase tracking-widest font-black text-royal font-heading">
              {isHub ? `${service.Primary_Pillar} Services` : 'Tailored Solutions'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mt-1 mb-2">
              {isHub ? hubServicesHeading : content.solutionsHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-body">
              {content.solutionsIntro}
            </p>
          </div>

          {isHub ? (
            <ServiceCarousel
              services={relatedServices}
              ariaLabel={hubServicesHeading}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.solutions.map((sol) => (
                <div
                  key={sol.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF4FF] text-navy text-[11px] font-bold uppercase tracking-wider font-heading mb-3">
                      {sol.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-navy font-heading mb-2">
                      {sol.title}
                    </h3>
                    <p className="text-sm text-slate-600 font-body leading-relaxed">
                      {sol.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 04 — Common Problems We Fix */}
      <section className="py-12 sm:py-16 bg-white text-slate-800 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-black text-brightRed font-heading">
              <AlertTriangle className="w-4 h-4" />
              <span>Diagnostic Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mt-1 mb-2">
              {content.problemsHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-body">
              {content.problemsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.problems.map((prob) => (
              <div
                key={prob.title}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-brightRed/10 text-brightRed flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-navy font-heading mb-1">
                    {prob.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-body leading-relaxed">
                    {prob.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 — Our Service Process */}
      <section className="py-12 sm:py-16 bg-[#EAF4FF]/45 text-slate-800 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-black text-royal font-heading mb-1">
            <ListChecks className="w-4 h-4" />
            <span>Step-by-Step Approach</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-8">
            {content.processHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {content.processSteps.map((st) => (
              <div
                key={st.step}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
              >
                <span className="inline-block text-2xl font-black text-royal font-heading mb-2">
                  {st.step}
                </span>
                <h3 className="text-base font-extrabold text-navy font-heading mb-1.5">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-body leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06 — Systems and Equipment We Service */}
      <section className="py-12 sm:py-14 bg-white text-slate-800 border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-black text-royal font-heading mb-1">
            <Layers className="w-4 h-4" />
            <span>Supported Equipment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-7">
            {content.equipmentHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.equipmentItems.map((eq) => (
              <div
                key={eq.name}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-5"
              >
                <h3 className="text-base sm:text-lg font-extrabold text-navy font-heading mb-1.5">
                  {eq.name}
                </h3>
                <p className="text-sm text-slate-600 font-body leading-relaxed">
                  {eq.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07 — Trusted HVAC Brands We Service (Improved Manufacturer Logo Design) */}
      {relatedManufacturers.length > 0 && (
        <section className="py-12 sm:py-14 bg-slate-50 text-slate-800 border-b border-slate-200">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-black text-royal font-heading mb-1">
                  <Award className="w-4 h-4" />
                  <span>Manufacturer Equipment Support</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                  Trusted HVAC Brands We Service
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-body mt-1">
                  Select a manufacturer below to explore brand-specific {displayName.toLowerCase()} capabilities.
                </p>
              </div>
              <Link
                href="/manufacturers"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-royal hover:underline uppercase tracking-wider font-heading flex-shrink-0"
              >
                <span>View All 14 Manufacturers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <ManufacturerCarousel
              manufacturers={relatedManufacturers}
              ariaLabel="Trusted HVAC Brands We Service"
            />
          </div>
        </section>
      )}

      {/* Section 08 — Why Choose 247 HVAC */}
      <section className="py-12 sm:py-14 bg-[#003399] text-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-black text-brightYellow font-heading mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Why 247 HVAC of Long Island</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-heading mb-7">
            Why Property Owners Choose Us for {displayName}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.whyChoosePoints.map((pt) => (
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
                  {pt.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Elfsight) */}
      <TestimonialsSection
        id="testimonials"
        badgeText="Verified Customer Reviews"
        heading={`Customer Reviews for Our ${service.Primary_Pillar}`}
      />

      {/* Section 10 — Service Areas */}
      <section className="py-10 sm:py-12 bg-white text-slate-800 border-t border-b border-slate-200">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-royal flex-shrink-0" />
              <div>
                <h2 className="text-lg font-extrabold text-navy font-heading">
                  {displayName} Across Long Island &amp; NYC
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-body">
                  Select your region to view local dispatch coverage.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {regionHubs.map((hub) => (
                <Link
                  key={hub.Route_ID}
                  href={hub.Target_URL_Path}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-royal text-xs font-bold text-navy hover:text-royal font-heading transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-royal" />
                  <span>{hub.Location_Name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Service Categories (Hub) */}
      {isHub && otherPillarHubs.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#EAF4FF]/45 text-slate-800 border-b border-slate-200">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-6">
              Related Service Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {otherPillarHubs.map((hub) => (
                <Link
                  key={hub.Service_ID}
                  href={hub.Canonical_URL_Path}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-royal/40 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-lg font-extrabold text-navy group-hover:text-royal font-heading mb-1.5">
                      {hub.Primary_Pillar}
                    </h3>
                    <p className="text-xs text-slate-600 font-body line-clamp-2">
                      {hub.Meta_Description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-royal uppercase tracking-wider font-heading mt-4">
                    <span>Explore Category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 12 — Frequently Asked Questions */}
      <ServiceFAQSection
        displayName={displayName}
        faqs={content.faqs}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Section 13 — Final CTA */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] text-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading mb-3">
            {content.finalCtaHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-100 font-body max-w-2xl mx-auto mb-7">
            {content.finalCtaDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-heading">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brightRed hover:bg-brightRed-hover text-white font-black text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              <span>Call {PHONE_NUMBER}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-black text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
            >
              <Calendar className="w-4 h-4" />
              <span>Request Service</span>
            </button>
          </div>
        </div>
      </section>

      <Footer onSelectService={handleSelectServiceByName} onOpenArea={handleSelectAreaByName} />
      <FloatingActionBar
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCoupon={() => setIsCouponOpen(true)}
      />

      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <CouponModal
        isOpen={isCouponOpen}
        onClose={() => setIsCouponOpen(false)}
        onBookWithCoupon={() => setIsBookingOpen(true)}
      />
      <FinancingModal
        isOpen={isFinancingOpen}
        onClose={() => setIsFinancingOpen(false)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <MaintenanceModal
        isOpen={isMaintenanceOpen}
        onClose={() => setIsMaintenanceOpen(false)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <ServiceAreaModal
        area={selectedArea}
        onClose={() => setSelectedArea(null)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
    </main>
  );
}
