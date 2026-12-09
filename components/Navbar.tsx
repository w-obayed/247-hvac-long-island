"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Star, X } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/utils";
import { getNavbarPillars, getNavbarServiceAreas } from "@/lib/routing";
import { GALLERY_NAV_ITEMS } from "@/data/gallery";

interface NavbarProps {
  onSelectService?: (serviceName: string) => void;
  onOpenCoupon?: () => void;
  onOpenFinancing?: () => void;
  onOpenMaintenance?: () => void;
  onOpenArea?: (areaName: string) => void;
  onOpenBooking?: () => void;
  onOpenPhotos?: (category: string) => void;
}

export default function Navbar({
  onSelectService,
  onOpenFinancing,
  onOpenMaintenance,
  onOpenArea,
  onOpenBooking,
  onOpenPhotos,
}: NavbarProps) {
  const rawPathname = usePathname();
  const pathname = rawPathname || "/";

  // Dynamic active-route detection for all navigation items
  const isHomeActive = pathname === "/";

  const isAboutActive = pathname === "/about-us" || pathname === "/about";

  const isContactActive = pathname === "/contact" || pathname === "/contact-us";

  const NAVBAR_PILLARS = getNavbarPillars();
  const NAVBAR_REGIONS = getNavbarServiceAreas();

  const isAreasActive =
    pathname === "/service-areas" || pathname.startsWith("/service-areas/");

  const isGalleryActive =
    pathname === "/gallery" || pathname.startsWith("/gallery/");

  const isLearningCenterActive =
    pathname === "/learning-center" || pathname.startsWith("/learning-center/");

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [activeAreaRegion, setActiveAreaRegion] = useState<string>(
    NAVBAR_REGIONS[0]?.regionSlug || "nassau-county",
  );
  const [mobileAreaRegion, setMobileAreaRegion] = useState<string | null>(
    NAVBAR_REGIONS[0]?.regionSlug || "nassau-county",
  );
  const [selectedMoreAction, setSelectedMoreAction] = useState<
    "financing" | "maintenance" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 130);
      setActiveDropdown(null);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const toggleMobileSubmenu = (name: string) => {
    setMobileSubmenu((prev) => (prev === name ? null : name));
  };

  return (
    <nav
      ref={navRef}
      className={`w-full bg-[#003399] text-white sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "shadow-xl border-b border-royal/40 py-0.5"
          : "border-b border-navy-light"
      }`}
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 md:h-14 font-heading">
          {/* ========================================================= */}
          {/* 1. LARGE DESKTOP (Above 1280px / xl:): Single Horizontal Row */}
          {/* ========================================================= */}
          <div className="hidden xl:flex items-center justify-between w-full text-[13px] 2xl:text-[15px] font-semibold tracking-wide">
            {/* Left Nav items */}
            <div className="flex items-center space-x-0.5 2xl:space-x-1.5 whitespace-nowrap">
              {/* Home */}
              <Link
                href="/"
                className={`pr-1.5 2xl:pr-2.5 py-2 rounded-md hover:text-electric transition-colors relative group whitespace-nowrap ${
                  isHomeActive ? "text-white font-bold" : "text-slate-100"
                }`}
              >
                <span>Home</span>
                {isHomeActive && (
                  <span className="absolute bottom-1 left-0 right-2 h-0.5 bg-electric rounded-full" />
                )}
              </Link>

              {/* About */}
              <Link
                href="/about-us"
                className={`px-1.5 2xl:px-2.5 py-2 rounded-md hover:text-electric transition-colors relative group whitespace-nowrap ${
                  isAboutActive ? "text-white font-bold" : "text-slate-100"
                }`}
              >
                <span>About</span>
                {isAboutActive && (
                  <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-electric rounded-full" />
                )}
              </Link>

              {/* 6 Service Pillars (Data-Driven from services.json & navigation.json) */}
              {NAVBAR_PILLARS.map((pillar) => {
                const isPillarActive =
                  pathname === pillar.hubHref ||
                  pathname.startsWith(`/${pillar.pillarSlug}/`);
                const isOpen = activeDropdown === pillar.pillarSlug;

                return (
                  <div
                    key={pillar.pillarSlug}
                    className="relative group flex items-center"
                    onMouseEnter={() => setActiveDropdown(pillar.pillarSlug)}
                  >
                    <Link
                      href={pillar.hubHref}
                      onClick={(e) => {
                        if (!isOpen) {
                          e.preventDefault();
                          toggleDropdown(pillar.pillarSlug);
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                      className={`px-1.5 2xl:px-2.5 py-2 rounded-md flex items-center gap-1 hover:text-electric transition-colors relative whitespace-nowrap ${
                        isPillarActive
                          ? "text-white font-bold"
                          : isOpen
                            ? "text-electric"
                            : "text-slate-100"
                      }`}
                      aria-expanded={isOpen}
                    >
                      <span>{pillar.pillarName}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-electric" : ""
                        }`}
                      />
                      {isPillarActive && (
                        <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-electric rounded-full" />
                      )}
                    </Link>

                    {isOpen && (
                      <div
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="absolute left-0 top-full mt-1 w-[540px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-slate-100 py-2 text-slate-800 z-50 animate-fadeIn max-h-[72vh] overflow-y-auto"
                      >
                        <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between sticky top-0 z-10">
                          <p className="text-xs font-bold uppercase tracking-wider text-royal font-heading">
                            {pillar.pillarName} Services ({pillar.totalItems})
                          </p>
                          <Link
                            href={pillar.hubHref}
                            onClick={() => setActiveDropdown(null)}
                            className={`text-[11px] font-bold font-heading hover:underline ${
                              pathname === pillar.hubHref
                                ? "text-electric underline"
                                : "text-royal"
                            }`}
                          >
                            {pillar.pillarName} Hub &raquo;
                          </Link>
                        </div>

                        <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {pillar.subcategories.map((subcat) => (
                            <div key={subcat.title}>
                              <p className="px-2 py-1 text-[11px] font-black uppercase tracking-wider text-slate-400 font-heading border-b border-slate-100 mb-1">
                                {subcat.title}
                              </p>
                              <div className="space-y-0.5">
                                {subcat.items.map((item) => {
                                  const isItemActive = isRouteActive(
                                    item.Canonical_URL_Path,
                                  );
                                  return (
                                    <Link
                                      key={item.Menu_Item_ID}
                                      href={item.Canonical_URL_Path}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors text-xs sm:text-sm font-medium font-heading whitespace-normal leading-snug ${
                                        isItemActive
                                          ? "bg-slate-100 text-royal font-bold"
                                          : "hover:bg-slate-50 hover:text-royal"
                                      }`}
                                    >
                                      <Star
                                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                                        aria-hidden="true"
                                      />
                                      <span>{item.Menu_Label}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Service Areas (Unified Data-Driven Dropdown from locations.json) */}
              {(() => {
                const isOpen = activeDropdown === "areas";
                const currentRegion =
                  NAVBAR_REGIONS.find(
                    (r) => r.regionSlug === activeAreaRegion,
                  ) || NAVBAR_REGIONS[0];

                return (
                  <div
                    className="relative group flex items-center"
                    onMouseEnter={() => setActiveDropdown("areas")}
                  >
                    <Link
                      href="/service-areas"
                      onClick={(e) => {
                        if (!isOpen) {
                          e.preventDefault();
                          toggleDropdown("areas");
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                      className={`px-2 2xl:px-3 py-2 rounded-md flex items-center gap-1.5 hover:text-electric transition-colors relative whitespace-nowrap ${
                        isAreasActive
                          ? "text-white font-bold"
                          : isOpen
                            ? "text-electric"
                            : "text-slate-100"
                      }`}
                      aria-expanded={isOpen}
                    >
                      <span>Service Areas</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-electric" : ""
                        }`}
                      />
                      {isAreasActive && (
                        <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-electric rounded-full" />
                      )}
                    </Link>

                    {isOpen && currentRegion && (
                      <div
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="absolute right-0 top-full mt-1 w-[760px] max-w-[92vw] bg-white rounded-xl shadow-2xl border border-slate-100 p-4 text-slate-800 z-50 animate-fadeIn"
                      >
                        {/* Header & Master Hub Link */}
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                          <p className="text-xs font-bold uppercase tracking-wider text-royal font-heading">
                            Service Areas Directory
                          </p>
                          <Link
                            href="/service-areas"
                            onClick={() => setActiveDropdown(null)}
                            className={`text-xs font-bold font-heading hover:underline ${
                              pathname === "/service-areas"
                                ? "text-electric underline"
                                : "text-royal"
                            }`}
                          >
                            All Service Areas &raquo;
                          </Link>
                        </div>

                        {/* Region Tabs */}
                        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-lg mb-3 text-xs font-bold font-heading">
                          {NAVBAR_REGIONS.map((reg) => (
                            <button
                              key={reg.regionSlug}
                              type="button"
                              onClick={() =>
                                setActiveAreaRegion(reg.regionSlug)
                              }
                              className={`py-2 px-3 rounded-md transition-all font-heading text-center truncate ${
                                currentRegion.regionSlug === reg.regionSlug
                                  ? "bg-royal text-white shadow-sm font-black"
                                  : "text-slate-700 hover:text-navy hover:bg-white/60"
                              }`}
                            >
                              {reg.regionName} ({reg.totalLocations})
                            </button>
                          ))}
                        </div>

                        {/* Active Region Hub Link & All Municipalities + Locations */}
                        <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-100">
                          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200/80">
                            <span className="text-sm font-black text-navy font-heading">
                              {currentRegion.regionName} —{" "}
                              {currentRegion.groups.length} Areas
                            </span>
                            <Link
                              href={currentRegion.hubHref}
                              onClick={() => setActiveDropdown(null)}
                              className="text-xs font-bold text-royal hover:underline font-heading"
                            >
                              {currentRegion.regionName} Hub &raquo;
                            </Link>
                          </div>

                          <div className="max-h-[54vh] overflow-y-auto pr-1 space-y-4">
                            {currentRegion.groups.map((grp) => (
                              <div key={grp.municipalitySlug}>
                                <div className="flex items-center justify-between px-2 py-1 border-b border-slate-200/70 mb-1.5">
                                  <Link
                                    href={grp.hubHref}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-xs font-black uppercase tracking-wider text-navy hover:text-royal font-heading"
                                  >
                                    {grp.municipalityName}
                                  </Link>
                                  <Link
                                    href={grp.hubHref}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-[11px] font-bold text-royal hover:underline font-heading"
                                  >
                                    Hub &raquo;
                                  </Link>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                                  {grp.locations.map((loc) => {
                                    const isLocActive = isRouteActive(loc.href);
                                    return (
                                      <Link
                                        key={loc.routeId}
                                        href={loc.href}
                                        onClick={() => setActiveDropdown(null)}
                                        className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-colors text-xs font-medium font-heading ${
                                          isLocActive
                                            ? "bg-royal text-white font-bold"
                                            : "hover:bg-white hover:text-royal text-slate-700"
                                        }`}
                                        title={loc.name}
                                      >
                                        <Star
                                          className="w-3 h-3 flex-shrink-0 transition-colors"
                                          aria-hidden="true"
                                        />
                                        <span className="truncate">
                                          {loc.name}
                                        </span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Project Photos (Dropdown with 7 Gallery Categories) */}
              {(() => {
                const isOpen = activeDropdown === "gallery";
                return (
                  <div
                    className="relative group flex items-center"
                    onMouseEnter={() => setActiveDropdown("gallery")}
                  >
                    <Link
                      href="/gallery"
                      onClick={(e) => {
                        if (!isOpen) {
                          e.preventDefault();
                          toggleDropdown("gallery");
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                      className={`px-2 2xl:px-3 py-2 rounded-md flex items-center gap-1.5 hover:text-electric transition-colors relative whitespace-nowrap ${
                        isGalleryActive
                          ? "text-white font-bold"
                          : isOpen
                            ? "text-electric"
                            : "text-slate-100"
                      }`}
                      aria-expanded={isOpen}
                    >
                      <span>Project Photos</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-electric" : ""
                        }`}
                      />
                      {isGalleryActive && (
                        <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-electric rounded-full" />
                      )}
                    </Link>

                    {isOpen && (
                      <div
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="absolute right-0 top-full mt-1 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 text-slate-800 z-50 animate-fadeIn"
                      >
                        <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
                          <p className="text-xs font-bold uppercase tracking-wider text-royal font-heading">
                            Project Photos
                          </p>
                          <Link
                            href="/gallery"
                            onClick={() => setActiveDropdown(null)}
                            className={`text-[11px] font-bold font-heading hover:underline ${
                              pathname === "/gallery"
                                ? "text-electric underline"
                                : "text-royal"
                            }`}
                          >
                            View All &raquo;
                          </Link>
                        </div>
                        <div className="py-1">
                          {GALLERY_NAV_ITEMS.map((item) => {
                            const isItemActive = isRouteActive(item.href);
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setActiveDropdown(null)}
                                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors font-heading ${
                                  isItemActive
                                    ? "bg-slate-100 text-royal font-bold"
                                    : "hover:bg-slate-50 hover:text-royal text-slate-700"
                                }`}
                              >
                                <Star
                                  className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                                  aria-hidden="true"
                                />
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Learning Center */}
              <Link
                href="/learning-center"
                className={`px-1.5 2xl:px-2.5 py-2 rounded-md hover:text-electric transition-colors relative group whitespace-nowrap ${
                  isLearningCenterActive ? "text-white font-bold" : "text-slate-100"
                }`}
              >
                <span>Learning Center</span>
                {isLearningCenterActive && (
                  <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-electric rounded-full" />
                )}
              </Link>

              {/* More (Dropdown with Arrow Icon ONLY) */}
              <div className="relative group">
                <button
                  onClick={() => toggleDropdown("more")}
                  onMouseEnter={() => setActiveDropdown("more")}
                  className={`px-2 2xl:px-3 py-2 rounded-md flex items-center gap-1.5 hover:text-electric transition-colors whitespace-nowrap ${
                    activeDropdown === "more"
                      ? "text-electric"
                      : "text-slate-100"
                  }`}
                  aria-expanded={activeDropdown === "more"}
                >
                  <span>More</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${
                      activeDropdown === "more"
                        ? "rotate-180 text-electric"
                        : ""
                    }`}
                  />
                </button>

                {activeDropdown === "more" && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute right-0 top-full mt-1 w-72 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 text-slate-800 z-50 animate-fadeIn"
                  >
                    <Link
                      href="/24-7-emergency-hvac-services"
                      onClick={() => {
                        setSelectedMoreAction(null);
                        setActiveDropdown(null);
                      }}
                      className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold transition-colors font-heading ${
                        isRouteActive("/24-7-emergency-hvac-services")
                          ? "bg-slate-100 text-royal"
                          : "hover:bg-slate-50 text-brightRed hover:text-royal"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>24/7 Emergency HVAC Services</span>
                    </Link>
                    <Link
                      href="/air-duct-and-ventilation-cleaning-service"
                      onClick={() => {
                        setSelectedMoreAction(null);
                        setActiveDropdown(null);
                      }}
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors font-heading ${
                        isRouteActive(
                          "/air-duct-and-ventilation-cleaning-service",
                        )
                          ? "bg-slate-100 text-royal font-bold"
                          : "hover:bg-slate-50 hover:text-royal text-slate-700"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>Air Duct & Ventilation Cleaning</span>
                    </Link>
                    <Link
                      href="/chimney-sweep"
                      onClick={() => {
                        setSelectedMoreAction(null);
                        setActiveDropdown(null);
                      }}
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors font-heading ${
                        isRouteActive("/chimney-sweep")
                          ? "bg-slate-100 text-royal font-bold"
                          : "hover:bg-slate-50 hover:text-royal text-slate-700"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>Chimney Sweep</span>
                    </Link>
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      onClick={() => {
                        setSelectedMoreAction("financing");
                        onOpenFinancing?.();
                        setActiveDropdown(null);
                      }}
                      className={`w-full text-left flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors font-heading ${
                        selectedMoreAction === "financing"
                          ? "bg-slate-100 text-royal font-bold"
                          : "hover:bg-slate-50 hover:text-royal text-slate-700"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>Financing Options</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedMoreAction("maintenance");
                        onOpenMaintenance?.();
                        setActiveDropdown(null);
                      }}
                      className={`w-full text-left flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors font-heading ${
                        selectedMoreAction === "maintenance"
                          ? "bg-slate-100 text-royal font-bold"
                          : "hover:bg-slate-50 hover:text-royal text-slate-700"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>Service Agreements</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Contact */}
              <Link
                href="/contact"
                className={`px-2 2xl:px-3 py-2 rounded-md hover:text-electric transition-colors relative group whitespace-nowrap ${
                  isContactActive ? "text-white font-bold" : "text-slate-100"
                }`}
              >
                <span>Contact</span>
                {isContactActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-electric rounded-full" />
                )}
              </Link>
            </div>

            {/* Right side emergency prompt */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 font-heading whitespace-nowrap flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-brightRed animate-ping flex-shrink-0" />
              <span className="text-slate-200">24/7 Long Island Dispatch</span>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. MEDIUM & MOBILE (Below 1280px / max-xl:): Hamburger Header */}
          {/* ========================================================= */}
          <div className="flex xl:hidden items-center justify-between w-full h-full py-1">
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-200 font-heading">
              Navigation Menu
            </span>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-light text-white hover:text-electric hover:bg-navy-muted transition-all font-heading text-xs font-bold uppercase tracking-wider"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span>{mobileMenuOpen ? "Close Menu" : "Menu"}</span>
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-brightRed" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. RESPONSIVE DROPDOWN PANEL (Below 1280px) */}
      {/* ========================================================= */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#003399] border-t border-navy-light px-4 sm:px-6 py-4 space-y-2 max-h-[85vh] overflow-y-auto overflow-x-hidden font-heading animate-fadeIn shadow-2xl">
          {/* Home */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
              isHomeActive
                ? "text-electric bg-navy-light/60 font-black"
                : "text-white hover:text-electric hover:bg-navy-light"
            }`}
          >
            Home
          </Link>

          {/* About */}
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
              isAboutActive
                ? "text-electric bg-navy-light/60 font-black"
                : "text-slate-200 hover:text-electric hover:bg-navy-light"
            }`}
          >
            About
          </Link>

          {/* 6 Service Pillar Submenus (Mobile & Tablet) */}
          {NAVBAR_PILLARS.map((pillar) => {
            const isPillarActive =
              pathname === pillar.hubHref ||
              pathname.startsWith(`/${pillar.pillarSlug}/`);
            const isExpanded = mobileSubmenu === pillar.pillarSlug;

            return (
              <div key={pillar.pillarSlug}>
                <div
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
                    isPillarActive
                      ? "text-electric bg-navy-light/60 font-black"
                      : "text-slate-200 hover:text-electric hover:bg-navy-light"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu(pillar.pillarSlug)}
                    className="flex-1 text-left"
                  >
                    {pillar.pillarName}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu(pillar.pillarSlug)}
                    className="p-1.5 focus:outline-hidden"
                    aria-label={`Toggle ${pillar.pillarName} Submenu`}
                    aria-expanded={isExpanded}
                  >
                    <ChevronDown
                      className={`w-5 h-5 text-white transition-transform ${
                        isExpanded ? "rotate-180 text-electric" : ""
                      }`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div className="pl-4 pr-2 py-2 space-y-2 bg-navy-dark/60 rounded-lg my-1">
                    <Link
                      href={pillar.hubHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 text-sm sm:text-base font-bold ${
                        pathname === pillar.hubHref
                          ? "text-electric font-black"
                          : "text-electric hover:text-white"
                      }`}
                    >
                      All {pillar.pillarName} Services &raquo;
                    </Link>

                    {pillar.subcategories.map((subcat) => (
                      <div
                        key={subcat.title}
                        className="pt-1 border-t border-white/10"
                      >
                        <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {subcat.title}
                        </p>
                        <div className="space-y-0.5">
                          {subcat.items.map((item) => {
                            const isItemActive = isRouteActive(
                              item.Canonical_URL_Path,
                            );
                            return (
                              <Link
                                key={item.Menu_Item_ID}
                                href={item.Canonical_URL_Path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${
                                  isItemActive
                                    ? "text-white font-bold bg-navy-light/40"
                                    : "text-slate-300 hover:text-white"
                                }`}
                              >
                                <Star
                                  className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                                  aria-hidden="true"
                                />
                                <span>{item.Menu_Label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Service Areas Submenu (Mobile & Tablet) */}
          <div>
            <div
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
                isAreasActive
                  ? "text-electric bg-navy-light/60 font-black"
                  : "text-slate-200 hover:text-electric hover:bg-navy-light"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleMobileSubmenu("areas")}
                className="flex-1 text-left"
              >
                Service Areas
              </button>
              <button
                type="button"
                onClick={() => toggleMobileSubmenu("areas")}
                className="p-1.5 focus:outline-hidden"
                aria-label="Toggle Service Areas Submenu"
                aria-expanded={mobileSubmenu === "areas"}
              >
                <ChevronDown
                  className={`w-5 h-5 text-white transition-transform ${
                    mobileSubmenu === "areas" ? "rotate-180 text-electric" : ""
                  }`}
                />
              </button>
            </div>

            {mobileSubmenu === "areas" && (
              <div className="pl-3 pr-2 py-2 space-y-2 bg-navy-dark/70 rounded-lg my-1">
                <Link
                  href="/service-areas"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-sm sm:text-base font-bold ${
                    pathname === "/service-areas"
                      ? "text-electric font-black"
                      : "text-electric hover:text-white"
                  }`}
                >
                  All Service Areas &raquo;
                </Link>

                {NAVBAR_REGIONS.map((region) => {
                  const isRegOpen = mobileAreaRegion === region.regionSlug;
                  return (
                    <div
                      key={region.regionSlug}
                      className="border-t border-white/10 pt-1"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAreaRegion((prev) =>
                            prev === region.regionSlug
                              ? null
                              : region.regionSlug,
                          )
                        }
                        className="w-full flex items-center justify-between px-3 py-2 text-sm sm:text-base font-bold text-white hover:text-electric"
                        aria-expanded={isRegOpen}
                      >
                        <span>
                          {region.regionName} ({region.totalLocations})
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isRegOpen ? "rotate-180 text-electric" : ""
                          }`}
                        />
                      </button>

                      {isRegOpen && (
                        <div className="pl-3 pr-1 pb-2 space-y-2 max-h-[45vh] overflow-y-auto">
                          <Link
                            href={region.hubHref}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-2 py-1 text-xs font-bold text-brightYellow hover:underline"
                          >
                            {region.regionName} Hub &rarr;
                          </Link>

                          {region.groups.map((grp) => (
                            <div
                              key={grp.municipalitySlug}
                              className="pt-1 border-t border-white/10"
                            >
                              <div className="flex items-center justify-between px-2 py-1">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                  {grp.municipalityName}
                                </span>
                                <Link
                                  href={grp.hubHref}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="text-[11px] font-bold text-brightYellow hover:underline"
                                >
                                  Hub &rarr;
                                </Link>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 pl-1">
                                {grp.locations.map((loc) => {
                                  const isLocActive = isRouteActive(loc.href);
                                  return (
                                    <Link
                                      key={loc.routeId}
                                      href={loc.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded transition-colors ${
                                        isLocActive
                                          ? "text-white font-bold bg-navy-light/40"
                                          : "text-slate-300 hover:text-white"
                                      }`}
                                    >
                                      <Star
                                        className="w-3 h-3 flex-shrink-0 transition-colors"
                                        aria-hidden="true"
                                      />
                                      <span className="truncate">
                                        {loc.name}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Project Photos Submenu (Mobile & Tablet) */}
          <div>
            <div
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
                isGalleryActive
                  ? "text-electric bg-navy-light/60 font-black"
                  : "text-slate-200 hover:text-electric hover:bg-navy-light"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleMobileSubmenu("gallery")}
                className="flex-1 text-left"
              >
                Project Photos
              </button>
              <button
                type="button"
                onClick={() => toggleMobileSubmenu("gallery")}
                className="p-1.5 focus:outline-hidden"
                aria-label="Toggle Project Photos Submenu"
                aria-expanded={mobileSubmenu === "gallery"}
              >
                <ChevronDown
                  className={`w-5 h-5 text-white transition-transform ${
                    mobileSubmenu === "gallery" ? "rotate-180 text-electric" : ""
                  }`}
                />
              </button>
            </div>

            {mobileSubmenu === "gallery" && (
              <div className="pl-4 pr-2 py-2 space-y-1 bg-navy-dark/60 rounded-lg my-1">
                <Link
                  href="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-sm sm:text-base font-bold ${
                    pathname === "/gallery"
                      ? "text-electric font-black"
                      : "text-electric hover:text-white"
                  }`}
                >
                  All Project Photos &raquo;
                </Link>
                {GALLERY_NAV_ITEMS.map((item) => {
                  const isItemActive = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${
                        isItemActive
                          ? "text-white font-bold bg-navy-light/40"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Learning Center (Mobile & Tablet) */}
          <Link
            href="/learning-center"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
              isLearningCenterActive
                ? "text-electric bg-navy-light/60 font-black"
                : "text-slate-200 hover:text-electric hover:bg-navy-light"
            }`}
          >
            Learning Center
          </Link>

          {/* More Submenu */}
          <div>
            <button
              onClick={() => toggleMobileSubmenu("more")}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[18px] font-bold text-slate-200 hover:text-electric hover:bg-navy-light transition-colors"
            >
              <span>More</span>
              <ChevronDown
                className={`w-4 h-4 text-white transition-transform ${
                  mobileSubmenu === "more" ? "rotate-180 text-electric" : ""
                }`}
              />
            </button>
            {mobileSubmenu === "more" && (
              <div className="pl-6 pr-2 py-1 space-y-1 bg-navy-dark/60 rounded-lg my-1">
                <Link
                  href="/24-7-emergency-hvac-services"
                  onClick={() => {
                    setSelectedMoreAction(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 text-sm sm:text-base font-bold rounded transition-colors ${
                    isRouteActive("/24-7-emergency-hvac-services")
                      ? "text-white bg-navy-light/40"
                      : "text-brightRed hover:text-white"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span>24/7 Emergency HVAC Services</span>
                </Link>
                <Link
                  href="/air-duct-and-ventilation-cleaning-service"
                  onClick={() => {
                    setSelectedMoreAction(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 text-sm sm:text-base rounded transition-colors ${
                    isRouteActive("/air-duct-and-ventilation-cleaning-service")
                      ? "text-white font-bold bg-navy-light/40"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span>Air Duct & Ventilation Cleaning</span>
                </Link>
                <Link
                  href="/chimney-sweep"
                  onClick={() => {
                    setSelectedMoreAction(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 text-sm sm:text-base rounded transition-colors ${
                    isRouteActive("/chimney-sweep")
                      ? "text-white font-bold bg-navy-light/40"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span>Chimney Sweep</span>
                </Link>
                <button
                  onClick={() => {
                    setSelectedMoreAction("financing");
                    onOpenFinancing?.();
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${
                    selectedMoreAction === "financing"
                      ? "text-white font-bold bg-navy-light/40"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span>Financing Options</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedMoreAction("maintenance");
                    onOpenMaintenance?.();
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${
                    selectedMoreAction === "maintenance"
                      ? "text-white font-bold bg-navy-light/40"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5 flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span>Service Agreements</span>
                </button>
              </div>
            )}
          </div>

          {/* Contact */}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-[18px] font-bold transition-colors ${
              isContactActive
                ? "text-electric bg-navy-light/60 font-black"
                : "text-slate-200 hover:text-electric hover:bg-navy-light"
            }`}
          >
            Contact
          </Link>

          {/* Direct Emergency Dispatch in Drawer */}
          <div className="pt-3 border-t border-navy-light/60">
            <a
              href={PHONE_TEL}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-brightYellow text-navy font-black text-sm uppercase tracking-wider shadow"
            >
              <span>Call Emergency: {PHONE_NUMBER}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
