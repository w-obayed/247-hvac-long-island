import fs from 'node:fs';
import path from 'node:path';
import zipData from '@/data/verified/location-zip-codes.json';
import projectData from '@/data/verified/location-projects.json';
import financingData from '@/data/verified/financing-rebates.json';
import { getAllLocations, getAllServices } from '@/lib/routing';
import type { LocationRoute } from '@/types/routing';

/**
 * Verified, client-supplied and official-program content for Service Area pages.
 * Every getter enforces strict verification and region/location matching rules
 * and returns empty results when no verified data applies, so the corresponding
 * UI section stays hidden.
 */

export interface VerifiedZipRecord {
  routeId: string;
  region?: string;
  municipality?: string;
  locationName?: string;
  pageType?: string;
  regionSlug?: string;
  municipalitySlug?: string;
  locationSlug?: string;
  targetUrlPath?: string;
  zipCodes: string[];
  verificationStatus?: string;
}

type RawZipEntry = string[] | VerifiedZipRecord;

export interface RawLocationProject {
  id: string;
  verificationStatus?: string;
  ownerSignoff?: string;
  routeId?: string;
  title: string;
  locationName?: string;
  locationSlug?: string;
  municipality?: string;
  municipalitySlug?: string;
  region?: string;
  regionSlug?: string;
  community?: string;
  category: string;
  serviceSlug?: string;
  serviceHref?: string;
  description?: string;
  image: string;
  imageAlt: string;
  projectDate?: string;
  permitOrInvoiceRef?: string;
}

export interface LocationProject {
  id: string;
  routeId: string;
  title: string;
  category: string;
  community?: string;
  description?: string;
  image: string;
  imageAlt: string;
  serviceHref?: string;
  projectDate?: string;
}

export interface ServiceGalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

/**
 * General HVAC Installation & Service Gallery assets selected from verified local
 * photographs in `public/247 havc/` (excluding `service-areas/` and logos).
 * Kept strictly separate from `data/verified/location-projects.json` so representative
 * service photography is never mixed with verified completed company projects.
 */
const GENERAL_HVAC_SERVICE_GALLERY: ServiceGalleryItem[] = [
  {
    id: 'air-conditioning-systems',
    title: 'Air Conditioning Systems',
    description:
      'Central air conditioning installation, replacement, and cooling system upgrades for residential and commercial spaces.',
    image: '/images/services/air-conditioning-installation/air-conditioning-installation-image-3.jpg',
    imageAlt:
      'Outdoor central air conditioning condenser unit with louvered metal housing and top fan grille',
    objectPosition: 'center 45%',
  },
  {
    id: 'heating-systems',
    title: 'Heating Systems',
    description:
      'Multi-zone hydronic heating, precision piping, and high-efficiency heating installations for dependable winter comfort.',
    image: '/images/services/boilers-water-heaters/boilers-water-heaters-image-3.jpg',
    imageAlt:
      'Multi-zone hydronic heating system with copper distribution manifold, circulator pumps, zone controls, and indirect storage tank',
    objectPosition: 'center',
  },
  {
    id: 'boiler-systems',
    title: 'Boiler Systems',
    description:
      'High-efficiency condensing boiler installations, zone controls, and indirect hot water heating solutions.',
    image: '/images/services/boilers-water-heaters/boilers-water-heaters-image-7.jpg',
    imageAlt:
      'Wall-mounted stainless steel high-efficiency condensing boiler connected to copper piping, expansion tank, and indirect water heaters',
    objectPosition: 'center',
  },
  {
    id: 'heat-pumps',
    title: 'Heat Pumps',
    description:
      'Inverter-driven cold-climate heat pump systems engineered for efficient year-round heating and cooling.',
    image: '/images/services/air-conditioning-installation/air-conditioning-installation-image-10.jpg',
    imageAlt:
      'Outdoor inverter heat pump condenser unit installed on an elevated composite mounting pad',
    objectPosition: 'center 30%',
  },
  {
    id: 'ductless-mini-split-systems',
    title: 'Ductless Mini-Split Systems',
    description:
      'Flexible single- and multi-zone ductless heat pump and air conditioning systems for room-by-room comfort.',
    image: '/images/services/air-conditioning-installation/air-conditioning-installation-image-4.jpg',
    imageAlt:
      'Dual-fan side-discharge outdoor multi-zone ductless mini-split condenser mounted on exterior wall brackets',
    objectPosition: 'center',
  },
  {
    id: 'hvac-repair-and-maintenance',
    title: 'HVAC Repair & Maintenance',
    description:
      'System diagnostics, preventive seasonal tune-ups, and 24/7 repair service across major heating and cooling equipment.',
    image: '/images/services/heat-pump-repair/heat-pump-repair-image-11.jpg',
    imageAlt:
      'Two HVAC technicians inspecting wiring and servicing an open outdoor inverter condenser unit',
    objectPosition: 'center',
  },
];

