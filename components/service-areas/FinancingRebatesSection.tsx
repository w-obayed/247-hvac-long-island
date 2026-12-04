import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Check,
  CreditCard,
  Flame,
  Gift,
  Home,
  Leaf,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { FinancingRebates, IncentiveItem } from '@/lib/location-extras';

interface FinancingRebatesSectionProps {
  locationName?: string;
  data: FinancingRebates;
  compact?: boolean;
}

function RebateProgramIcon({ iconKey }: { iconKey?: IncentiveItem['iconKey'] }) {
  switch (iconKey) {
    case 'nyserda':
      return (
        <div
          className="relative w-12 h-12 rounded-xl bg-[#EAF4FF] text-royal flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Home className="w-6 h-6 stroke-[2.2]" />
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-hvacGreen text-white flex items-center justify-center ring-2 ring-white">
            <Leaf className="w-3 h-3" />
          </span>
        </div>
      );
    case 'pseg-heat-pump':
    case 'pseg-efficiency':
      return (
        <div
          className="w-12 h-12 rounded-xl bg-hvacGreen/10 text-hvacGreen flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Leaf className="w-6 h-6 stroke-[2.2]" />
        </div>
      );
    case 'coned-heat':
      return (
        <div
          className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-royal flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Flame className="w-6 h-6 stroke-[2.2]" />
        </div>
      );
    case 'coned-water':
      return (
        <div
          className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-royal flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Zap className="w-6 h-6 stroke-[2.2]" />
        </div>
      );
    case 'national-grid':
      return (
        <div
          className="w-12 h-12 rounded-xl bg-hvacGreen/10 text-hvacGreen flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Building2 className="w-6 h-6 stroke-[2.2]" />
        </div>
      );
    default:
      return (
        <div
          className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-royal flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <Leaf className="w-6 h-6 stroke-[2.2]" />
        </div>
      );
  }
}

function SmartThermostatVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full min-h-[220px] sm:min-h-[280px] bg-gradient-to-br from-[#F6F3EE] via-[#ECE7DF] to-[#DFD8CE] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Subtle architectural interior light & warm ambient glow */}
      <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-white/70 blur-2xl" />
      <div className="absolute bottom-6 left-6 w-32 h-32 rounded-full bg-emerald-600/10 blur-2xl" />

      {/* Wall-mounted Smart Thermostat Device */}
      <div className="relative z-10 my-6 sm:my-8 xl:mr-4 flex flex-col items-center">
        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-[26px] bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 p-[5px] shadow-[0_20px_38px_-10px_rgba(6,29,66,0.42),-6px_8px_20px_rgba(15,23,42,0.14)]">
          <div className="w-full h-full rounded-[22px] bg-gradient-to-br from-[#171C26] via-[#0D1118] to-[#06080D] flex items-center justify-center relative overflow-hidden">
            {/* Subtle glass reflection */}
            <div className="absolute -top-10 -left-10 w-28 h-28 rounded-full bg-white/[0.06] blur-md" />

            {/* Glowing Comfort Ring */}
            <div className="w-28 h-28 sm:w-[118px] sm:h-[118px] rounded-full p-[3px] bg-gradient-to-tr from-[#006BFF] via-[#00BFFF] to-[#38BDF8] shadow-[0_0_22px_rgba(0,191,255,0.45)]">
              <div className="w-full h-full rounded-full bg-[#0B1018] flex flex-col items-center justify-center text-white">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-sky-300/90 font-heading">
                  Eco Comfort
                </span>
                <span className="text-3xl sm:text-[34px] font-light tracking-tight leading-none mt-1 tabular-nums">
                  72°
                </span>
                <Leaf className="w-3.5 h-3.5 text-emerald-400 mt-1.5 fill-emerald-400/30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layered Curved Royal-to-Navy Wave Transition (Right Edge on Side-by-Side) */}
      <svg
        viewBox="0 0 120 400"
        preserveAspectRatio="none"
        className="hidden sm:block lg:hidden xl:block absolute inset-y-0 right-0 h-full w-16 pointer-events-none"
      >
        <path
          d="M55,0 C105,110 105,290 45,400 L120,400 L120,0 Z"
          fill="#0055E7"
          fillOpacity="0.82"
        />
        <path d="M78,0 C118,120 118,280 68,400 L120,400 L120,0 Z" fill="#061D42" />
      </svg>

      {/* Bottom Wave Transition (Stacked Layout on Mobile & Compact Breakpoint) */}
      <svg
        viewBox="0 0 400 70"
        preserveAspectRatio="none"
        className="block sm:hidden lg:block xl:hidden absolute inset-x-0 bottom-0 w-full h-10 pointer-events-none"
      >
        <path
          d="M0,25 C130,65 270,65 400,20 L400,70 L0,70 Z"
          fill="#0055E7"
          fillOpacity="0.82"
        />
        <path d="M0,42 C140,72 260,72 400,36 L400,70 L0,70 Z" fill="#061D42" />
      </svg>
    </div>
  );
}

