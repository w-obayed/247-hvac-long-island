'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  X,
  BookOpen,
  Clock,
  ArrowRight,
  Phone,
  Wrench,
  CalendarCheck,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import LearningCenterShell from '@/components/learning-center/LearningCenterShell';
import {
  LEARNING_CATEGORIES,
  estimateReadingTimeMinutes,
  type LearningArticle,
  type LearningCategory,
} from '@/data/learning-center';
import { trackLearningCenterEvent } from '@/lib/analytics';

interface LearningCenterLandingProps {
  articles: LearningArticle[];
}

const CORE_SERVICE_LINKS = [
  {
    title: 'Emergency Heating Repair',
    description: '24/7 dispatch for no-heat emergencies, furnace shutdowns, and boiler faults.',
    href: '/24-7-emergency-hvac-services',
  },
  {
    title: 'Air Conditioning Service',
    description: 'Central AC repair, seasonal tune-ups, and high-SEER2 system replacements.',
    href: '/cooling-service',
  },
  {
    title: 'Boiler Replacement',
    description: 'Hydronic and steam boiler repairs, circulators, and condensing upgrades.',
    href: '/heating-service/boiler-services',
  },
  {
    title: 'Ductless Installation',
    description: 'Single- and multi-zone ductless mini-split heat pump systems.',
    href: '/heating-service/ductless-mini-split-ac-systems',
  },
  {
    title: 'Commercial HVAC Maintenance',
    description: 'Rooftop packaged units, VRF/VRV systems, and preventive agreements.',
    href: '/commercial-service',
  },
  {
    title: 'Heating Systems',
    description: 'Gas and oil furnaces, heat pumps, and complete winter heating care.',
    href: '/heating-service',
  },
];

const SERVICE_AREA_LINKS = [
  { name: 'Nassau County', href: '/service-areas/nassau-county' },
  { name: 'Suffolk County', href: '/service-areas/suffolk-county' },
  { name: 'New York City', href: '/service-areas/new-york-city' },
];

