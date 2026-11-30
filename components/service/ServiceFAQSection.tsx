'use client';

import React, { useState } from 'react';
import { HelpCircle, Plus, Minus, Phone, Calendar } from 'lucide-react';
import { PHONE_NUMBER, PHONE_TEL } from '@/lib/utils';
import type { ServiceFAQItem } from '@/types/service-content';

interface ServiceFAQSectionProps {
  displayName: string;
  faqs: ServiceFAQItem[];
  onOpenBooking: () => void;
}

export default function ServiceFAQSection({
  displayName,
  faqs,
  onOpenBooking,
}: ServiceFAQSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section
      id="faqs"
      className="py-14 sm:py-20 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Intro & Direct Support Card */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-black uppercase tracking-wider mb-3 font-heading">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy font-heading tracking-tight mb-3">
              {displayName} FAQs
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed mb-6">
              Get straightforward answers about {displayName.toLowerCase()} diagnostics,
              repair vs. replacement options, preventive maintenance, and 24/7 dispatch
              across Long Island and NYC.
            </p>

            <div className="w-full rounded-2xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-6">
              <h3 className="text-base sm:text-lg font-extrabold text-navy font-heading mb-1.5">
                Need Immediate Assistance?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-body mb-4 leading-relaxed">
                Speak directly with our Long Island &amp; NYC dispatch team 24/7 or
                request service online.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 font-heading">
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brightRed hover:bg-brightRed-hover text-white font-extrabold text-xs uppercase tracking-wider shadow-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#25843D] hover:bg-[#1D6B31] text-white font-extrabold text-xs uppercase tracking-wider shadow-xs transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Request Service</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Vertically Centered Modern Accordion */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? 'border-royal/40 shadow-md'
                        : 'border-slate-200/90 shadow-xs hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    >
                      <span className="font-extrabold text-navy font-heading text-base sm:text-lg leading-snug">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-royal text-white'
                            : 'bg-[#EAF4FF] text-royal'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 font-body leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
