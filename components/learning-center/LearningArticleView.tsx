'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Clock,
  UserCheck,
  ShieldCheck,
  Calendar,
  ListTree,
  Phone,
  Wrench,
  CalendarCheck,
  FileText,
  Share2,
  Check,
  ArrowRight,
  HelpCircle,
  MapPin,
} from 'lucide-react';
import LearningCenterShell from '@/components/learning-center/LearningCenterShell';
import {
  estimateReadingTimeMinutes,
  extractTableOfContents,
  type LearningArticle,
} from '@/data/learning-center';
import { trackLearningCenterEvent } from '@/lib/analytics';

interface LearningArticleViewProps {
  article: LearningArticle;
  relatedArticles: LearningArticle[];
}

const ARTICLE_SERVICE_LINKS = [
  { label: 'Emergency Heating Repair', href: '/24-7-emergency-hvac-services' },
  { label: 'Air Conditioning Service', href: '/cooling-service' },
  { label: 'Boiler Replacement', href: '/heating-service/boiler-services' },
  {
    label: 'Ductless Installation',
    href: '/heating-service/ductless-mini-split-ac-systems',
  },
  { label: 'Commercial HVAC Maintenance', href: '/commercial-service' },
  { label: 'Nassau County', href: '/service-areas/nassau-county' },
  { label: 'Suffolk County', href: '/service-areas/suffolk-county' },
  { label: 'New York City', href: '/service-areas/new-york-city' },
];

