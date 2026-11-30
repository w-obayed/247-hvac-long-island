'use client';

import React from 'react';
import ElfsightReviews from '@/components/reviews/ElfsightReviews';

export interface TestimonialsSectionProps {
  badgeText?: string;
  heading?: string;
  id?: string;
}

export default function TestimonialsSection({
  badgeText = 'Verified Customer Reviews',
  heading = 'What Long Island Homeowners Say',
  id = 'testimonials',
}: TestimonialsSectionProps) {
  return (
    <section id={id} className="py-16 md:py-24 bg-slate-50 text-slate-800">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-black uppercase tracking-wider mb-3 font-heading">
            <span>{badgeText}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight font-heading">
            {heading}
          </h2>
        </div>

        {/* Real Elfsight Reviews Widget */}
        <ElfsightReviews />
      </div>
    </section>
  );
}
