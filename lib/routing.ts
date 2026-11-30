import locationsData from '@/data/generated/locations.json';
import locationCoordinatesData from '@/data/generated/location-coordinates.json';
import servicesData from '@/data/generated/services.json';
import navigationData from '@/data/generated/navigation.json';
import testimonialsData from '@/data/generated/testimonials.json';
import type {
  LocationRoute,
  ServiceRoute,
  NavigationItem,
  ClientTestimonial,
  PillarSlug,
} from '@/types/routing';

export const ALLOWED_PILLAR_SLUGS: PillarSlug[] = [
  'plumbing-service',
  'heating-service',
  'cooling-service',
  'residential-service',
  'commercial-service',
  'maintenance-service',
];

const INDEPENDENT_CITIES_HUB: LocationRoute = {
  Route_ID: 'LOC-INDEPENDENT-CITIES',
  Region: 'Nassau County',
  Municipality_or_Borough: 'Independent Cities (Nassau)',
  Location_Name: 'Independent Cities (Nassau)',
  Page_Type: 'Town Hub',
  Region_Slug: 'nassau-county',
  Municipality_Slug: 'independent-cities',
  Location_Slug: 'independent-cities',
  Dynamic_Route_Pattern: '/service-areas/[region]/[municipality]',
  Target_URL_Path: '/service-areas/nassau-county/independent-cities',
  Slug_Conflict_Flag: 'No',
  Legacy_URL_Match: '',
  Redirect_301_Required: 'Review',
  SEO_Title_Template:
    'HVAC & Plumbing Services in Independent Cities (Nassau), NY | Heating, Cooling & Drain Repair',
  Meta_Description_Template:
    'Trusted HVAC and plumbing contractors serving Glen Cove and Long Beach in Nassau County. Fast 24/7 AC repair, furnace & boiler service, water heaters, and drain cleaning.',
  H1_Heading_Template:
    'HVAC & Plumbing Repair, Installation & Maintenance in Independent Cities (Nassau), NY',
  Primary_Keyword: 'HVAC and plumber Glen Cove Long Beach NY',
  Image_Filename: 'hvac-services-nassau-county-ny.webp',
  Image_Folder_Path: '247 havc\\service-areas\\Nassau County\\Independent Cities',
  Image_Full_Path:
    '247 havc\\service-areas\\Nassau County\\Independent Cities\\hvac-services-nassau-county-ny.webp',
  Image_Public_Path:
    '/247-havc/service-areas/nassau-county/independent-cities/hvac-services-nassau-county-ny.webp',
  Image_ALT_Text:
    '24/7 heating, furnace, and central air conditioning repair and installation team in Glen Cove and Long Beach, Nassau County, NY',
  Image_Title_Attribute: 'Independent Cities (Nassau) Residential & Commercial HVAC Services',
  Image_Status: 'Pending',
  Banner_H1_Headline: 'Trusted HVAC & Plumbing Services in Independent Cities (Nassau), NY',
  Banner_Subheadline:
    'Fast same-day AC repair, heating & boiler service, water heaters, and emergency plumbing across Glen Cove, Long Beach, and Nassau County.',
  Banner_Primary_CTA: 'Schedule Service in Independent Cities | 24/7 Emergency Dispatch',
  Intro_Section_Brief:
    'Localized overview of residential & commercial HVAC and plumbing solutions, coastal climate demands, and 24/7 technician dispatch in Glen Cove and Long Beach, Nassau County, NY.',
  Featured_Service_Slugs:
    'plumbing-repair, drain-cleaning, water-heaters, heating-repair, boiler-services, ac-repair, ductless-mini-split-ac-systems, heat-pump-installation-and-repair, indoor-air-quality, commercial-hvac, commercial-plumbing, residential-hvac-maintenance',
  Assigned_Review_ID: '',
  Testimonial_Status: 'Awaiting Client Review',
  Sitemap_Parent_URL: '/service-areas/nassau-county',
  Sitemap_Internal_Links_Scope:
    'Links to all 2 independent cities in Nassau County (Glen Cove and Long Beach)',
  Contact_Section_Heading:
    'Request an HVAC or Plumbing Estimate in Independent Cities (Nassau)',
  Contact_Preselected_Area: 'Independent Cities, Nassau County, NY',
  Page_Sections_Blueprint:
    'Banner | Intro+Img | Services | Testimonial(Pending) | Accessible Sitemap | Contact',
  Page_Status: 'Not Started',
  Content_Status: 'Pending',
  SEO_QA_Status: 'Pending',
  Indexed_Status: 'Not Indexed',
  Notes: 'Hub page linking to Nassau County independent cities (Glen Cove & Long Beach)',
};

