'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, CheckCircle2, Phone, Calendar } from 'lucide-react';
import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import FinalCtaBanner from '@/components/FinalCtaBanner';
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
import ManufacturerLogoMark from './ManufacturerLogoMark';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';
import type { ManufacturerRecord } from '@/types/manufacturer';

interface ManufacturerDirectoryProps {
  manufacturers: ManufacturerRecord[];
}

export default function ManufacturerDirectory({
  manufacturers,
}: ManufacturerDirectoryProps) {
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

      {/* Directory Hero */}
      <section className="relative bg-[#0055E7] text-white py-12 sm:py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] opacity-90 pointer-events-none" />
        <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 z-10">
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
              <li className="text-white font-semibold" aria-current="page">
                Manufacturers
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight mb-4">
            HVAC &amp; Water Heater Manufacturers We Service
          </h1>
          <p className="text-base sm:text-lg text-slate-100 font-body max-w-3xl mb-6">
            Explore the 14 heating, cooling, ductless, boiler, and water-heating brands
            installed, repaired, and maintained by 247 HVAC of Long Island across Nassau
            County, Suffolk County, and NYC.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brightRed hover:bg-brightRed-hover text-white font-black font-heading text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              <span>Call {PHONE_NUMBER}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-black font-heading text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all min-h-[48px]"
            >
              <Calendar className="w-4 h-4" />
              <span>Request Service</span>
            </button>
          </div>
        </div>
      </section>

      {/* 14 Manufacturer Cards Grid */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {manufacturers.map((mfg) => {
              const hasVerifiedBadge = mfg.credentials.some(
                (c) => c.published && c.verificationStatus === 'verified'
              );
              return (
                <Link
                  key={mfg.id}
                  href={mfg.canonicalPath}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-royal/50 shadow-card hover:shadow-card-hover transition-all p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <ManufacturerLogoMark
                        name={mfg.name}
                        logo={mfg.logo}
                        logoAlt={mfg.logoAlt}
                        size="md"
                      />
                      {hasVerifiedBadge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-hvacGreen-light text-hvacGreen text-[11px] font-bold uppercase tracking-wider font-heading">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verified Partner</span>
                        </span>
                      )}
                    </div>

                    <h2 className="text-xl font-black text-navy group-hover:text-royal font-heading mb-1">
                      {mfg.name}
                    </h2>
                    <p className="text-xs font-bold text-royal uppercase tracking-wider font-heading mb-2">
                      {mfg.tagline}
                    </p>
                    <p className="text-sm text-slate-600 font-body leading-relaxed">
                      {mfg.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-royal uppercase tracking-wider font-heading mt-5">
                    <span>View {mfg.name} Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaBanner
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />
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