export default function FinancingRebatesSection({
  data,
  compact = false,
}: FinancingRebatesSectionProps) {
  const { financing, financingPrograms = [], incentives = [] } = data;

  const primaryProgram = financingPrograms[0] || null;
  const hasFinancingCard = Boolean(financing) || Boolean(primaryProgram);
  const displayedIncentives = incentives.slice(0, 4);
  const hasRebatesGrid = displayedIncentives.length > 0;

  if (!hasFinancingCard && !hasRebatesGrid) return null;

  const twoColumns = hasFinancingCard && hasRebatesGrid;

  const financingCtaHref =
    financing?.ctaHref || primaryProgram?.officialSourceUrl || '/contact';
  const isExternalFinancingLink = /^https?:\/\//i.test(financingCtaHref);

  const financingHighlights = primaryProgram
    ? [
        'Finances up to $25,000 for qualified upgrades',
        'On-Bill Recovery or Smart Energy Loan options',
        'Stackable with eligible utility rebates',
      ]
    : [
        'Options for eligible heating & cooling upgrades',
        'Transparent program terms and eligibility review',
        'Guidance pairing financing with utility rebates',
      ];

  const financingDescription = financing?.body
    ? financing.body
    : primaryProgram
      ? 'Explore NYSERDA Green Jobs – Green New York (GJGNY) low-interest residential financing for eligible 1–4 family HVAC and energy-efficiency upgrades.'
      : 'Explore available financing programs for eligible residential heating and cooling upgrades.';

  const rebateGridCols =
    displayedIncentives.length === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 sm:grid-cols-2';

  return (
    <section
      id="financing-rebates"
      className="py-14 sm:py-16 md:py-20 bg-white text-slate-800"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* 1. Centered Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
            <span
              className="hidden sm:block w-16 md:w-24 h-px bg-royal/25"
              aria-hidden="true"
            />
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#DCEEFF] text-navy text-xs sm:text-sm font-bold tracking-wide font-heading">
              Save Energy. Reduce Costs.
            </span>
            <span
              className="hidden sm:block w-16 md:w-24 h-px bg-royal/25"
              aria-hidden="true"
            />
          </div>

          <h2
            className={`mt-3 font-black text-navy tracking-tight font-heading ${
              compact ? 'text-3xl sm:text-4xl' : 'text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            Financing &amp; Rebates
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
            Take advantage of available financing options and energy-efficiency rebates.
          </p>
        </div>

        {/* 2. Two-Column Main Content Layout (45% Left / 55% Right on Desktop) */}
        <div
          className={`grid gap-6 lg:gap-8 items-stretch ${
            twoColumns
              ? 'grid-cols-1 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]'
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}
        >
          {/* Left Side — Featured Financing Card */}
          {hasFinancingCard && (
            <article className="h-full rounded-3xl bg-[#061D42] text-white border border-[#0B2D66] shadow-[0_14px_34px_-8px_rgba(0,34,102,0.28)] overflow-hidden flex flex-col sm:flex-row lg:flex-col xl:flex-row">
              {/* Left Image / Home Comfort Visual Area */}
              <div className="relative w-full sm:w-[39%] lg:w-full xl:w-[39%] flex-shrink-0">
                {financing?.image ? (
                  <div className="relative w-full h-full min-h-[220px] sm:min-h-[280px]">
                    <Image
                      src={financing.image}
                      alt={financing.imageAlt || 'Home comfort thermostat control'}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 45vw, 24vw"
                      className="object-cover object-center"
                    />
                  </div>
                ) : (
                  <SmartThermostatVisual />
                )}
              </div>

              {/* Right Financing Content Area */}
              <div className="flex-1 p-6 sm:p-7 xl:p-8 flex flex-col justify-between bg-gradient-to-br from-[#072352] via-[#061D42] to-[#041531]">
                <div>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-sky-300 mb-3">
                    <CreditCard className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <span className="block text-xs font-black uppercase tracking-[0.14em] text-electric font-heading">
                    FINANCING OPTIONS
                  </span>

                  <h3 className="mt-1.5 text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight font-heading">
                    Comfort Now.
                    <br />
                    Pay Over Time.
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-blue-100/90 leading-relaxed font-body">
                    {financingDescription}
                  </p>

                  <div className="my-5 h-px bg-white/15" />

                  <ul className="space-y-2.5 text-sm text-white/95 font-body">
                    {financingHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 w-5 h-5 rounded-full bg-white text-[#061D42] flex items-center justify-center flex-shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {primaryProgram && (
                    <p className="mt-4 text-xs text-blue-200/80 leading-relaxed font-body">
                      1–4 family NY homes via participating contractors; fixed rate tiers and
                      eligibility guidelines set by NYSERDA.
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-1">
                  {isExternalFinancingLink ? (
                    <a
                      href={financingCtaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF4FF] text-[#061D42] font-black text-sm tracking-wide font-heading min-h-[46px] shadow-md transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
                    >
                      <span>{financing?.ctaLabel || 'Explore Financing Options'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={financingCtaHref}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF4FF] text-[#061D42] font-black text-sm tracking-wide font-heading min-h-[46px] shadow-md transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
                    >
                      <span>{financing?.ctaLabel || 'Explore Financing Options'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Right Side — Available Rebates */}
          {hasRebatesGrid && (
            <div className="flex flex-col h-full">
              {/* Heading Row */}
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <div
                  className="w-8 h-8 rounded-lg bg-[#EAF4FF] text-royal flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <Gift className="w-4 h-4 stroke-[2.4]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-navy font-heading whitespace-nowrap">
                  Available Rebates
                </h3>
                <span className="flex-1 h-px bg-slate-200" aria-hidden="true" />
              </div>

              {/* 2×2 Rebate Cards Grid */}
              <ul className={`grid ${rebateGridCols} gap-4 sm:gap-5 flex-1`}>
                {displayedIncentives.map((item) => {
                  const title = item.shortTitle || item.name;
                  const summary = item.summary || item.description;

                  return (
                    <li key={item.id || item.name} className="flex">
                      <article className="group w-full h-full bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-royal/30 transition-all duration-200 flex items-start gap-4">
                        <RebateProgramIcon iconKey={item.iconKey} />

                        <div className="flex-1 min-w-0 flex flex-col h-full">
                          <h4
                            title={item.name}
                            className="text-base sm:text-[17px] font-black text-navy font-heading leading-snug"
                          >
                            {title}
                          </h4>

                          {summary && (
                            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed font-body">
                              {summary}
                            </p>
                          )}

                          {item.eligibilitySummary && (
                            <p className="mt-2 text-xs text-slate-500 font-body leading-snug">
                              {item.eligibilitySummary}
                            </p>
                          )}

                          {item.sourceUrl && (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Learn more about ${item.name}`}
                              className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-royal-hover font-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal group/link"
                            >
                              <span>Learn More</span>
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* 3. Full-Width Bottom CTA Banner */}
        <div className="mt-7 sm:mt-8 rounded-2xl bg-[#EAF4FF] border border-royal/15 px-5 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div
              className="w-12 h-12 rounded-full bg-royal text-white flex items-center justify-center flex-shrink-0 shadow-sm"
              aria-hidden="true"
            >
              <ShieldCheck className="w-6 h-6" />
            </div>

            <span
              className="hidden sm:block w-px h-10 bg-royal/20 flex-shrink-0"
              aria-hidden="true"
            />

            <div>
              <h3 className="text-lg sm:text-xl font-black text-navy font-heading leading-snug">
                Maximize Your Savings
              </h3>
              <p className="mt-0.5 text-sm sm:text-base text-slate-600 font-body leading-relaxed">
                Our team can help you find the right financing and rebate programs for your home.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="group w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-royal hover:bg-royal-hover text-white font-bold text-sm font-heading min-h-[46px] shadow-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            <span>Contact Us</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <p className="mt-4 text-xs text-slate-500 text-center font-body leading-relaxed max-w-4xl mx-auto">
          Program availability, funding, interest rates, and eligibility vary by utility territory,
          property type, income tier, and participating contractor status; confirm current terms
          directly with each official program source.
        </p>
      </div>
    </section>
  );
}