const SERVICE_AREA_FOLDER_BY_SLUG: Record<string, string> = {
  'nassau-county': 'Nassau County',
  'suffolk-county': 'Suffolk County',
  manhattan: 'Manhattan',
  queens: 'Queens',
  brooklyn: 'Brooklyn',
  'the-bronx': 'Bronx',
  'staten-island': 'Staten Island',
};

const HUB_LOCATION_IMAGES: Record<string, string> = {
  'nassau-county': '/247 havc/service-areas/Nassau County/mineola-nassau-county-ny-welcome-sign.webp',
  'suffolk-county': '/247 havc/service-areas/Suffolk County/riverhead-suffolk-county-ny-welcome-sign.webp',
  'new-york-city': '/247 havc/service-areas/Manhattan/manhattan-valley-manhattan-ny-welcome-sign.webp',
  manhattan: '/247 havc/service-areas/Manhattan/manhattan-valley-manhattan-ny-welcome-sign.webp',
  queens: '/247 havc/service-areas/Queens/queens-village-queens-ny-welcome-sign.webp',
  brooklyn: '/247 havc/service-areas/Brooklyn/brooklyn-heights-brooklyn-ny-welcome-sign.webp',
  'the-bronx': '/247 havc/service-areas/Bronx/fordham-bronx-ny-welcome-sign.webp',
  'staten-island': '/247 havc/service-areas/Staten Island/st-george-staten-island-ny-welcome-sign.webp',
  'town-of-hempstead': '/247 havc/service-areas/Nassau County/hempstead-nassau-county-ny-welcome-sign.webp',
  'town-of-north-hempstead': '/247 havc/service-areas/Nassau County/great-neck-nassau-county-ny-welcome-sign.webp',
  'town-of-oyster-bay': '/247 havc/service-areas/Nassau County/oyster-bay-nassau-county-ny-welcome-sign.webp',
  'independent-cities': '/247 havc/service-areas/Nassau County/glen-cove-nassau-county-ny-welcome-sign.webp',
  'town-of-babylon': '/247 havc/service-areas/Suffolk County/babylon-suffolk-county-ny-welcome-sign.webp',
  'town-of-huntington': '/247 havc/service-areas/Suffolk County/huntington-station-suffolk-county-ny-welcome-sign.webp',
  'town-of-smithtown': '/247 havc/service-areas/Suffolk County/smithtown-suffolk-county-ny-welcome-sign.webp',
  'town-of-islip': '/247 havc/service-areas/Suffolk County/islip-suffolk-county-ny-welcome-sign.webp',
  'town-of-brookhaven': '/247 havc/service-areas/Suffolk County/brookhaven-suffolk-county-ny-welcome-sign.webp',
  'town-of-riverhead': '/247 havc/service-areas/Suffolk County/riverhead-suffolk-county-ny-welcome-sign.webp',
  'town-of-southampton': '/247 havc/service-areas/Suffolk County/southampton-suffolk-county-ny-welcome-sign.webp',
  'town-of-east-hampton': '/247 havc/service-areas/Suffolk County/east-hampton-suffolk-county-ny-welcome-sign.webp',
  'town-of-southold': '/247 havc/service-areas/Suffolk County/southold-suffolk-county-ny-welcome-sign.webp',
  'town-of-shelter-island': '/247 havc/service-areas/Suffolk County/shelter-island-suffolk-county-ny-welcome-sign.webp',
};