export interface FinancingInfo {
  body: string;
  image?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface OfficialProgramItem {
  id: string;
  verificationStatus: string;
  programType: string;
  name: string;
  details: string;
  interestRate: string;
  eligibility: string;
  rebateOrIncentive: string;
  officialSourceUrl: string;
  availability: string;
  applicableRegions: string[];
  lastVerifiedDate: string;
}

export interface IncentiveItem {
  id?: string;
  programType?: string;
  name: string;
  shortTitle?: string;
  summary?: string;
  eligibilitySummary?: string;
  iconKey?: 'nyserda' | 'pseg-heat-pump' | 'pseg-efficiency' | 'coned-heat' | 'coned-water' | 'national-grid' | 'default';
  isCommercialOnly?: boolean;
  description?: string;
  rebateOrIncentive?: string;
  interestRate?: string;
  eligibility?: string;
  availability?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  lastVerifiedDate?: string;
}

export interface FinancingRebates {
  financing: FinancingInfo | null;
  financingPrograms: OfficialProgramItem[];
  incentives: IncentiveItem[];
}

interface RawFinancingData {
  financing?: FinancingInfo | null;
  incentives?: IncentiveItem[];
  programs?: OfficialProgramItem[];
}

const zipByRoute = zipData as Record<string, RawZipEntry>;
const rawProjects = (Array.isArray(projectData) ? projectData : []) as RawLocationProject[];
const rawFinancing = (financingData || {}) as RawFinancingData;

const PLACEHOLDER_PATTERN = /\[(?:ENTER|CONFIRM|TODO|TBD|PLACEHOLDER)[^\]]*\]/i;
const DISALLOWED_SIGNOFFS = new Set([
  '',
  'pending',
  'no',
  'none',
  'tbd',
  'n/a',
  'rejected',
  'unapproved',
  'awaiting',
]);

function hasPlaceholder(value?: string | null): boolean {
  if (!value) return false;
  return PLACEHOLDER_PATTERN.test(value);
}

function isValidHttpUrl(url?: string | null): boolean {
  if (!url) return false;
  return /^https?:\/\/\S+$/i.test(url.trim());
}

function publicAssetExists(publicPath?: string | null): boolean {
  if (!publicPath || typeof publicPath !== 'string') return false;
  const trimmed = publicPath.trim();
  if (!trimmed || hasPlaceholder(trimmed)) return false;
  const normalized = trimmed.replace(/^\/+/, '');
  if (!normalized || normalized.includes('..')) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', normalized));
  } catch {
    return false;
  }
}

function extractValidZips(entry?: RawZipEntry): string[] {
  if (!entry) return [];

  let list: string[] = [];
  if (Array.isArray(entry)) {
    list = entry;
  } else if (typeof entry === 'object' && Array.isArray(entry.zipCodes)) {
    const status = (entry.verificationStatus ?? '').trim();
    if (status && status !== 'Verified') return [];
    list = entry.zipCodes;
  } else {
    return [];
  }

  const seen = new Set<string>();
  const result: string[] = [];
  for (const zip of list) {
    const value = String(zip ?? '').trim();
    if (/^\d{5}$/.test(value) && !seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}

export interface ZipCoverageResult {
  zipCodes: string[];
  isTownSummary: boolean;
  isPartialTownSummary: boolean;
  verifiedCommunityCount: number;
  totalCommunityCount: number;
}

export function getVerifiedZipCoverage(route: LocationRoute): ZipCoverageResult {
  if (!route || !route.Route_ID) {
    return {
      zipCodes: [],
      isTownSummary: false,
      isPartialTownSummary: false,
      verifiedCommunityCount: 0,
      totalCommunityCount: 0,
    };
  }

  // Individual location page: direct lookup by Route_ID only
  if (route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]') {
    const zipCodes = extractValidZips(zipByRoute[route.Route_ID]);
    return {
      zipCodes,
      isTownSummary: false,
      isPartialTownSummary: false,
      verifiedCommunityCount: zipCodes.length > 0 ? 1 : 0,
      totalCommunityCount: 1,
    };
  }

  // Town Hub / Municipality page: direct verified hub ZIPs OR verified child-location summary
  if (route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]') {
    const directHubZips = extractValidZips(zipByRoute[route.Route_ID]);
    if (directHubZips.length > 0) {
      return {
        zipCodes: directHubZips,
        isTownSummary: true,
        isPartialTownSummary: false,
        verifiedCommunityCount: 1,
        totalCommunityCount: 1,
      };
    }

    const childLocations = getAllLocations().filter(
      (loc) =>
        loc.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]' &&
        loc.Region_Slug === route.Region_Slug &&
        loc.Municipality_Slug === route.Municipality_Slug
    );

    const uniqueZips = new Set<string>();
    let verifiedCommunityCount = 0;

    for (const child of childLocations) {
      const childZips = extractValidZips(zipByRoute[child.Route_ID]);
      if (childZips.length > 0) {
        verifiedCommunityCount += 1;
        for (const z of childZips) {
          uniqueZips.add(z);
        }
      }
    }

    const sortedZips = Array.from(uniqueZips).sort((a, b) => a.localeCompare(b));
    return {
      zipCodes: sortedZips,
      isTownSummary: true,
      isPartialTownSummary:
        verifiedCommunityCount > 0 && verifiedCommunityCount < childLocations.length,
      verifiedCommunityCount,
      totalCommunityCount: childLocations.length,
    };
  }

  // County / Regional hubs do not display ZIP summaries
  return {
    zipCodes: [],
    isTownSummary: false,
    isPartialTownSummary: false,
    verifiedCommunityCount: 0,
    totalCommunityCount: 0,
  };
}

