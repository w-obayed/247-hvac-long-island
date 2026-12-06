"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  FileText,
  Clock,
  CheckCircle2,
  Star,
  ChevronRight,
  ShieldCheck,
  Lock,
  Mail,
  Globe,
} from "lucide-react";

import ManufacturerStrip from "@/components/ManufacturerStrip";
import MainHeader from "@/components/MainHeader";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import FloatingActionBar from "@/components/FloatingActionBar";

import QuoteModal from "@/components/Modals/QuoteModal";
import BookingModal from "@/components/Modals/BookingModal";
import CouponModal from "@/components/Modals/CouponModal";
import FinancingModal from "@/components/Modals/FinancingModal";
import MaintenanceModal from "@/components/Modals/MaintenanceModal";
import ServiceDetailModal from "@/components/Modals/ServiceDetailModal";
import ServiceAreaModal from "@/components/Modals/ServiceAreaModal";

import { HVAC_SERVICES, ServiceItem } from "@/components/ServicesSection";
import {
  SERVICE_AREAS,
  ServiceAreaItem,
} from "@/components/ServiceAreasSection";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/utils";

export default function PrivacyPolicyPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [isFinancingOpen, setIsFinancingOpen] = useState(false);
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null,
  );
  const [selectedArea, setSelectedArea] = useState<ServiceAreaItem | null>(
    null,
  );

  const handleSelectServiceByName = (name: string) => {
    const found = HVAC_SERVICES.find(
      (s) =>
        s.title.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(s.id),
    );
    setSelectedService(found || HVAC_SERVICES[0]);
  };

  const handleSelectAreaByName = (areaName: string) => {
    const found = SERVICE_AREAS.find(
      (a) =>
        a.name.toLowerCase().includes(areaName.toLowerCase()) ||
        areaName.toLowerCase().includes(a.id),
    );
    setSelectedArea(found || SERVICE_AREAS[0]);
  };

  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* GLOBAL HEADER & NAVIGATION */}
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

      {/* BREADCRUMB */}
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      {/* ========================================================================= */}
      {/* 1. BANNER SECTION (EXACT HOMEPAGE BANNER DESIGN REPLICATED) */}
      {/* ========================================================================= */}
      <PageBanner
        id="banner"
        badgeText="#1 HVAC Services in Long Island"
        title="Privacy Policy"
        bullets={[
          {
            text: "Our Professional & Reliable Technicians Service This Area",
            icon: (
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-hvacGreen flex-shrink-0" />
            ),
          },
          {
            text: "24 Hours Emergency Service Available",
            icon: (
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-hvacGreen flex-shrink-0" />
            ),
          },
          {
            text: "#1 HVAC Services in Long Island",
            icon: (
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-hvacGreen flex-shrink-0" />
            ),
          },
        ]}
        showCallButton
        callButtonLabel="Call Us Now"
        onOpenQuote={() => setIsQuoteOpen(true)}
        quoteButtonLabel="Get A Free Quote"
      />

      {/* ========================================================================= */}
      {/* 2. PRIVACY POLICY LEGAL CONTENT (EXACT SUPPLIED HEADINGS & CONTENT) */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-800">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/90 shadow-sm space-y-10">
            {/* Header intro info */}
            <div className="border-b border-slate-200 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-black uppercase tracking-wider mb-3 font-heading">
                <Lock className="w-3.5 h-3.5" />
                <span>Customer Data &amp; Trust</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy font-heading tracking-tight">
                Privacy Policy
              </h2>
              <p className="text-sm text-slate-500 font-body mt-1">
                How 247 HVAC of Long Island collects, uses, and protects your
                information.
              </p>
            </div>

            {/* Who We Are */}
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                1. Who We Are
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                247 HVAC of Long Island provides residential and commercial
                heating, cooling, air conditioning, and plumbing services across
                Nassau County, Suffolk County, and New York City. Our official
                website is{" "}
                <a
                  href="https://www.247hvaclongisland.com/"
                  className="text-royal font-semibold hover:underline"
                >
                  https://www.247hvaclongisland.com
                </a>
                .
              </p>
            </div>

            {/* Information We Collect */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                2. Information We Collect
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                When you request a service appointment, free estimate, or
                emergency dispatch through our website, phone line, or email, we
                may collect the contact and property details you voluntarily
                provide, such as your name, phone number, email address, service
                address, and a description of your HVAC or plumbing issue.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                We may also collect standard technical information automatically
                when you browse our site, such as browser type, device type,
                pages visited, and general diagnostic logs used to keep our
                website secure and reliable.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                3. How We Use Your Information
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                We use the information you provide strictly to respond to your
                inquiries, schedule and confirm service appointments, dispatch
                technicians, prepare estimates, and communicate updates about
                your requested HVAC or plumbing work.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                We do not sell, rent, or trade your personal contact information
                to third-party marketers.
              </p>
            </div>

            {/* Cookies & Third-Party Services */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                4. Cookies &amp; Third-Party Services
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                Our website may use essential cookies and embedded third-party
                tools (such as customer review widgets, interactive maps, or
                financing application links) to deliver a smooth user experience.
                External sites linked from our website operate under their own
                privacy policies and terms.
              </p>
            </div>

            {/* Data Retention & Security */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                5. Data Retention &amp; Security
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                We retain service and inquiry records only as long as necessary
                to fulfill your service request, maintain warranty or invoice
                records, and comply with applicable legal obligations. We use
                reasonable administrative and technical safeguards to protect
                submitted information.
              </p>
            </div>

            {/* Your Privacy Rights */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                6. Your Privacy Rights
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                You may contact us at any time to request access to, correction
                of, or deletion of personal contact information you have
                submitted through our website, subject to records we are
                required to retain for legal, accounting, or warranty purposes.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <h3 className="text-xl sm:text-2xl font-black text-navy font-heading tracking-tight">
                7. Contact Information
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body">
                If you have questions about this Privacy Policy or how we handle
                your information, please contact:
              </p>
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2 font-body text-slate-700">
                <p className="font-bold text-navy font-heading text-lg">
                  247 HVAC of Long Island
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-royal flex-shrink-0" />
                  <span>Phone:</span>
                  <a
                    href={PHONE_TEL}
                    className="text-royal font-bold hover:underline font-heading"
                  >
                    {PHONE_NUMBER}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-royal flex-shrink-0" />
                  <span>Email:</span>
                  <a
                    href="mailto:info@247hvaclongisland.com"
                    className="text-royal font-bold hover:underline"
                  >
                    info@247hvaclongisland.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-royal flex-shrink-0" />
                  <span>Website:</span>
                  <a
                    href="https://www.247hvaclongisland.com/"
                    className="text-royal font-bold hover:underline"
                  >
                    https://www.247hvaclongisland.com/
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer
        onSelectService={handleSelectServiceByName}
        onOpenArea={handleSelectAreaByName}
      />

      {/* FLOATING ACTION BAR FOR MOBILE */}
      <FloatingActionBar
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCoupon={() => setIsCouponOpen(true)}
      />

      {/* MODALS */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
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