function resolveLocationImagePath(loc: LocationRoute): string {
  if (loc.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]') {
    const folder =
      loc.Region_Slug === 'new-york-city'
        ? SERVICE_AREA_FOLDER_BY_SLUG[loc.Municipality_Slug]
        : SERVICE_AREA_FOLDER_BY_SLUG[loc.Region_Slug];
    if (folder) {
      const suffix =
        loc.Region_Slug === 'new-york-city'
          ? loc.Municipality_Slug.replace(/^the-/, '')
          : loc.Region_Slug;
      return `/247 havc/service-areas/${folder}/${loc.Location_Slug}-${suffix}-ny-welcome-sign.webp`;
    }
  }
  return HUB_LOCATION_IMAGES[loc.Location_Slug] || loc.Image_Public_Path;
}

const VERIFIED_SERVICE_IMAGE_OVERRIDES: Record<string, string> = {
  'SRV-001': '/247 havc/boiler-water-heater/278da669-a5fc-4950-8e6f-8bd0a60a9768.jpg',
  'SRV-003': '/247 havc/ac-installation/128065ad-e5a2-4695-97ae-351af26869c3.jpg',
  'SRV-004': '/247 havc/home/eecd853d-8982-4fca-bfef-5eec6f43619f.jpg',
  'SRV-015': '/247 havc/boiler-water-heater/2f303983-60b4-4a2e-ac64-4018be61207e.jpg',
  'SRV-016': '/247 havc/boiler-water-heater/8483fee8-b421-4e93-8caa-1ba9a4452e42.jpg',
  'SRV-023': '/247 havc/boiler-water-heater/a9fb462a-f83a-4438-ba04-66a5e476bd68.jpg',
  'SRV-024': '/247 havc/boiler-water-heater/bd0759d8-c0e6-4373-853b-87104409370e.jpg',
  'SRV-051': '/247 havc/boiler-water-heater/caeec357-8b06-4b52-bc29-4e69484c3882.jpg',
  'SRV-054': '/247 havc/ac-installation/6f4b8f70-314c-47ec-9ad0-74fb984ad2e9.jpg',
  'SRV-072': '/247 havc/heat-pump-repair/55f4dfda-dd29-4407-828c-4b37c1f22c20.jpg',
  'SRV-073': '/247 havc/heat-pump-repair/707f2c5c-38c7-46dd-a437-5326f87d7269.jpg',
  'SRV-082': '/247 havc/heating-and-controls/1baf5bc4-68a6-4acf-9d68-ef07c099e101.jpg',
  'SRV-087': '/247 havc/boiler-water-heater/e4530e79-2715-4272-bc27-de76ee87e960.jpg',
};

const rawLocations = locationsData as LocationRoute[];
const combinedLocations = rawLocations.some(
  (l) => l.Target_URL_Path === INDEPENDENT_CITIES_HUB.Target_URL_Path
)
  ? rawLocations
  : [...rawLocations, INDEPENDENT_CITIES_HUB];
const locations: LocationRoute[] = combinedLocations.map((loc) => ({
  ...loc,
  Image_Public_Path: resolveLocationImagePath(loc),
}));
const services: ServiceRoute[] = (servicesData as ServiceRoute[]).map((srv) =>
  VERIFIED_SERVICE_IMAGE_OVERRIDES[srv.Service_ID]
    ? { ...srv, Image_Public_Path: VERIFIED_SERVICE_IMAGE_OVERRIDES[srv.Service_ID] }
    : srv
);
const navigation = navigationData as NavigationItem[];
const testimonials = testimonialsData as ClientTestimonial[];

export function isAllowedPillarSlug(slug: string): slug is PillarSlug {
  return ALLOWED_PILLAR_SLUGS.includes(slug as PillarSlug);
}

export function getAllLocations(): LocationRoute[] {
  return locations;
}

export function getLocationByParams(
  region: string,
  municipality?: string,
  location?: string
): LocationRoute | undefined {
  if (!municipality && !location) {
    return locations.find(
      (item) =>
        item.Dynamic_Route_Pattern === '/service-areas/[region]' &&
        item.Region_Slug === region
    );
  }

  if (municipality && !location) {
    return locations.find(
      (item) =>
        item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]' &&
        item.Region_Slug === region &&
        item.Municipality_Slug === municipality
    );
  }

  return locations.find(
    (item) =>
      item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]' &&
      item.Region_Slug === region &&
      item.Municipality_Slug === municipality &&
      item.Location_Slug === location
  );
}

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface NearbyLocationItem {
  location: LocationRoute;
  distanceMiles: number;
  coordinates?: LocationCoordinates;
}