export function getVerifiedZipCodes(route: LocationRoute): string[] {
  return getVerifiedZipCoverage(route).zipCodes;
}

function isProjectPubliclyApproved(p: RawLocationProject): boolean {
  if (!p || typeof p !== 'object') return false;

  const status = (p.verificationStatus ?? '').trim();
  if (!/^verified(\s+completed\s+project)?$/i.test(status)) {
    return false;
  }

  const signoffLower = (p.ownerSignoff ?? '').trim().toLowerCase();
  if (DISALLOWED_SIGNOFFS.has(signoffLower) || signoffLower.startsWith('pending')) {
    return false;
  }

  const title = (p.title ?? '').trim();
  const category = (p.category ?? '').trim();
  const image = (p.image ?? '').trim();
  const imageAlt = (p.imageAlt ?? '').trim();
  const description = (p.description ?? '').trim();

  if (!title || !category || !image || !imageAlt) return false;
  if (
    hasPlaceholder(title) ||
    hasPlaceholder(category) ||
    hasPlaceholder(description) ||
    hasPlaceholder(image) ||
    hasPlaceholder(imageAlt)
  ) {
    return false;
  }

  // Require the referenced image file to actually exist in public/
  if (!publicAssetExists(image)) return false;

  return true;
}

export function getVerifiedProjects(route: LocationRoute, limit = 6): LocationProject[] {
  if (!route || rawProjects.length === 0) return [];

  const isIndividualLocation =
    route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]';
  const isTownHub = route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]';
  if (!isIndividualLocation && !isTownHub) return [];

  const allLocations = getAllLocations();
  const locById = new Map(allLocations.map((l) => [l.Route_ID, l]));
  const locByComposite = new Map(
    allLocations.map((l) => [
      `${l.Region.toLowerCase()}|${l.Municipality_or_Borough.toLowerCase()}|${l.Location_Slug.toLowerCase()}`,
      l,
    ])
  );
  const serviceBySlug = new Map(getAllServices().map((s) => [s.Service_Slug, s]));

  const matched: LocationProject[] = [];

  for (const p of rawProjects) {
    if (!isProjectPubliclyApproved(p)) continue;

    // Resolve the canonical LocationRoute for this project
    let mappedLoc = p.routeId ? locById.get(p.routeId) : undefined;
    if (!mappedLoc && p.region && p.municipality && p.locationSlug) {
      const key = `${p.region.trim().toLowerCase()}|${p.municipality.trim().toLowerCase()}|${p.locationSlug.trim().toLowerCase()}`;
      mappedLoc = locByComposite.get(key);
    }

    let belongsToRoute = false;
    if (isIndividualLocation) {
      belongsToRoute = Boolean(
        (p.routeId && p.routeId === route.Route_ID) ||
          (mappedLoc && mappedLoc.Route_ID === route.Route_ID)
      );
    } else if (isTownHub) {
      belongsToRoute = Boolean(
        (p.routeId && p.routeId === route.Route_ID) ||
          (mappedLoc &&
            mappedLoc.Region_Slug === route.Region_Slug &&
            mappedLoc.Municipality_Slug === route.Municipality_Slug)
      );
    }

    if (!belongsToRoute) continue;

    const resolvedServiceHref =
      p.serviceHref && p.serviceHref.startsWith('/')
        ? p.serviceHref
        : p.serviceSlug
          ? serviceBySlug.get(p.serviceSlug)?.Canonical_URL_Path
          : undefined;

    matched.push({
      id: p.id,
      routeId: mappedLoc?.Route_ID || p.routeId || route.Route_ID,
      title: p.title.trim(),
      category: p.category.trim(),
      community: (p.community || p.locationName || mappedLoc?.Location_Name || '').trim() || undefined,
      description: p.description?.trim() || undefined,
      image: p.image.trim(),
      imageAlt: p.imageAlt.trim(),
      serviceHref: resolvedServiceHref,
      projectDate: p.projectDate?.trim() || undefined,
    });

    if (matched.length >= limit) break;
  }

  return matched;
}

