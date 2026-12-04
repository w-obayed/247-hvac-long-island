import React from 'react';
import { MapPin } from 'lucide-react';

interface ZipCodesServedSectionProps {
  locationName: string;
  zipCodes: string[];
  /** Optional custom description (e.g., accurate town-level summary wording). */
  description?: string;
  /** 'section' renders a standalone band; 'inline' renders inside an existing container. */
  variant?: 'section' | 'inline';
  /** Compact town-level summary for Town Hub pages. */
  compact?: boolean;
}

export default function ZipCodesServedSection({
  locationName,
  zipCodes,
  description,
  variant = 'section',
  compact = false,
}: ZipCodesServedSectionProps) {
  if (!zipCodes || zipCodes.length === 0) return null;

  const copy =
    description ||
    `Our technicians provide HVAC and plumbing service to the following verified ZIP codes in ${locationName}.`;

  const content = (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-royal font-heading">
          <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          Local Service Coverage
        </span>
        <h2
          className={`mt-2 font-black text-navy tracking-tight font-heading ${
            compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          ZIP Codes We Serve in {locationName}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
          {copy}
        </p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2.5 sm:gap-3" aria-label={`ZIP codes served in ${locationName}`}>
        {zipCodes.map((zip) => (
          <li
            key={zip}
            className="inline-flex items-center min-h-[40px] px-4 rounded-lg bg-slate-50 border border-slate-200 text-navy font-bold text-sm sm:text-base font-heading tabular-nums"
          >
            {zip}
          </li>
        ))}
      </ul>
    </div>
  );

  if (variant === 'inline') {
    return (
      <div id="zip-codes" className="mb-12 sm:mb-16">
        {content}
      </div>
    );
  }

  return (
    <section id="zip-codes" className="py-10 sm:py-14 bg-white text-slate-800">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