const locationCoordinates = locationCoordinatesData as Record<string, LocationCoordinates>;

function haversineMiles(a: LocationCoordinates, b: LocationCoordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function getLocationCoordinates(routeId: string): LocationCoordinates | undefined {
  return locationCoordinates[routeId];
}

export function getNearbyLocations(
  route: LocationRoute,
  limit = 12
): NearbyLocationItem[] {
  const origin = getLocationCoordinates(route.Route_ID);
  const leafCandidates = locations.filter(
    (item) =>
      item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]' &&
      item.Route_ID !== route.Route_ID
  );

  if (!origin) {
    return getSiblingLocations(route)
      .slice(0, limit)
      .map((loc) => ({
        location: loc,
        distanceMiles: 0,
        coordinates: getLocationCoordinates(loc.Route_ID),
      }));
  }

  const withDistances: NearbyLocationItem[] = [];
  for (const candidate of leafCandidates) {
    const coords = getLocationCoordinates(candidate.Route_ID);
    if (!coords) continue;
    const distanceMiles = haversineMiles(origin, coords);
    withDistances.push({
      location: candidate,
      distanceMiles: Number(distanceMiles.toFixed(1)),
      coordinates: coords,
    });
  }

  // Sort by true geographic distance, breaking ties in favor of same municipality, then same region
  withDistances.sort((a, b) => {
    const diff = a.distanceMiles - b.distanceMiles;
    if (Math.abs(diff) > 0.25) return diff;
    const aSameMuni = a.location.Municipality_Slug === route.Municipality_Slug ? 0 : 1;
    const bSameMuni = b.location.Municipality_Slug === route.Municipality_Slug ? 0 : 1;
    if (aSameMuni !== bSameMuni) return aSameMuni - bSameMuni;
    const aSameRegion = a.location.Region_Slug === route.Region_Slug ? 0 : 1;
    const bSameRegion = b.location.Region_Slug === route.Region_Slug ? 0 : 1;
    return aSameRegion - bSameRegion;
  });

  // Prefer genuinely nearby locations (within 15 miles); fall back to nearest if isolated (e.g. Fishers Island / Montauk)
  const withinRadius = withDistances.filter((item) => item.distanceMiles <= 15);
  const pool = withinRadius.length >= Math.min(6, limit) ? withinRadius : withDistances;

  const seenUrls = new Set<string>();
  const result: NearbyLocationItem[] = [];
  for (const item of pool) {
    if (seenUrls.has(item.location.Target_URL_Path)) continue;
    seenUrls.add(item.location.Target_URL_Path);
    result.push(item);
    if (result.length >= limit) break;
  }

  return result;
}

export function getChildLocations(parentRoute: LocationRoute): LocationRoute[] {
  if (parentRoute.Dynamic_Route_Pattern === '/service-areas/[region]') {
    return locations.filter(
      (item) =>
        item.Region_Slug === parentRoute.Region_Slug &&
        item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]'
    );
  }

  if (parentRoute.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]') {
    return locations.filter(
      (item) =>
        item.Region_Slug === parentRoute.Region_Slug &&
        item.Municipality_Slug === parentRoute.Municipality_Slug &&
        item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]'
    );
  }

  return [];
}

export function getSiblingLocations(route: LocationRoute): LocationRoute[] {
  if (route.Dynamic_Route_Pattern === '/service-areas/[region]') {
    return locations.filter(
      (item) =>
        item.Dynamic_Route_Pattern === '/service-areas/[region]' &&
        item.Route_ID !== route.Route_ID
    );
  }

  if (route.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]') {
    return locations.filter(
      (item) =>
        item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]' &&
        item.Region_Slug === route.Region_Slug &&
        item.Route_ID !== route.Route_ID
    );
  }

  return locations.filter(
    (item) =>
      item.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]' &&
      item.Region_Slug === route.Region_Slug &&
      item.Municipality_Slug === route.Municipality_Slug &&
      item.Route_ID !== route.Route_ID
  );
}

export function getRegionHubs(): LocationRoute[] {
  return locations.filter((item) => item.Dynamic_Route_Pattern === '/service-areas/[region]');
}

export function getAllServices(): ServiceRoute[] {
  return services;
}

