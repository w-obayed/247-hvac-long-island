'use client';

import React, { useState } from 'react';
import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import Breadcrumb from '@/components/Breadcrumb';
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

import ManufacturerHero from './ManufacturerHero';
import ManufacturerServiceBlocks from './ManufacturerServiceBlocks';
import ManufacturerCredentials from './ManufacturerCredentials';
import ManufacturerRelatedAndAreas from './ManufacturerRelatedAndAreas';

import type { ManufacturerRecord } from '@/types/manufacturer';
import type { LocationRoute, ServiceRoute } from '@/types/routing';

interface ManufacturerPageTemplateProps {
  manufacturer: ManufacturerRecord;
  relatedServices: ServiceRoute[];
  regions: LocationRoute[];
  featuredLocations: LocationRoute[];
}

export default function ManufacturerPageTemplate({
  manufacturer,
  relatedServices,
  regions,
  featuredLocations,
}: ManufacturerPageTemplateProps) {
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

  const serviceMap = new Map(relatedServices.map((s) => [s.Service_ID, s]));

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

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Manufacturers', href: '/manufacturers' },
          { label: manufacturer.name },
        ]}
      />

      {/* Section 01 – Manufacturer Hero */}
      <ManufacturerHero
        manufacturer={manufacturer}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Sections 02–07 – About, Equipment, Installation, Repair, Maintenance, Why Choose */}
      <ManufacturerServiceBlocks
        manufacturer={manufacturer}
        serviceMap={serviceMap}
      />

      {/* Section 08 – Verified Credentials */}
      <ManufacturerCredentials manufacturer={manufacturer} />

      {/* Sections 09–11 – Related Services, Service Areas, Manufacturer FAQs */}
      <ManufacturerRelatedAndAreas
        manufacturer={manufacturer}
        relatedServices={relatedServices}
        regions={regions}
        featuredLocations={featuredLocations}
      />

      {/* Section 12 – Final CTA */}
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
