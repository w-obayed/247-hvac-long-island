export type GallerySlug =
  | 'index'
  | 'our-team'
  | 'heating'
  | 'plumbing'
  | 'cooling'
  | 'maintenance'
  | 'residential'
  | 'commercial';

export type GalleryTileSpan = 'hero' | 'tall' | 'wide' | 'square';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: GalleryTileSpan;
}

export interface GalleryPageConfig {
  slug: GallerySlug;
  href: string;
  navLabel: string;
  badgeText: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  heroAlt: string;
  ctaHeading: string;
  ctaDescription: string;
  photos: GalleryPhoto[];
}

export const GALLERY_NAV_ITEMS: Array<{ label: string; href: string; slug: GallerySlug }> = [
  { label: 'Our Team', href: '/gallery/our-team', slug: 'our-team' },
  { label: 'Heating', href: '/gallery/heating', slug: 'heating' },
  { label: 'Plumbing', href: '/gallery/plumbing', slug: 'plumbing' },
  { label: 'Cooling', href: '/gallery/cooling', slug: 'cooling' },
  { label: 'Maintenance', href: '/gallery/maintenance', slug: 'maintenance' },
  { label: 'Residential', href: '/gallery/residential', slug: 'residential' },
  { label: 'Commercial', href: '/gallery/commercial', slug: 'commercial' },
];

const SPANS: GalleryTileSpan[] = [
  'hero',
  'tall',
  'square',
  'wide',
  'square',
  'tall',
  'square',
  'square',
  'wide',
  'square',
  'tall',
  'square',
  'wide',
  'square',
  'square',
  'tall',
  'square',
  'wide',
];

function spanAt(idx: number): GalleryTileSpan {
  return SPANS[idx % SPANS.length];
}