export function getPillarHubs(): ServiceRoute[] {
  return services.filter((item) => item.Route_Type === 'Pillar Hub');
}

export function getServiceByParams(
  pillarService: string,
  serviceSlug?: string
): ServiceRoute | undefined {
  if (!isAllowedPillarSlug(pillarService)) return undefined;

  if (!serviceSlug) {
    return services.find(
      (item) => item.Pillar_Slug === pillarService && item.Route_Type === 'Pillar Hub'
    );
  }

  return services.find(
    (item) =>
      item.Pillar_Slug === pillarService &&
      item.Service_Slug === serviceSlug &&
      item.Route_Type !== 'Pillar Hub'
  );
}

export function getServicesForPillar(pillarSlug: PillarSlug): ServiceRoute[] {
  return services.filter(
    (item) =>
      item.Route_Type !== 'Pillar Hub' &&
      (item.Pillar_Slug === pillarSlug ||
        item.Cross_Listed_In_Pillars.toLowerCase().includes(
          pillarSlug.replace('-service', '').toLowerCase()
        ))
  );
}

export function resolveFeaturedServices(featuredSlugsRaw: string): ServiceRoute[] {
  if (!featuredSlugsRaw) {
    return services.filter((s) => s.Route_Type === 'Service Page').slice(0, 6);
  }

  const tokens = featuredSlugsRaw
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  const matched: ServiceRoute[] = [];
  for (const token of tokens) {
    const cleanToken = token.replace(/^\/+|\/+$/g, '');
    const found = services.find(
      (s) =>
        s.Canonical_URL_Path.toLowerCase().replace(/^\/+/, '') === cleanToken ||
        s.Service_Slug.toLowerCase() === cleanToken ||
        s.Service_ID.toLowerCase() === cleanToken
    );
    if (found && !matched.some((m) => m.Service_ID === found.Service_ID)) {
      matched.push(found);
    }
  }

  if (matched.length > 0) return matched;
  return services.filter((s) => s.Route_Type === 'Service Page').slice(0, 6);
}

export interface MegaMenuTree {
  [pillar: string]: {
    [subcategory: string]: NavigationItem[];
  };
}

export function getMegaMenuTree(): MegaMenuTree {
  const tree: MegaMenuTree = {};
  for (const item of navigation) {
    if (!tree[item.Menu_Pillar]) {
      tree[item.Menu_Pillar] = {};
    }
    if (!tree[item.Menu_Pillar][item.Menu_Subcategory]) {
      tree[item.Menu_Pillar][item.Menu_Subcategory] = [];
    }
    tree[item.Menu_Pillar][item.Menu_Subcategory].push(item);
  }
  return tree;
}

export interface NavbarPillarMenu {
  pillarName: string;
  pillarSlug: PillarSlug;
  hubHref: string;
  subcategories: Array<{
    title: string;
    items: NavigationItem[];
  }>;
  totalItems: number;
}

const ORDERED_NAV_PILLARS: Array<{ name: string; slug: PillarSlug }> = [
  { name: 'Heating', slug: 'heating-service' },
  { name: 'Plumbing', slug: 'plumbing-service' },
  { name: 'Cooling', slug: 'cooling-service' },
  { name: 'Maintenance', slug: 'maintenance-service' },
  { name: 'Residential', slug: 'residential-service' },
  { name: 'Commercial', slug: 'commercial-service' },
];

export function getNavbarPillars(): NavbarPillarMenu[] {
  const tree = getMegaMenuTree();
  const hubs = getPillarHubs();

  return ORDERED_NAV_PILLARS.map(({ name, slug }) => {
    const hub = hubs.find((h) => h.Pillar_Slug === slug || h.Primary_Pillar === name);
    const rawSubcats = tree[name] || {};
    const seenUrls = new Set<string>();
    const subcategories: Array<{ title: string; items: NavigationItem[] }> = [];
    let totalItems = 0;

    for (const [subTitle, rawItems] of Object.entries(rawSubcats)) {
      const uniqueItems = rawItems.filter((item) => {
        if (!item.Canonical_URL_Path || seenUrls.has(item.Canonical_URL_Path)) return false;
        seenUrls.add(item.Canonical_URL_Path);
        return true;
      });
      if (uniqueItems.length > 0) {
        subcategories.push({ title: subTitle, items: uniqueItems });
        totalItems += uniqueItems.length;
      }
    }

    return {
      pillarName: name,
      pillarSlug: slug,
      hubHref: hub ? hub.Canonical_URL_Path : `/${slug}`,
      subcategories,
      totalItems,
    };
  });
}