function isOfficialProgramPubliclyEligible(
  program: OfficialProgramItem,
  regionName: string
): boolean {
  if (!program || typeof program !== 'object') return false;
  if ((program.verificationStatus ?? '').trim() !== 'Verified Official Program') return false;

  const name = (program.name ?? '').trim();
  const details = (program.details ?? '').trim();
  if (!name || !details) return false;

  if (
    hasPlaceholder(name) ||
    hasPlaceholder(details) ||
    hasPlaceholder(program.interestRate) ||
    hasPlaceholder(program.eligibility) ||
    hasPlaceholder(program.rebateOrIncentive) ||
    hasPlaceholder(program.officialSourceUrl)
  ) {
    return false;
  }

  if (program.officialSourceUrl && !isValidHttpUrl(program.officialSourceUrl)) {
    return false;
  }

  if (!Array.isArray(program.applicableRegions) || program.applicableRegions.length === 0) {
    return false;
  }

  const normalizedTarget = regionName.trim().toLowerCase();
  return program.applicableRegions.some(
    (r) => String(r ?? '').trim().toLowerCase() === normalizedTarget
  );
}

const OFFICIAL_REBATE_PRESENTATION: Record<
  string,
  {
    shortTitle: string;
    summary: string;
    eligibilitySummary: string;
    iconKey: NonNullable<IncentiveItem['iconKey']>;
    sortOrder: number;
    isCommercialOnly?: boolean;
  }
> = {
  'FIN-007': {
    shortTitle: 'NYSERDA Comfort Home Program',
    summary:
      'Seal-and-insulate package incentives for air sealing and insulation prior to or alongside heat pump upgrades.',
    eligibilitySummary: '1–4 family NY homes with a participating contractor',
    iconKey: 'nyserda',
    sortOrder: 1,
  },
  'FIN-001': {
    shortTitle: 'PSEG Long Island Heat Pump Rebates',
    summary:
      'Utility rebates for qualifying ENERGY STAR cold-climate air-source and ground-source heat pump installations.',
    eligibilitySummary: 'PSEG Long Island residential electric customers',
    iconKey: 'pseg-heat-pump',
    sortOrder: 2,
  },
  'FIN-002': {
    shortTitle: 'PSEG Long Island Energy Efficiency',
    summary:
      'Rebates for qualifying ENERGY STAR heat pump water heaters, smart thermostats, and home weatherization upgrades.',
    eligibilitySummary: 'PSEG Long Island residential accounts; program limits apply',
    iconKey: 'pseg-efficiency',
    sortOrder: 3,
  },
  'FIN-003': {
    shortTitle: 'Con Edison Clean Heat Incentives',
    summary:
      'Contractor-applied invoice incentives for qualifying cold-climate air-source heat pump systems in NYC.',
    eligibilitySummary: 'Active Con Edison NYC electric customers; Manual J required',
    iconKey: 'coned-heat',
    sortOrder: 2,
  },
  'FIN-004': {
    shortTitle: 'Con Edison Water Heater Rebates',
    summary:
      'Standard $1,300 instant rebate for qualifying ENERGY STAR heat pump water heaters under 120 gallons.',
    eligibilitySummary: 'Active Con Edison residential electric customers in NYC',
    iconKey: 'coned-water',
    sortOrder: 3,
  },
  'FIN-008': {
    shortTitle: 'National Grid Energy Programs',
    summary:
      'No-cost home energy assessments and ConnectedSolutions smart thermostat demand-response rewards.',
    eligibilitySummary: 'National Grid NY residential customers in Long Island & NYC',
    iconKey: 'national-grid',
    sortOrder: 4,
  },
  'FIN-005': {
    shortTitle: 'Con Edison Commercial HVAC Incentives',
    summary:
      'Prescriptive and custom electrification incentives for commercial buildings, multifamily properties, and businesses.',
    eligibilitySummary: 'Con Edison commercial/industrial accounts; pre-approval required',
    iconKey: 'coned-heat',
    sortOrder: 5,
    isCommercialOnly: true,
  },
};

