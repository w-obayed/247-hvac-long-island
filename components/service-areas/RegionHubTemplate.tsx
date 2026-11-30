'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Phone,
  Calendar,
  FileText,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Star,
} from 'lucide-react';

import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import RegionLocationsSection from '@/components/service-areas/RegionLocationsSection';
import MunicipalityLocationsSection from '@/components/service-areas/MunicipalityLocationsSection';
import ServiceCategoriesCarousels from '@/components/service-areas/ServiceCategoriesCarousels';
import TestimonialsSection from '@/components/TestimonialsSection';
import RegionInteractiveMap from '@/components/service-areas/RegionInteractiveMap';
import Footer from '@/components/Footer';
import FloatingActionBar from '@/components/FloatingActionBar';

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
import type { LocationRoute } from '@/types/routing';

interface RegionHubTemplateProps {
  route: LocationRoute;
  scope?: 'region' | 'municipality';
  imageAvailable?: boolean;
}

export default function RegionHubTemplate({
  route,
  scope = 'region',
  imageAvailable = false,
}: RegionHubTemplateProps) {
  const introImage =
    imageAvailable && route.Image_Public_Path
      ? route.Image_Public_Path
      : '/247 havc/service-areas/Nassau County/mineola-nassau-county-ny-welcome-sign.webp';
  const introAlt =
    route.Image_ALT_Text ||
    `247 HVAC technician servicing heating and cooling systems in ${route.Location_Name}, NY`;
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [isFinancingOpen, setIsFinancingOpen] = useState(false);
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedArea, setSelectedArea] = useState<ServiceAreaItem | null>(null);

  const handleSelectServiceByName = (name: string) => {
    const found = HVAC_SERVICES.find(
      (s) =>
        s.title.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(s.id)
    );
    setSelectedService(found || HVAC_SERVICES[0]);
  };

  const handleSelectAreaByName = (areaName: string) => {
    const found = SERVICE_AREAS.find(
      (a) =>
        a.name.toLowerCase().includes(areaName.toLowerCase()) ||
        areaName.toLowerCase().includes(a.id)
    );
    setSelectedArea(found || SERVICE_AREAS[0]);
  };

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

      {/* 1. EXISTING GEOGRAPHIC BANNER — UNCHANGED */}
      <PageBanner
        id="banner"
        badgeText={`#1 HVAC & Plumbing Services in ${route.Location_Name}`}
        title={route.Banner_H1_Headline || route.Location_Name}
        subtitle={route.Banner_Subheadline}
        bullets={[
          {
            text: 'Our Professional & Reliable Technicians Service This Area',
            icon: <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-brightYellow flex-shrink-0" />,
          },
          {
            text: '24 Hours Emergency Service Available',
            icon: <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-electric flex-shrink-0" />,
          },
          {
            text: `${route.Primary_Keyword || `HVAC Services in ${route.Location_Name}`}`,
            icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-brightYellow flex-shrink-0" />,
          },
        ]}
        extraActions={
          <a
            href={PHONE_TEL}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-white text-[#003399] font-black text-sm sm:text-base shadow-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 font-heading uppercase tracking-wider min-h-[44px]"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-brightRed flex-shrink-0" />
            <span>{route.Banner_Primary_CTA || 'Call Us Now'}</span>
          </a>
        }
        onOpenQuote={() => setIsQuoteOpen(true)}
        quoteButtonLabel="Get A Free Quote"
      />

      {/* 2. SERVICE AREAS — ALL INDIVIDUAL LOCATIONS FOR THIS REGION OR MUNICIPALITY */}
      {scope === 'municipality' ? (
        <MunicipalityLocationsSection municipality={route} />
      ) : (
        <RegionLocationsSection region={route} />
      )}

      {/* 3. EXISTING INTRO SECTION (For Nassau Municipality Subcategory Pages) */}
      {scope === 'municipality' && (
        <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white text-slate-800">
          <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-black uppercase tracking-wider font-heading">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>{route.Location_Name} Heating, Cooling &amp; Plumbing Experts</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight leading-tight font-heading">
                  We Are Proud To Service Our Clients in {route.Location_Name}
                </h2>

                <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed font-body">
                  <p>{route.Intro_Section_Brief}</p>
                  <p>
                    Serving residential and commercial properties throughout {route.Municipality_or_Borough},{' '}
                    {route.Region}, our radio-dispatched service trucks are available 24/7 for emergency repairs, system installations, and preventative maintenance.
                  </p>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 font-heading">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
                    <Clock className="w-8 h-8 text-brightYellow flex-shrink-0" />
                    <div>
                      <span className="text-xl font-black text-navy block leading-none">24/7/365</span>
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Fast Dispatch</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-royal flex-shrink-0" />
                    <div>
                      <span className="text-xl font-black text-navy block leading-none">Licensed</span>
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">&amp; Insured</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
                    <Star className="w-8 h-8 text-brightYellow fill-brightYellow flex-shrink-0" />
                    <div>
                      <span className="text-xl font-black text-navy block leading-none">55+ Years</span>
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Local Experience</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4 font-heading">
                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-bold text-sm uppercase tracking-wider shadow-md transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Service in {route.Location_Name}</span>
                  </button>
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-sm uppercase tracking-wider transition-all"
                  >
                    <Phone className="w-4 h-4 text-royal" />
                    <span>{PHONE_NUMBER}</span>
                  </a>
                </div>
              </div>

              {/* Right Image Container */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
                  <Image
                    src={introImage}
                    alt={introAlt}
                    title={route.Image_Title_Attribute || route.Location_Name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
                    <p className="text-xs font-black text-royal uppercase tracking-wider font-heading">
                      24/7 {route.Location_Name} Dispatch
                    </p>
                    <p className="text-sm font-bold text-navy font-body mt-0.5">
                      Residential &amp; commercial HVAC and plumbing diagnostics and installations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3–8 / 4–9. SIX INDEPENDENT SERVICE CATEGORY CAROUSELS */}
      <ServiceCategoriesCarousels />

      {/* 9. TESTIMONIALS — EXISTING ELFSIGHT REVIEWS */}
      <TestimonialsSection
        id="testimonials"
        badgeText="Verified Customer Reviews"
        heading={`Trusted HVAC & Plumbing Service in ${route.Location_Name}`}
      />

      {/* 10. INTERACTIVE GEOGRAPHIC SERVICE AREAS MAP (THIS AREA ONLY) */}
      <RegionInteractiveMap region={route} scope={scope} />

      {/* 11. EXISTING FINAL CTA — UNCHANGED */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#00BFFF_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brightRed/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-electric text-xs font-black uppercase tracking-wider mb-4 border border-white/15 font-heading">
            <Clock className="w-3.5 h-3.5 text-brightYellow" />
            <span>24/7 Fast Response Across {route.Location_Name}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4 font-heading">
            {route.Contact_Section_Heading ||
              `Need a Reliable & Professional HVAC Service in ${route.Location_Name}`}
          </h2>

          <p className="text-base text-slate-200 max-w-2xl mx-auto leading-relaxed mb-8 font-body">
            Contact our HVAC &amp; plumbing professionals today for dependable heating,
            cooling, and emergency repair services in {route.Location_Name}.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl mx-auto font-heading">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-extrabold text-base shadow-xl active:scale-95 transition-all uppercase tracking-wide"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Now</span>
            </button>

            <a
              href={PHONE_TEL}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-brightYellow hover:bg-brightYellow-hover text-navy font-black text-base shadow-xl active:scale-95 transition-all uppercase tracking-wide"
            >
              <Phone className="w-5 h-5 text-brightRed" />
              <span>Call {PHONE_NUMBER}</span>
            </a>

            <button
              onClick={() => setIsQuoteOpen(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-extrabold text-base shadow-xl border border-white/20 active:scale-95 transition-all uppercase tracking-wide"
            >
              <FileText className="w-5 h-5" />
              <span>Get A Free Quote</span>
            </button>
          </div>
        </div>
      </section>

      {/* 12. EXISTING FOOTER — UNCHANGED */}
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