export default function LearningCenterLanding({
  articles,
}: LearningCenterLandingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | LearningCategory>('All');

  const featuredArticle = useMemo(
    () => articles.find((a) => a.featured) || articles[0],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        article.category === selectedCategory ||
        article.secondaryCategories?.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        article.title,
        article.subtitle || '',
        article.metaDescription,
        article.category,
        ...article.keywords,
        ...article.intro,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [articles, searchQuery, selectedCategory]);

  const handleCategoryChange = (cat: 'All' | LearningCategory) => {
    setSelectedCategory(cat);
    trackLearningCenterEvent('learning_center_category_filter', { category: cat });
  };

  return (
    <LearningCenterShell
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Learning Center' }]}
    >
      {(actions) => (
        <>
          {/* ================================================================= */}
          {/* 1. HERO HEADER & PRIMARY CTAS                                     */}
          {/* ================================================================= */}
          <section className="relative bg-gradient-to-br from-[#003399] via-[#0044BB] to-[#006BFF] text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#00BFFF_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
            <div className="relative mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-electric text-xs font-black uppercase tracking-wider mb-4 font-heading">
                  <BookOpen className="w-3.5 h-3.5 text-brightYellow flex-shrink-0" aria-hidden="true" />
                  <span>247 HVAC Learning Center • {articles.length} Technical Guides</span>
                </div>

                <h1 className="type-h1 text-white mb-4">
                  Expert Knowledge. Better Comfort. Smarter Decisions.
                </h1>

                <p className="type-lead text-slate-100 max-w-3xl mb-7">
                  Practical, technically reviewed heating, cooling, boiler, heat pump, and plumbing guides for Long Island and New York City property owners.
                </p>

                <div className="flex flex-wrap items-center gap-3 font-heading">
                  <a
                    href="tel:516-717-7515"
                    onClick={() =>
                      trackLearningCenterEvent('learning_center_call_click', {
                        location: 'hero',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brightRed hover:bg-brightRed-hover text-white font-black text-sm sm:text-base shadow-lg active:scale-95 transition-all uppercase tracking-wider"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>24/7 Emergency: 516-717-7515</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => actions.openBooking('landing-hero')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-bold text-sm sm:text-base shadow-lg active:scale-95 transition-all uppercase tracking-wider"
                  >
                    <Wrench className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>Request Service</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => actions.openMaintenance('landing-hero')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-navy hover:bg-slate-100 font-bold text-sm sm:text-base shadow-lg active:scale-95 transition-all uppercase tracking-wider"
                  >
                    <CalendarCheck className="w-4 h-4 flex-shrink-0 text-royal" aria-hidden="true" />
                    <span>Schedule Maintenance</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => actions.openQuote('landing-hero')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold text-sm sm:text-base active:scale-95 transition-all uppercase tracking-wider"
                  >
                    <FileText className="w-4 h-4 flex-shrink-0 text-brightYellow" aria-hidden="true" />
                    <span>Request an Installation Estimate</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* 2. FEATURED ANCHOR GUIDE (ARTICLE 01)                             */}
          {/* ================================================================= */}
          {featuredArticle && (
            <section className="py-10 sm:py-12 bg-slate-50 border-b border-slate-200">
              <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative min-h-[260px] sm:min-h-[320px] lg:col-span-5 bg-slate-100">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brightYellow text-navy text-xs font-black uppercase tracking-wider shadow font-heading">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Featured Anchor Guide</span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold font-heading mb-3">
                        <span className="px-3 py-1 rounded-full bg-royal/10 text-royal uppercase tracking-wider">
                          {featuredArticle.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                          {estimateReadingTimeMinutes(featuredArticle)} min read
                        </span>
                        <span className="text-slate-500">
                          By {featuredArticle.author}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading tracking-tight mb-3">
                        <Link
                          href={`/learning-center/${featuredArticle.slug}`}
                          className="hover:text-royal transition-colors"
                        >
                          {featuredArticle.title}
                        </Link>
                      </h2>

                      <p className="text-base text-slate-600 leading-relaxed font-body mb-4">
                        {featuredArticle.metaDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {featuredArticle.keywords.slice(0, 5).map((kw) => (
                          <span
                            key={kw}
                            className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium font-body"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                      <Link
                        href={`/learning-center/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm uppercase tracking-wider font-heading shadow transition-all"
                      >
                        <span>Read Complete HVAC 101 Guide</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 3. SEARCH, 12-CATEGORY FILTER BAR & 30-ARTICLE GRID               */}
          {/* ================================================================= */}
          <section className="py-12 sm:py-16 bg-white">
            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
              {/* Search & Filter Controls */}
              <div className="flex flex-col gap-5 mb-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading tracking-tight">
                      Browse All Learning Center Articles
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 font-body mt-1">
                      Showing <strong className="text-navy">{filteredArticles.length}</strong> of{' '}
                      {articles.length} technical articles
                      {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}.
                    </p>
                  </div>

                  {/* Search Input */}
                  <div className="relative w-full md:w-96">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search topics, equipment, or keywords..."
                      aria-label="Search Learning Center articles"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-royal focus:border-royal font-body"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 12 Category Filter Pills */}
                <div
                  role="tablist"
                  aria-label="Filter articles by category"
                  className="flex flex-wrap items-center gap-2"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === 'All'}
                    onClick={() => handleCategoryChange('All')}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold font-heading transition-colors ${
                      selectedCategory === 'All'
                        ? 'bg-navy text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    All ({articles.length})
                  </button>

                  {LEARNING_CATEGORIES.map((category) => {
                    const count = articles.filter(
                      (a) =>
                        a.category === category ||
                        a.secondaryCategories?.includes(category)
                    ).length;
                    const active = selectedCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleCategoryChange(category)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold font-heading transition-colors ${
                          active
                            ? 'bg-royal text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {category} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Article Cards Grid */}
              {filteredArticles.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                  <p className="text-lg font-bold text-navy font-heading mb-2">
                    No matching articles found
                  </p>
                  <p className="text-sm text-slate-600 font-body mb-4">
                    Try clearing your search term or switching back to All categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-royal text-white font-bold text-sm font-heading uppercase tracking-wider"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {filteredArticles.map((article) => {
                    const readMins = estimateReadingTimeMinutes(article);
                    return (
                      <article
                        key={article.slug}
                        className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                      >
                        <Link
                          href={`/learning-center/${article.slug}`}
                          className="relative h-52 w-full bg-slate-100 overflow-hidden block"
                        >
                          <Image
                            src={article.image}
                            alt={article.imageAlt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-royal text-white text-[11px] font-bold uppercase tracking-wider font-heading shadow">
                            {article.category}
                          </span>
                        </Link>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-xs text-slate-500 font-heading font-bold mb-2">
                              <span>Article {String(article.number).padStart(2, '0')}</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                                {readMins} min read
                              </span>
                            </div>

                            <h3 className="text-xl font-black text-navy font-heading leading-snug mb-2.5 group-hover:text-royal transition-colors">
                              <Link href={`/learning-center/${article.slug}`}>
                                {article.title}
                              </Link>
                            </h3>

                            <p className="text-sm text-slate-600 leading-relaxed font-body line-clamp-3 mb-4">
                              {article.metaDescription}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs text-slate-500 font-body">
                              {article.publishedAt}
                            </span>
                            <Link
                              href={`/learning-center/${article.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-royal-hover font-heading uppercase tracking-wide"
                            >
                              <span>Read Guide</span>
                              <ArrowRight
                                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* ================================================================= */}
          {/* 4. RELATED SERVICES & DESIGNATED SERVICE AREAS                    */}
          {/* ================================================================= */}
          <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="type-eyebrow text-royal block mb-1">
                    Long Island &amp; NYC HVAC Solutions
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                    Related Services &amp; Service Areas
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {SERVICE_AREA_LINKS.map((area) => (
                    <Link
                      key={area.href}
                      href={area.href}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-royal text-xs sm:text-sm font-bold text-navy hover:text-royal font-heading transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                      <span>{area.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {CORE_SERVICE_LINKS.map((srv) => (
                  <Link
                    key={srv.href}
                    href={srv.href}
                    className="group bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-royal shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-lg font-black text-navy group-hover:text-royal font-heading mb-1.5 transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-slate-600 font-body mb-3">
                        {srv.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-royal font-heading">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* 5. PROMINENT 24/7 EMERGENCY SERVICE CTA                           */}
          {/* ================================================================= */}
          <section className="py-14 sm:py-16 bg-gradient-to-r from-[#003399] via-[#0055E7] to-[#006BFF] text-white">
            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-electric text-xs font-black uppercase tracking-wider mb-3 font-heading">
                <ShieldCheck className="w-4 h-4 text-brightYellow" aria-hidden="true" />
                <span>24/7 Emergency Service Available</span>
              </div>

              <h2 className="type-h2 text-white mb-3">
                Need Professional HVAC Assistance Right Now?
              </h2>
              <p className="type-lead text-slate-100 max-w-2xl mx-auto mb-7">
                247 HVAC serves designated areas across Nassau County, Suffolk County, and New York City. Emergency service is subject to location and technician availability.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 font-heading">
                <a
                  href="tel:516-717-7515"
                  onClick={() =>
                    trackLearningCenterEvent('learning_center_call_click', {
                      location: 'bottom-cta',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brightYellow hover:bg-brightYellow-hover text-navy font-black text-sm sm:text-base shadow-xl uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4 text-brightRed" aria-hidden="true" />
                  <span>Call 516-717-7515</span>
                </a>
                <button
                  type="button"
                  onClick={() => actions.openBooking('landing-bottom-cta')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-bold text-sm sm:text-base shadow-xl uppercase tracking-wider"
                >
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <span>Request Service</span>
                </button>
                <button
                  type="button"
                  onClick={() => actions.openMaintenance('landing-bottom-cta')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy hover:bg-slate-100 font-bold text-sm sm:text-base shadow-xl uppercase tracking-wider"
                >
                  <CalendarCheck className="w-4 h-4 text-royal" aria-hidden="true" />
                  <span>Schedule Maintenance</span>
                </button>
                <button
                  type="button"
                  onClick={() => actions.openQuote('landing-bottom-cta')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-navy hover:bg-navy-dark text-white border border-white/25 font-bold text-sm sm:text-base shadow-xl uppercase tracking-wider"
                >
                  <FileText className="w-4 h-4 text-electric" aria-hidden="true" />
                  <span>Request an Installation Estimate</span>
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </LearningCenterShell>
  );
}