export interface NavbarAreaGroup {
  municipalityName: string;
  municipalitySlug: string;
  hubHref: string;
  locations: Array<{
    routeId: string;
    name: string;
    href: string;
  }>;
}

export interface NavbarRegionMenu {
  regionName: string;
  regionSlug: string;
  hubHref: string;
  groups: NavbarAreaGroup[];
  totalLocations: number;
}

const ORDERED_REGION_SLUGS = ['nassau-county', 'suffolk-county', 'new-york-city'];

export function getNavbarServiceAreas(): NavbarRegionMenu[] {
  const regionHubs = getRegionHubs();

  return ORDERED_REGION_SLUGS.map((regionSlug) => {
    const regionHub = regionHubs.find((r) => r.Region_Slug === regionSlug);
    const regionName = regionHub?.Region || regionSlug;
    const hubHref = regionHub?.Target_URL_Path || `/service-areas/${regionSlug}`;

    const muniHubs = locations.filter(
      (l) =>
        l.Region_Slug === regionSlug &&
        l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]'
    );

    const localItems = locations.filter(
      (l) =>
        l.Region_Slug === regionSlug &&
        l.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]/[location]'
    );

    const seenUrls = new Set<string>();
    const groupMap = new Map<string, NavbarAreaGroup>();

    for (const m of muniHubs) {
      groupMap.set(m.Municipality_Slug, {
        municipalityName: m.Municipality_or_Borough,
        municipalitySlug: m.Municipality_Slug,
        hubHref: m.Target_URL_Path,
        locations: [],
      });
    }

    for (const loc of localItems) {
      if (!loc.Target_URL_Path || seenUrls.has(loc.Target_URL_Path)) continue;
      seenUrls.add(loc.Target_URL_Path);

      let grp = groupMap.get(loc.Municipality_Slug);
      if (!grp) {
        grp = {
          municipalityName: loc.Municipality_or_Borough,
          municipalitySlug: loc.Municipality_Slug,
          hubHref: `/service-areas/${regionSlug}/${loc.Municipality_Slug}`,
          locations: [],
        };
        groupMap.set(loc.Municipality_Slug, grp);
      }

      grp.locations.push({
        routeId: loc.Route_ID,
        name: loc.Location_Name,
        href: loc.Target_URL_Path,
      });
    }

    const groups = Array.from(groupMap.values());
    const totalLocations = groups.reduce((acc, g) => acc + g.locations.length, 0);

    return {
      regionName,
      regionSlug,
      hubHref,
      groups,
      totalLocations,
    };
  });
}

export function getResolvedTestimonial(route: LocationRoute): ClientTestimonial | null {
  const approved = testimonials.filter(
    (t) => t.Client_Approval_Status === 'Verified & Approved'
  );
  if (approved.length === 0) return null;

  // 1. Exact match via Assigned_Review_ID or Mapped_Route_ID
  const exact = approved.find(
    (t) =>
      (route.Assigned_Review_ID && t.Review_ID === route.Assigned_Review_ID) ||
      t.Mapped_Route_ID === route.Route_ID
  );
  if (exact) return exact;

  // 2. Fallback to same Municipality_or_Borough when Fallback_Scope allows Town/Borough fallback
  const muniFallback = approved.find((t) => {
    const scope = (t.Fallback_Scope || '').toLowerCase();
    return (
      t.Municipality_or_Borough === route.Municipality_or_Borough &&
      (scope.includes('town') || scope.includes('borough') || scope.includes('municipality'))
    );
  });
  if (muniFallback) return muniFallback;

  // 3. Fallback to same Region when Fallback_Scope allows County/NYC fallback
  const regionFallback = approved.find((t) => {
    const scope = (t.Fallback_Scope || '').toLowerCase();
    return (
      t.Region === route.Region &&
      (scope.includes('county') || scope.includes('nyc') || scope.includes('region'))
    );
  });
  if (regionFallback) return regionFallback;

  return null;
}
