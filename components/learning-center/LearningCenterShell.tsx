'use client';

import React, { useState } from 'react';
import ManufacturerStrip from '@/components/ManufacturerStrip';
import MainHeader from '@/components/MainHeader';
import Navbar from '@/components/Navbar';
import Breadcrumb, { BreadcrumbItem } from '@/components/Breadcrumb';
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
import { trackLearningCenterEvent } from '@/lib/analytics';

export interface LearningCenterActions {
  openBooking: (source?: string) => void;
  openQuote: (source?: string) => void;
  openMaintenance: (source?: string) => void;
}

interface LearningCenterShellProps {
  breadcrumbs: BreadcrumbItem[];
  children: (actions: LearningCenterActions) => React.ReactNode;
}

export default function LearningCenterShell({
  breadcrumbs,
  children,
}: LearningCenterShellProps) {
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

  const actions: LearningCenterActions = {
    openBooking: (source = 'learning-center') => {
      trackLearningCenterEvent('learning_center_request_service_click', { source });
      setIsBookingOpen(true);
    },
    openQuote: (source = 'learning-center') => {
      trackLearningCenterEvent('learning_center_estimate_click', { source });
      setIsQuoteOpen(true);
    },
    openMaintenance: (source = 'learning-center') => {
      trackLearningCenterEvent('learning_center_schedule_maintenance_click', { source });
      setIsMaintenanceOpen(true);
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ManufacturerStrip />

      <MainHeader
        onOpenQuote={() => actions.openQuote('header')}
        onOpenBooking={() => actions.openBooking('header')}
      />

      <Navbar
        onSelectService={handleSelectServiceByName}
        onOpenCoupon={() => setIsCouponOpen(true)}
        onOpenFinancing={() => setIsFinancingOpen(true)}
        onOpenMaintenance={() => actions.openMaintenance('navbar')}
        onOpenArea={handleSelectAreaByName}
        onOpenBooking={() => actions.openBooking('navbar')}
        onOpenPhotos={() => actions.openQuote('navbar')}
      />

      <Breadcrumb items={breadcrumbs} />

      <main className="flex-1 flex flex-col">{children(actions)}</main>

      <Footer
        onSelectService={handleSelectServiceByName}
        onOpenArea={handleSelectAreaByName}
      />

      <FloatingActionBar
        onOpenBooking={() => actions.openBooking('floating-bar')}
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
    </div>
  );
}