export const GALLERY_PAGES: Record<GallerySlug, GalleryPageConfig> = {
  index: {
    slug: 'index',
    href: '/gallery',
    navLabel: 'Project Photos',
    badgeText: '247 HVAC Portfolio & Field Photography',
    title: 'Project Photos Gallery',
    description:
      'Explore HVAC installations, mechanical rooms, rooftop systems, diagnostic service work, and our Long Island field team in action.',
    seoTitle: 'Project Photos Gallery | 247 HVAC of Long Island',
    seoDescription:
      'Browse real HVAC installation, heating, cooling, plumbing, maintenance, residential, commercial, and team photography from 247 HVAC of Long Island.',
    heroImage: '/images/work-gallery/hvac-installation/technician-hvac-installation-022.jpeg',
    heroAlt: '247 HVAC of Long Island technician working on an HVAC system installation',
    ctaHeading: 'Ready to Upgrade or Service Your HVAC System?',
    ctaDescription:
      'Schedule a diagnostic visit, emergency repair, or free installation estimate anywhere across Nassau County, Suffolk County, and NYC.',
    photos: [
      {
        id: 'idx-1',
        src: '/images/work-gallery/hvac-installation/technician-hvac-installation-023.jpeg',
        alt: '247 HVAC technician performing precision HVAC equipment installation',
        caption: 'Field HVAC Equipment Installation',
        category: 'Installation',
        span: 'hero',
      },
      {
        id: 'idx-2',
        src: '/images/work-gallery/commercial-hvac/commercial-rooftop-hvac-039.jpeg',
        alt: 'Commercial rooftop HVAC packaged unit installation',
        caption: 'Commercial Rooftop HVAC Unit',
        category: 'Commercial',
        span: 'tall',
      },
      {
        id: 'idx-3',
        src: '/images/work-gallery/air-conditioning/outdoor-hvac-equipment-010.jpeg',
        alt: 'Outdoor central air conditioning condenser unit setup',
        caption: 'Central Air Condenser System',
        category: 'Cooling',
        span: 'square',
      },
      {
        id: 'idx-4',
        src: '/images/work-gallery/heating/heating-piping-equipment-072.jpeg',
        alt: 'Hydronic heating piping and mechanical assembly',
        caption: 'Hydronic Heating & Piping Assembly',
        category: 'Heating',
        span: 'wide',
      },
      {
        id: 'idx-5',
        src: '/images/brand/team/team-image-2.jpg',
        alt: '247 HVAC of Long Island service technicians on site',
        caption: '247 HVAC Field Technicians',
        category: 'Our Team',
        span: 'square',
      },
      {
        id: 'idx-6',
        src: '/images/work-gallery/ductless-mini-splits/ductless-mini-split-system-185.jpeg',
        alt: 'Ductless mini-split heat pump system installation',
        caption: 'Ductless Mini-Split Heat Pump',
        category: 'Cooling',
        span: 'tall',
      },
      {
        id: 'idx-7',
        src: '/images/services/boilers-water-heaters/boilers-water-heaters-image-3.jpg',
        alt: 'High-efficiency boiler and water heater copper piping',
        caption: 'Boiler & Water Heater Piping',
        category: 'Plumbing',
        span: 'square',
      },
      {
        id: 'idx-8',
        src: '/images/work-gallery/hvac-repair/hvac-service-repair-231.jpeg',
        alt: 'Technician inspecting HVAC electrical and refrigerant components',
        caption: 'Diagnostic Inspection & Tune-Up',
        category: 'Maintenance',
        span: 'square',
      },
      {
        id: 'idx-9',
        src: '/images/work-gallery/hvac-installation/residential-hvac-installation-090.jpeg',
        alt: 'Residential home HVAC system installation',
        caption: 'Residential Comfort System',
        category: 'Residential',
        span: 'wide',
      },
      {
        id: 'idx-10',
        src: '/images/brand/company-vehicles/company-vehicles-image-2.jpg',
        alt: '247 HVAC of Long Island stocked service vehicle',
        caption: '24/7 Mobile Service Fleet',
        category: 'Our Team',
        span: 'square',
      },
      {
        id: 'idx-11',
        src: '/images/work-gallery/boiler-installation/boiler-heating-system-112.jpeg',
        alt: 'Boiler heating system and zone control manifold',
        caption: 'High-Efficiency Boiler System',
        category: 'Heating',
        span: 'tall',
      },
      {
        id: 'idx-12',
        src: '/images/work-gallery/commercial-hvac/commercial-hvac-installation-202.jpeg',
        alt: 'Commercial building HVAC mechanical installation',
        caption: 'Commercial Mechanical Setup',
        category: 'Commercial',
        span: 'square',
      },
      {
        id: 'idx-13',
        src: '/images/shared/hvac-tools/hvac-service-tools-165.jpeg',
        alt: 'HVAC diagnostic gauges and service tools in use',
        caption: 'Precision Diagnostic Tooling',
        category: 'Maintenance',
        span: 'wide',
      },
      {
        id: 'idx-14',
        src: '/images/work-gallery/hvac-installation/technician-hvac-installation-024.jpeg',
        alt: 'HVAC technician completing equipment commissioning',
        caption: 'System Commissioning & Testing',
        category: 'Installation',
        span: 'square',
      },
    ],
  },

  'our-team': {
    slug: 'our-team',
    href: '/gallery/our-team',
    navLabel: 'Our Team',
    badgeText: 'Meet 247 HVAC of Long Island',
    title: 'Our Team & Service Fleet',
    description:
      'Licensed, experienced Long Island HVAC technicians and stocked mobile service vehicles ready 24/7 for residential and commercial dispatch.',
    seoTitle: 'Our Team & Fleet Photos | 247 HVAC of Long Island',
    seoDescription:
      'View genuine photographs of the 247 HVAC of Long Island technician team and stocked 24/7 emergency service fleet.',
    heroImage: '/images/brand/team/team-image.jpg',
    heroAlt: '247 HVAC of Long Island technicians and team members',
    ctaHeading: 'Work With Long Island’s Trusted HVAC Team',
    ctaDescription:
      'Our technicians are on call 24 hours a day, 7 days a week for fast diagnostics, repairs, and installations.',
    photos: [
      ...[
        'team-image.jpg',
        'team-image-2.jpg',
        'team-image-3.jpg',
        'team-image-4.jpg',
        'team-image-5.jpg',
        'team-image-6.jpg',
      ].map((file, i) => ({
        id: `team-${i + 1}`,
        src: `/images/brand/team/${file}`,
        alt: `247 HVAC of Long Island team and field technicians (${i + 1})`,
        caption: `247 HVAC Field Technician Team #${i + 1}`,
        category: 'Our Team',
        span: spanAt(i),
      })),
      ...[
        'company-vehicles-image.jpg',
        'company-vehicles-image-2.jpg',
        'company-vehicles-image-3.jpg',
        'company-vehicles-image-4.jpg',
        'company-vehicles-image-5.jpg',
        'company-vehicles-image-6.jpg',
        'company-vehicles-image-7.jpg',
        'company-vehicles-image-8.jpg',
        'company-vehicles-image-9.jpg',
        'company-vehicles-image-10.jpg',
      ].map((file, i) => ({
        id: `fleet-${i + 1}`,
        src: `/images/brand/company-vehicles/${file}`,
        alt: `247 HVAC of Long Island service truck and mobile dispatch vehicle (${i + 1})`,
        caption: `Stocked Service Vehicle #${i + 1}`,
        category: 'Service Fleet',
        span: spanAt(i + 6),
      })),
    ],
  },

  heating: {
    slug: 'heating',
    href: '/gallery/heating',
    navLabel: 'Heating',
    badgeText: 'Furnaces, Boilers & Hydronic Heating',
    title: 'Heating Systems Gallery',
    description:
      'High-efficiency furnaces, condensing boilers, hydronic manifolds, and heating control systems engineered for Long Island winters.',
    seoTitle: 'Heating Project Photos | 247 HVAC of Long Island',
    seoDescription:
      'Browse heating system, furnace, boiler, and hydronic piping photographs from 247 HVAC of Long Island.',
    heroImage: '/images/services/heating-controls/heating-controls-image.jpg',
    heroAlt: 'High-efficiency heating system and mechanical controls installation',
    ctaHeading: 'Need Reliable Heating Service or Replacement?',
    ctaDescription:
      'Get fast furnace or boiler diagnostics, 24/7 emergency heat restoration, or a free high-efficiency heating quote.',
    photos: [
      {
        id: 'heat-1',
        src: '/images/work-gallery/boiler-installation/boiler-heating-system-112.jpeg',
        alt: 'High-efficiency boiler heating system with precision piping',
        caption: 'High-Efficiency Boiler Heating System',
        category: 'Boiler System',
        span: 'hero',
      },
      {
        id: 'heat-2',
        src: '/images/work-gallery/heating/heating-piping-equipment-072.jpeg',
        alt: 'Hydronic heating piping manifold and circulator assembly',
        caption: 'Hydronic Piping & Manifold Assembly',
        category: 'Hydronic Heating',
        span: 'tall',
      },
      {
        id: 'heat-3',
        src: '/images/work-gallery/heating/heating-piping-equipment-073.jpeg',
        alt: 'Heating system mechanical piping and zone valves',
        caption: 'Zone Valve & Piping Configuration',
        category: 'Hydronic Heating',
        span: 'square',
      },
      {
        id: 'heat-4',
        src: '/images/work-gallery/heating/heating-piping-equipment-074.jpeg',
        alt: 'Commercial and residential heating equipment piping',
        caption: 'Heating Equipment Distribution Lines',
        category: 'Heating Piping',
        span: 'wide',
      },
      ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, i) => ({
        id: `heat-ctrl-${n}`,
        src: `/images/services/heating-controls/heating-controls-image-${n}.jpg`,
        alt: `Heating system, furnace, and controls equipment (${n})`,
        caption: `Heating & Controls Equipment #${n}`,
        category: 'Heating & Controls',
        span: spanAt(i + 4),
      })),
    ],
  },

  plumbing: {
    slug: 'plumbing',
    href: '/gallery/plumbing',
    navLabel: 'Plumbing',
    badgeText: 'Water Heaters, Hydronic Piping & Fixtures',
    title: 'Plumbing & Water Heating Gallery',
    description:
      'Tankless water heaters, indirect storage tanks, copper distribution manifolds, and mechanical room plumbing installations.',
    seoTitle: 'Plumbing & Water Heater Photos | 247 HVAC of Long Island',
    seoDescription:
      'Browse water heater, hydronic boiler piping, and mechanical plumbing photographs from 247 HVAC of Long Island.',
    heroImage: '/images/services/boilers-water-heaters/boilers-water-heaters-image.jpg',
    heroAlt: 'Copper piping, expansion tank, and high-efficiency water heating equipment',
    ctaHeading: 'Schedule Water Heater or Plumbing Service',
    ctaDescription:
      'From tankless water heater upgrades to hydronic piping and emergency leaks, our licensed team is ready 24/7.',
    photos: [
      ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n, i) => ({
        id: `plumb-${n}`,
        src: `/images/services/boilers-water-heaters/boilers-water-heaters-image-${n}.jpg`,
        alt: `Water heater, hydronic piping, and mechanical plumbing installation (${n})`,
        caption: `Water Heating & Piping Setup #${n}`,
        category: 'Plumbing & Water Heating',
        span: spanAt(i),
      })),
      {
        id: 'plumb-ref-1',
        src: '/images/services/reference-images/water-heater-installation.jpg',
        alt: 'Residential water heater installation and shutoff valves',
        caption: 'Water Heater Installation',
        category: 'Water Heaters',
        span: 'wide',
      },
      {
        id: 'plumb-ref-2',
        src: '/images/services/reference-images/boiller-installation-repair-e1661179456943.jpg',
        alt: 'Hydronic boiler and copper plumbing manifold',
        caption: 'Hydronic Manifold & Piping',
        category: 'Mechanical Plumbing',
        span: 'tall',
      },
    ],
  },

  cooling: {
    slug: 'cooling',
    href: '/gallery/cooling',
    navLabel: 'Cooling',
    badgeText: 'Central AC, Condensers & Mini-Splits',
    title: 'Cooling & Air Conditioning Gallery',
    description:
      'High-SEER2 central air conditioning condensers, inverter heat pumps, and whisper-quiet ductless mini-split systems.',
    seoTitle: 'Cooling & AC Project Photos | 247 HVAC of Long Island',
    seoDescription:
      'Explore central air conditioning, outdoor condenser, and ductless mini-split photographs from 247 HVAC of Long Island.',
    heroImage: '/images/work-gallery/air-conditioning/air-conditioning-installation-249.jpeg',
    heroAlt: 'High-efficiency central air conditioning condenser unit installation',
    ctaHeading: 'Keep Your Property Cool All Summer',
    ctaDescription:
      'Book central AC repair, seasonal cooling maintenance, or a free estimate on a high-efficiency air conditioning upgrade.',
    photos: [
      ...[250, 251, 252, 253, 254, 255, 256, 257].map((n, i) => ({
        id: `cool-ac-${n}`,
        src: `/images/work-gallery/air-conditioning/air-conditioning-installation-${n}.jpeg`,
        alt: `Central air conditioning condenser and cooling installation (${n})`,
        caption: `Central AC Installation #${i + 1}`,
        category: 'Central AC',
        span: spanAt(i),
      })),
      ...[12, 13, 14, 15].map((n, i) => ({
        id: `cool-out-${n}`,
        src: `/images/work-gallery/air-conditioning/outdoor-hvac-equipment-0${n}.jpeg`,
        alt: `Outdoor air conditioning condenser equipment (${n})`,
        caption: `Outdoor Condenser Unit #${i + 1}`,
        category: 'Cooling Equipment',
        span: spanAt(i + 8),
      })),
      ...[173, 174, 175, 176, 177, 178].map((n, i) => ({
        id: `cool-ms-${n}`,
        src: `/images/work-gallery/ductless-mini-splits/ductless-mini-split-system-${n}.jpeg`,
        alt: `Ductless mini-split cooling and heat pump system (${n})`,
        caption: `Ductless Mini-Split System #${i + 1}`,
        category: 'Mini-Splits',
        span: spanAt(i + 12),
      })),
    ],
  },

  maintenance: {
    slug: 'maintenance',
    href: '/gallery/maintenance',
    navLabel: 'Maintenance',
    badgeText: 'Diagnostics, Tune-Ups & Precision Care',
    title: 'HVAC Maintenance & Service Gallery',
    description:
      'Preventive seasonal tune-ups, refrigerant pressure checks, electrical diagnostics, and precision component servicing.',
    seoTitle: 'HVAC Maintenance & Service Photos | 247 HVAC of Long Island',
    seoDescription:
      'See 247 HVAC of Long Island technicians performing preventive maintenance, diagnostics, and precision HVAC service.',
    heroImage: '/images/work-gallery/hvac-repair/hvac-service-repair-215.jpeg',
    heroAlt: '247 HVAC technician servicing and inspecting HVAC equipment',
    ctaHeading: 'Protect Your System With Preventive Maintenance',
    ctaDescription:
      'Avoid unexpected breakdowns with a 21-point seasonal tune-up or annual HVAC service agreement.',
    photos: [
      ...[216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226].map((n, i) => ({
        id: `maint-rep-${n}`,
        src: `/images/work-gallery/hvac-repair/hvac-service-repair-${n}.jpeg`,
        alt: `HVAC system maintenance, inspection, and diagnostic servicing (${n})`,
        caption: `System Diagnostics & Service #${i + 1}`,
        category: 'Maintenance & Repair',
        span: spanAt(i),
      })),
      ...[166, 167, 168, 169, 170, 171].map((n, i) => ({
        id: `maint-tool-${n}`,
        src: `/images/shared/hvac-tools/hvac-service-tools-${n}.jpeg`,
        alt: `HVAC manifold gauges, testing instruments, and service tools (${n})`,
        caption: `Precision Testing & Calibration #${i + 1}`,
        category: 'Diagnostic Tools',
        span: spanAt(i + 11),
      })),
    ],
  },

  residential: {
    slug: 'residential',
    href: '/gallery/residential',
    navLabel: 'Residential',
    badgeText: 'Home Heating & Cooling Comfort',
    title: 'Residential HVAC Gallery',
    description:
      'Clean, code-compliant residential HVAC installations, outdoor condensers, heat pumps, and indoor comfort systems for Long Island homes.',
    seoTitle: 'Residential HVAC Project Photos | 247 HVAC of Long Island',
    seoDescription:
      'Browse residential HVAC installation and home comfort photographs from 247 HVAC of Long Island.',
    heroImage: '/images/work-gallery/hvac-installation/residential-hvac-installation-085.jpeg',
    heroAlt: 'Residential home HVAC system installation by 247 HVAC of Long Island',
    ctaHeading: 'Upgrade Your Home Comfort Today',
    ctaDescription:
      'Request a free in-home HVAC estimate or schedule same-day residential heating and cooling service.',
    photos: [
      86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
    ].map((n, i) => ({
      id: `res-${n}`,
      src: `/images/work-gallery/hvac-installation/residential-hvac-installation-${String(n).padStart(3, '0')}.jpeg`,
      alt: `Residential HVAC installation and home climate equipment (${n})`,
      caption: `Residential HVAC Installation #${i + 1}`,
      category: 'Residential HVAC',
      span: spanAt(i),
    })),
  },

  commercial: {
    slug: 'commercial',
    href: '/gallery/commercial',
    navLabel: 'Commercial',
    badgeText: 'Rooftop Units & Commercial Mechanical',
    title: 'Commercial HVAC Gallery',
    description:
      'Commercial rooftop packaged units, multi-zone climate control systems, and heavy-duty mechanical installations for Long Island & NYC businesses.',
    seoTitle: 'Commercial HVAC Project Photos | 247 HVAC of Long Island',
    seoDescription:
      'Explore commercial rooftop HVAC units and commercial building mechanical installations from 247 HVAC of Long Island.',
    heroImage: '/images/work-gallery/commercial-hvac/commercial-rooftop-hvac-029.jpeg',
    heroAlt: 'Commercial rooftop HVAC unit installation',
    ctaHeading: 'Dependable Commercial HVAC Solutions',
    ctaDescription:
      'Partner with 247 HVAC for commercial rooftop service, preventive maintenance contracts, and emergency dispatch.',
    photos: [
      ...[30, 31, 32, 33, 34, 35].map((n, i) => ({
        id: `comm-rtu-${n}`,
        src: `/images/work-gallery/commercial-hvac/commercial-rooftop-hvac-0${n}.jpeg`,
        alt: `Commercial rooftop packaged HVAC unit (${n})`,
        caption: `Commercial Rooftop Unit #${i + 1}`,
        category: 'Rooftop HVAC',
        span: spanAt(i),
      })),
      ...[58, 59, 60, 61, 62, 63].map((n, i) => ({
        id: `comm-eq-${n}`,
        src: `/images/work-gallery/commercial-hvac/commercial-hvac-equipment-0${n}.jpeg`,
        alt: `Commercial HVAC mechanical equipment and ductwork (${n})`,
        caption: `Commercial Equipment #${i + 1}`,
        category: 'Commercial Equipment',
        span: spanAt(i + 6),
      })),
      ...[195, 196, 197, 198, 199, 200].map((n, i) => ({
        id: `comm-inst-${n}`,
        src: `/images/work-gallery/commercial-hvac/commercial-hvac-installation-${n}.jpeg`,
        alt: `Commercial building HVAC system installation (${n})`,
        caption: `Commercial Installation #${i + 1}`,
        category: 'Commercial Installation',
        span: spanAt(i + 12),
      })),
    ],
  },
};