export function getVerifiedFinancingRebates(route: LocationRoute): FinancingRebates | null {
  if (!route || !route.Region) return null;

  const isIndividualLocation =
    route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]';
  const isTownHub = route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]';
  if (!isIndividualLocation && !isTownHub) return null;

  // Optional company-confirmed private financing block (only if verified & non-placeholder)
  const rawPrivateFinancing = rawFinancing.financing;
  const financing =
    rawPrivateFinancing &&
    typeof rawPrivateFinancing.body === 'string' &&
    rawPrivateFinancing.body.trim().length > 0 &&
    !hasPlaceholder(rawPrivateFinancing.body)
      ? rawPrivateFinancing
      : null;

  const financingPrograms: OfficialProgramItem[] = [];
  const matchedIncentives: Array<IncentiveItem & { _sortOrder: number }> = [];

  // Process verified official programs filtered by Applicable_Regions
  const programs = Array.isArray(rawFinancing.programs) ? rawFinancing.programs : [];
  for (const program of programs) {
    if (!isOfficialProgramPubliclyEligible(program, route.Region)) continue;

    if (program.programType.toLowerCase().includes('financing')) {
      financingPrograms.push(program);
    } else {
      const meta = OFFICIAL_REBATE_PRESENTATION[program.id];
      matchedIncentives.push({
        id: program.id,
        programType: program.programType,
        name: program.name,
        shortTitle: meta?.shortTitle || program.name,
        summary: meta?.summary || program.details,
        eligibilitySummary: meta?.eligibilitySummary || program.eligibility,
        iconKey: meta?.iconKey || 'default',
        isCommercialOnly: meta?.isCommercialOnly ?? false,
        description: program.details,
        rebateOrIncentive: program.rebateOrIncentive,
        interestRate: program.interestRate,
        eligibility: program.eligibility,
        availability: program.availability,
        sourceUrl: program.officialSourceUrl,
        sourceLabel: 'Learn More',
        lastVerifiedDate: program.lastVerifiedDate,
        _sortOrder: meta?.sortOrder ?? 99,
      });
    }
  }

  matchedIncentives.sort((a, b) => a._sortOrder - b._sortOrder);
  const incentives: IncentiveItem[] = matchedIncentives.map(({ _sortOrder, ...rest }) => rest);

  // Preserve any legacy manually-supplied verified incentives (non-placeholder only)
  const legacyIncentives = Array.isArray(rawFinancing.incentives) ? rawFinancing.incentives : [];
  for (const item of legacyIncentives) {
    if (!item || !item.name || hasPlaceholder(item.name) || hasPlaceholder(item.description)) {
      continue;
    }
    if (item.sourceUrl && !isValidHttpUrl(item.sourceUrl)) continue;
    incentives.push(item);
  }

  if (!financing && financingPrograms.length === 0 && incentives.length === 0) {
    return null;
  }

  return { financing, financingPrograms, incentives };
}

export function getServiceGalleryItems(route: LocationRoute): ServiceGalleryItem[] {
  if (!route) return [];
  const isIndividualLocation =
    route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]';
  const isTownHub = route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]';
  if (!isIndividualLocation && !isTownHub) return [];

  return GENERAL_HVAC_SERVICE_GALLERY.filter(
    (item) =>
      item.image &&
      !item.image.toLowerCase().includes('/service-areas/') &&
      publicAssetExists(item.image)
  );
}

export interface LocationExtras {
  zipCodes: string[];
  zipDescription?: string;
  galleryItems: ServiceGalleryItem[];
  projects: LocationProject[];
  financing: FinancingRebates | null;
}

/** Server-side helper: bundles all verified extras for a location or Town Hub. */
export function getLocationExtras(route: LocationRoute): LocationExtras {
  const isHub = route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]';
  const zipCoverage = getVerifiedZipCoverage(route);

  let zipDescription: string | undefined;
  if (zipCoverage.isTownSummary && zipCoverage.zipCodes.length > 0) {
    zipDescription = zipCoverage.isPartialTownSummary
      ? `Verified ZIP codes currently listed for communities across ${route.Location_Name} include the following.`
      : `Our technicians provide HVAC and plumbing service to the following verified ZIP codes across ${route.Location_Name}.`;
  }

  return {
    zipCodes: zipCoverage.zipCodes,
    zipDescription,
    galleryItems: getServiceGalleryItems(route),
    projects: getVerifiedProjects(route, isHub ? 3 : 6),
    financing: getVerifiedFinancingRebates(route),
  };
}