export default function LearningArticleView({
  article,
  relatedArticles,
}: LearningArticleViewProps) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState(`/learning-center/${article.slug}`);

  const readingMinutes = estimateReadingTimeMinutes(article);
  const toc = extractTableOfContents(article);

  useEffect(() => {
    trackLearningCenterEvent('learning_center_article_view', {
      slug: article.slug,
      category: article.category,
      articleNumber: article.number,
    });
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, [article.slug, article.category, article.number]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      trackLearningCenterEvent('learning_center_share', {
        method: 'copy-link',
        slug: article.slug,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  return (
    <LearningCenterShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Learning Center', href: '/learning-center' },
        { label: article.title },
      ]}
    >
      {(actions) => (
        <>
          {/* ================================================================= */}
          {/* 1. ARTICLE HEADER & FEATURED IMAGE                                */}
          {/* ================================================================= */}
          <header className="bg-slate-50 border-b border-slate-200 py-10 sm:py-14">
            <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="px-3 py-1 rounded-full bg-royal text-white text-xs font-black uppercase tracking-wider font-heading">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 font-heading">
                    <Clock className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                    {readingMinutes} min read
                  </span>
                </div>

                <h1 className="type-h1 text-navy mb-3">{article.title}</h1>

                {article.subtitle && (
                  <p className="type-lead text-slate-600 mb-5">{article.subtitle}</p>
                )}

                {/* Author, Technical Reviewer & Publication Date */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-body pt-3 border-t border-slate-200/80">
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-royal flex-shrink-0" aria-hidden="true" />
                    <span>
                      Author: <strong className="text-navy">{article.author}</strong>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="w-4 h-4 text-hvacGreen flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Technical Reviewer:{' '}
                      <strong className="text-navy">{article.technicalReviewer}</strong>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-royal flex-shrink-0" aria-hidden="true" />
                    <time dateTime={article.publishedAt}>
                      Published: <strong className="text-navy">{article.publishedAt}</strong>
                    </time>
                  </span>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative mt-8 h-64 sm:h-80 md:h-[420px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </header>

          {/* ================================================================= */}
          {/* 2. AUTOMATIC TABLE OF CONTENTS + ARTICLE BODY                     */}
          {/* ================================================================= */}
          <section className="py-10 sm:py-14 bg-white">
            <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Desktop Sticky TOC */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                  <nav
                    aria-label="Table of contents"
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-navy font-heading mb-3 pb-2.5 border-b border-slate-200">
                      <ListTree className="w-4 h-4 text-royal" aria-hidden="true" />
                      <span>Table of Contents</span>
                    </div>
                    <ul className="space-y-2 text-sm font-body">
                      {toc.map((entry) => (
                        <li key={entry.id}>
                          <a
                            href={`#${entry.id}`}
                            className={`block text-slate-700 hover:text-royal transition-colors leading-snug ${
                              entry.level === 3 ? 'pl-3 text-xs' : 'font-medium'
                            }`}
                          >
                            {entry.heading}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* Quick Sidebar CTA */}
                  <div className="rounded-2xl bg-[#003399] text-white p-5 shadow-md">
                    <p className="text-xs font-black uppercase tracking-wider text-electric font-heading mb-1">
                      24/7 Dispatch • Long Island &amp; NYC
                    </p>
                    <h2 className="text-lg font-black text-white font-heading mb-2">
                      Need Immediate HVAC Help?
                    </h2>
                    <p className="text-xs text-slate-200 font-body mb-4 leading-relaxed">
                      Speak with a technician or request service online for Nassau, Suffolk, or NYC.
                    </p>
                    <div className="space-y-2 font-heading">
                      <a
                        href="tel:516-717-7515"
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_call_click', {
                            slug: article.slug,
                            location: 'sidebar',
                          })
                        }
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brightYellow text-navy font-black text-sm uppercase tracking-wider"
                      >
                        <Phone className="w-4 h-4 text-brightRed" aria-hidden="true" />
                        <span>Call 516-717-7515</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => actions.openBooking(`article-${article.slug}`)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-bold text-sm uppercase tracking-wider"
                      >
                        <Wrench className="w-4 h-4" aria-hidden="true" />
                        <span>Request Service</span>
                      </button>
                    </div>
                  </div>
                </aside>

                {/* Main Article Content */}
                <article className="lg:col-span-8 space-y-8">
                  {/* Intro */}
                  <div className="space-y-4">
                    {article.intro.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-base sm:text-lg text-slate-700 leading-relaxed font-body"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Dynamic Sections */}
                  {article.sections.map((section) => {
                    const HeadingTag = section.level === 3 ? 'h3' : 'h2';
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="pt-7 border-t border-slate-200 scroll-mt-24 space-y-4"
                      >
                        <HeadingTag className="text-2xl sm:text-3xl font-black text-navy font-heading tracking-tight">
                          {section.heading}
                        </HeadingTag>

                        {section.paragraphs?.map((para, idx) => (
                          <p
                            key={idx}
                            className="text-base sm:text-lg text-slate-700 leading-relaxed font-body"
                          >
                            {para}
                          </p>
                        ))}

                        {section.items && section.items.length > 0 && (
                          <div className="space-y-3 pt-1">
                            {section.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5"
                              >
                                {item.label && (
                                  <h3 className="text-base sm:text-lg font-black text-navy font-heading mb-1">
                                    {item.label}
                                  </h3>
                                )}
                                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-body">
                                  {item.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {section.faq && section.faq.length > 0 && (
                          <div className="space-y-3 pt-1">
                            {section.faq.map((qa, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl bg-[#EAF4FF]/60 border border-blue-100 p-4 sm:p-5"
                              >
                                <div className="flex items-start gap-2.5">
                                  <HelpCircle
                                    className="w-5 h-5 text-royal flex-shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <h3 className="text-base sm:text-lg font-black text-navy font-heading mb-1.5">
                                      {qa.question}
                                    </h3>
                                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-body">
                                      {qa.answer}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </section>
                    );
                  })}

                  {/* Standardized Service CTA */}
                  <div className="rounded-2xl bg-gradient-to-r from-[#003399] to-[#006BFF] text-white p-6 sm:p-8 shadow-lg">
                    <h2 className="text-2xl font-black text-white font-heading mb-2">
                      Need professional HVAC assistance?
                    </h2>
                    <p className="text-sm sm:text-base text-slate-100 font-body leading-relaxed mb-5">
                      {article.ctaNote ||
                        '247 HVAC serves designated areas of Long Island and NYC. Call 516-717-7515 to request service or an installation estimate. Emergency service is subject to location and technician availability.'}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 font-heading">
                      <a
                        href="tel:516-717-7515"
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_call_click', {
                            slug: article.slug,
                            location: 'article-cta',
                          })
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brightYellow text-navy font-black text-sm uppercase tracking-wider shadow"
                      >
                        <Phone className="w-4 h-4 text-brightRed" aria-hidden="true" />
                        <span>Call 516-717-7515</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => actions.openBooking(`article-cta-${article.slug}`)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-hvacGreen hover:bg-hvacGreen-hover text-white font-bold text-sm uppercase tracking-wider shadow"
                      >
                        <Wrench className="w-4 h-4" aria-hidden="true" />
                        <span>Request Service</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          actions.openMaintenance(`article-cta-${article.slug}`)
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-navy hover:bg-slate-100 font-bold text-sm uppercase tracking-wider shadow"
                      >
                        <CalendarCheck className="w-4 h-4 text-royal" aria-hidden="true" />
                        <span>Schedule Maintenance</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => actions.openQuote(`article-cta-${article.slug}`)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm uppercase tracking-wider"
                      >
                        <FileText className="w-4 h-4 text-brightYellow" aria-hidden="true" />
                        <span>Request an Installation Estimate</span>
                      </button>
                    </div>
                  </div>

                  {/* Social Sharing Bar */}
                  <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-navy font-heading">
                      <Share2 className="w-4 h-4 text-royal" aria-hidden="true" />
                      <span>Share This Guide:</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-heading">
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_share', {
                            method: 'facebook',
                            slug: article.slug,
                          })
                        }
                        className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-royal hover:text-white text-xs font-bold text-slate-700 transition-colors"
                      >
                        Facebook
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_share', {
                            method: 'x',
                            slug: article.slug,
                          })
                        }
                        className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-royal hover:text-white text-xs font-bold text-slate-700 transition-colors"
                      >
                        X / Twitter
                      </a>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_share', {
                            method: 'linkedin',
                            slug: article.slug,
                          })
                        }
                        className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-royal hover:text-white text-xs font-bold text-slate-700 transition-colors"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
                        onClick={() =>
                          trackLearningCenterEvent('learning_center_share', {
                            method: 'email',
                            slug: article.slug,
                          })
                        }
                        className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-royal hover:text-white text-xs font-bold text-slate-700 transition-colors"
                      >
                        Email
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy text-white hover:bg-royal text-xs font-bold transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-brightYellow" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <span>Copy Link</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* 3. RELATED ARTICLES & INTERNAL SERVICE LINKS                      */}
          {/* ================================================================= */}
          <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
            <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8 space-y-12">
              {relatedArticles.length > 0 && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                    <div>
                      <span className="type-eyebrow text-royal block mb-1">
                        Continue Reading
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading">
                        Related Learning Center Guides
                      </h2>
                    </div>
                    <Link
                      href="/learning-center"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline font-heading uppercase tracking-wider"
                    >
                      <span>All 30 Articles</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedArticles.map((rel) => (
                      <article
                        key={rel.slug}
                        className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                      >
                        <Link
                          href={`/learning-center/${rel.slug}`}
                          className="relative h-44 w-full bg-slate-100 block overflow-hidden"
                        >
                          <Image
                            src={rel.image}
                            alt={rel.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                        </Link>
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal/10 text-royal text-[11px] font-bold uppercase tracking-wider font-heading mb-2">
                              {rel.category}
                            </span>
                            <h3 className="text-lg font-black text-navy font-heading leading-snug mb-2 group-hover:text-royal transition-colors">
                              <Link href={`/learning-center/${rel.slug}`}>
                                {rel.title}
                              </Link>
                            </h3>
                          </div>
                          <Link
                            href={`/learning-center/${rel.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-royal font-heading mt-2"
                          >
                            <span>Read Article</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* Internal Service & Location Links */}
              <div className="pt-8 border-t border-slate-200">
                <h2 className="text-xl font-black text-navy font-heading mb-4">
                  Explore Related HVAC Services &amp; Coverage Areas
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {ARTICLE_SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-royal text-xs sm:text-sm font-bold text-navy hover:text-royal font-heading transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </LearningCenterShell>
  );
}
