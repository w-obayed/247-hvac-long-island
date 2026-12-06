'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Camera } from 'lucide-react';

import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import EditorialPhotoGallery from '@/components/gallery/EditorialPhotoGallery';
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
import type { GalleryPageConfig } from '@/data/gallery';

interface GalleryPageTemplateProps {
  page: GalleryPageConfig;
}

export default function GalleryPageTemplate({ page }: GalleryPageTemplateProps) {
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

  const isSubGallery = page.slug !== 'index';

  return (
    <div className="min-h-screen flex flex-col bg-white">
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

      <main className="flex-1 flex flex-col">
        {/* ================================================================= */}
        {/* SECTION 1: HERO BANNER                                            */}
        {/* ================================================================= */}
        <section className="relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] flex items-end overflow-hidden bg-navy text-white">
          <Image
            src={page.heroImage}
            alt={page.heroAlt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center scale-[1.02] transition-transform duration-1000 ease-out motion-reduce:transition-none motion-reduce:scale-100"
          />

          {/* Photographic Gradient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/35 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/30 pointer-events-none" />

          <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            {/* Optional Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-200 font-heading mb-4"
            >
              <Link href="/" className="hover:text-electric transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {isSubGallery ? (
                <>
                  <Link href="/gallery" className="hover:text-electric transition-colors">
                    Project Photos
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span className="text-electric font-bold">{page.navLabel}</span>
                </>
              ) : (
                <span className="text-electric font-bold">Project Photos</span>
              )}
            </nav>

            {/* Category Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-electric text-xs font-black uppercase tracking-wider mb-3 font-heading">
              <Camera className="w-3.5 h-3.5 text-brightYellow flex-shrink-0" aria-hidden="true" />
              <span>{page.badgeText}</span>
            </div>

            {/* Page Heading */}
            <h1 className="type-h1 text-white max-w-3xl mb-3">
              {page.title}
            </h1>

            {/* Short Description */}
            <p className="type-lead text-slate-200 max-w-2xl">
              {page.description}
            </p>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 2: MIDDLE IMAGE GALLERY (Editorial / Bento-Masonry Grid)  */}
        {/* ================================================================= */}
        <EditorialPhotoGallery photos={page.photos} />

        {/* ================================================================= */}
        {/* SECTION 3: FINAL CTA                                              */}
        {/* ================================================================= */}
        <FinalCtaBanner
          onOpenBooking={() => setIsBookingOpen(true)}
          onOpenQuote={() => setIsQuoteOpen(true)}
          heading={page.ctaHeading}
          description={page.ctaDescription}
        />
      </main>

      <Footer
        onSelectService={handleSelectServiceByName}
        onOpenArea={handleSelectAreaByName}
      />

      <FloatingActionBar
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCoupon={() => setIsCouponOpen(true)}
      />

      {/* Modals */}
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
    </div>
  );
}
