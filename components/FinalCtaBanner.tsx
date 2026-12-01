'use client';

import React from 'react';
import { Phone, Calendar, FileText, Clock, ShieldCheck } from 'lucide-react';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';

export interface FinalCtaBannerProps {
  onOpenBooking: () => void;
  onOpenQuote: () => void;
  badgeText?: string;
  heading?: string;
  description?: string;
  bookLabel?: string;
  callLabel?: string;
  quoteLabel?: string;
  showGuarantee?: boolean;
}

const DEFAULT_BADGE = '24/7 Fast Response Across Long Island';
const DEFAULT_HEADING = 'Need a Reliable & Professional HVAC Service - 24/7 Emergency';
const DEFAULT_DESCRIPTION =
  'Contact our HVAC professionals today for dependable heating and cooling services, emergency repairs, installations, and maintenance.';

export default function FinalCtaBanner({
  onOpenBooking,
  onOpenQuote,
  badgeText = DEFAULT_BADGE,
  heading = DEFAULT_HEADING,
  description = DEFAULT_DESCRIPTION,
  bookLabel = 'Book Now',
  callLabel = `Call ${PHONE_NUMBER}`,
  quoteLabel = 'Get a Free Quote',
  showGuarantee = true,
}: FinalCtaBannerProps) {
  return (
    <section
      id="contact-cta"
      className="py-16 md:py-20 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] text-white relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#00BFFF_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brightRed/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Mini Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-electric text-xs font-black uppercase tracking-wider mb-4 border border-white/15 font-heading">
          <Clock className="w-3.5 h-3.5 text-brightYellow flex-shrink-0" />
          <span>{badgeText}</span>
        </div>

        {/* Heading */}
        <h2 className="type-h2 text-white mb-4">
          {heading}
        </h2>

        {/* Description - Inter */}
        <p className="type-lead text-slate-200 max-w-2xl mx-auto mb-8">
          {description}
        </p>

        {/* 3 Equal-Size Buttons: Book Now, Call (516) 717-7515, Get a Free Quote */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 w-full max-w-3xl mx-auto font-heading">
          {/* 1. Book Now — Green */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-extrabold text-base shadow-xl active:scale-95 transition-all font-heading uppercase tracking-wide whitespace-nowrap"
          >
            <Calendar className="w-5 h-5 flex-shrink-0" />
            <span>{bookLabel}</span>
          </button>

          {/* 2. Call (516) 717-7515 — Yellow */}
          <a
            href={PHONE_TEL}
            className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-brightYellow hover:bg-brightYellow-hover text-navy font-black text-base shadow-xl active:scale-95 transition-all font-heading uppercase tracking-wide whitespace-nowrap"
          >
            <Phone className="w-5 h-5 text-brightRed flex-shrink-0" />
            <span>{callLabel}</span>
          </a>

          {/* 3. Get a Free Quote — Royal Blue */}
          <button
            type="button"
            onClick={onOpenQuote}
            className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-extrabold text-base shadow-xl border border-white/20 active:scale-95 transition-all font-heading uppercase tracking-wide whitespace-nowrap"
          >
            <FileText className="w-5 h-5 flex-shrink-0" />
            <span>{quoteLabel}</span>
          </button>
        </div>

        {/* Guarantee text */}
        {showGuarantee && (
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-xs text-slate-300 font-heading">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-electric flex-shrink-0" /> Upfront Honest Pricing
            </span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brightYellow flex-shrink-0" /> 24/7 Emergency Dispatch
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
