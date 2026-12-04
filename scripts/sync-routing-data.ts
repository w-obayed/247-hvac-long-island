import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import type * as XLSXType from 'xlsx';
import type {
  LocationRoute,
  ServiceRoute,
  NavigationItem,
  ClientTestimonial,
  RedirectRule,
} from '../types/routing.ts';

const require = createRequire(import.meta.url);
const XLSX = require('xlsx') as typeof XLSXType;

const ROOT_DIR = process.cwd();
const EXCEL_PATH = path.join(ROOT_DIR, 'HVAC_Website_Migration_and_Geographic_Routing_Master.xlsx');
const GOOGLE_EXPORT_URL =
  'https://docs.google.com/spreadsheets/d/1Wvwb_DOTdLY0PoMinLrA3g8ZJHHPFzvA/export?format=xlsx';
const OUTPUT_DIR = path.join(ROOT_DIR, 'data', 'generated');

function normalizeRedirectPath(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withSlash.replace(/\[([^\]]+)\]/g, ':$1');
}

async function ensureExcelFile(): Promise<string> {
  const forceRemote = process.argv.includes('--remote');
  if (!forceRemote && fs.existsSync(EXCEL_PATH)) {
    return EXCEL_PATH;
  }
  console.log(`Downloading master spreadsheet from ${GOOGLE_EXPORT_URL}...`);
  const res = await fetch(GOOGLE_EXPORT_URL);
  if (!res.ok) {
    throw new Error(`Failed to download spreadsheet: ${res.status} ${res.statusText}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(EXCEL_PATH, buf);
  return EXCEL_PATH;
}

async function main() {
  const excelFile = await ensureExcelFile();
  const workbook = XLSX.readFile(excelFile);

  const locations = XLSX.utils.sheet_to_json<LocationRoute>(
    workbook.Sheets['Geographic_Routing'],
    { defval: '' }
  );
  const services = XLSX.utils.sheet_to_json<ServiceRoute>(
    workbook.Sheets['Services_Matrix'],
    { defval: '' }
  );
  const navigation = XLSX.utils.sheet_to_json<NavigationItem>(
    workbook.Sheets['Navigation_Taxonomy'],
    { defval: '' }
  );
  const testimonials = XLSX.utils.sheet_to_json<ClientTestimonial>(
    workbook.Sheets['Client_Testimonials'],
    { defval: '' }
  );
  const auditRows = XLSX.utils.sheet_to_json<Record<string, string>>(
    workbook.Sheets['Website_Comparison_Audit'],
    { defval: '' }
  );

  // Compile 301 redirects from Website_Comparison_Audit + Geographic_Routing + Verified Legacy Aliases
  const redirectMap = new Map<string, RedirectRule>();

  // Fix outdated spreadsheet audit targets to verified canonical App Router paths
  const AUDIT_DESTINATION_OVERRIDES: Record<string, string> = {
    '/services/residential': '/residential-service',
    '/services/commercial': '/commercial-service',
    '/services/residential/ac-repair': '/cooling-service/ac-repair',
    '/services/residential/heating-repair': '/heating-service/heating-repair',
  };

  // Routes that remain live static pages or have no destination route yet
  const SKIP_AUDIT_SOURCES = new Set<string>([
    '/blog/:slug', // No /resources/:slug route exists yet
  ]);

  for (const row of auditRows) {
    const rawDest = normalizeRedirectPath(row.New_Target_URL_Path || '');
    const dest = AUDIT_DESTINATION_OVERRIDES[rawDest] || rawDest;
    const needsRedirect =
      (row.Redirect_301_Status || '').toLowerCase().includes('required') ||
      (row.Action_Decision || '').includes('301');
    if (!dest || !needsRedirect) continue;

    for (const legacyCol of [row.Legacy_Site_A_URL, row.Legacy_Site_B_URL]) {
      const src = normalizeRedirectPath(legacyCol || '');
      if (src && src !== dest && !SKIP_AUDIT_SOURCES.has(src) && !redirectMap.has(src)) {
        redirectMap.set(src, {
          source: src,
          destination: dest,
          permanent: true,
          reason: `${row.Audit_ID}: ${row.Action_Decision}`,
        });
      }
    }
  }

  for (const loc of locations) {
    if (!loc.Legacy_URL_Match || !loc.Target_URL_Path) continue;
    const src = normalizeRedirectPath(loc.Legacy_URL_Match);
    const dest = normalizeRedirectPath(loc.Target_URL_Path);
    if (src && dest && src !== dest && !redirectMap.has(src)) {
      redirectMap.set(src, {
        source: src,
        destination: dest,
        permanent: true,
        reason: `${loc.Route_ID}: Legacy_URL_Match`,
      });
    }
  }

  // Legacy static service-area folder & root alias migrations
  const LEGACY_STATIC_REDIRECTS: RedirectRule[] = [
    // 12 Legacy Alias Pages -> Canonical Destinations
    { source: '/about', destination: '/about-us', permanent: true, reason: 'Legacy alias -> canonical' },
    { source: '/contact-us', destination: '/contact', permanent: true, reason: 'Legacy alias -> canonical' },
    { source: '/emergency-hvac-services', destination: '/24-7-emergency-hvac-services', permanent: true, reason: 'Legacy alias -> canonical' },
    { source: '/air-conditioner-installation-replacement', destination: '/cooling-service/air-conditioning-installation-and-replacements', permanent: true, reason: 'Legacy alias -> canonical dynamic service' },
    { source: '/air-conditioners-repair-maintenance', destination: '/cooling-service/ac-repair', permanent: true, reason: 'Legacy alias -> canonical dynamic service' },
    { source: '/air-duct-cleaning', destination: '/air-duct-and-ventilation-cleaning-service', permanent: true, reason: 'Legacy alias -> canonical' },
    { source: '/furnace-installation-repair', destination: '/heating-service/furnaces', permanent: true, reason: 'Legacy alias -> canonical dynamic service' },
    { source: '/mini-splits', destination: '/heating-service/ductless-mini-split-ac-systems', permanent: true, reason: 'Legacy alias -> canonical dynamic service' },
    { source: '/water-heater-installation-repair', destination: '/plumbing-service/water-heater-installation-and-replacement', permanent: true, reason: 'Legacy alias -> canonical dynamic service' },
    // 10 Removed Legacy Static Service Pages -> Canonical Dynamic Service Routes
    { source: '/heating-services', destination: '/heating-service', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/cooling-services', destination: '/cooling-service', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/residential', destination: '/residential-service', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/commercial', destination: '/commercial-service', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/air-conditioning-repair', destination: '/cooling-service/ac-repair', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/air-conditioners-installation-replacement', destination: '/cooling-service/air-conditioning-installation-and-replacements', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/boiler-installation-repair', destination: '/heating-service/boiler-services', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/furnace-installation-repair-replacement', destination: '/heating-service/furnaces', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/mini-splits-ductless-heat-pumps-air-conditioners', destination: '/heating-service/ductless-mini-split-ac-systems', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/water-heater-installation-repair-replacement', destination: '/plumbing-service/water-heater-installation-and-replacement', permanent: true, reason: 'Consolidated legacy static service page -> canonical dynamic route' },
    { source: '/suffolk', destination: '/service-areas/suffolk-county', permanent: true, reason: 'Legacy alias -> canonical Suffolk hub' },
    // Overlapping Root Location Pages -> Canonical Geographic Hubs
    { source: '/queens', destination: '/service-areas/new-york-city/queens', permanent: true, reason: 'Legacy root location -> canonical Queens hub' },
    { source: '/suffolk-county', destination: '/service-areas/suffolk-county', permanent: true, reason: 'Legacy root location -> canonical Suffolk hub' },
  ];

  // Include audited legacy /service-areas/<slug> and root town alias redirects
  const auditFile = path.join(ROOT_DIR, 'data', 'legacy-service-areas-audit.json');
  if (fs.existsSync(auditFile)) {
    const legacyAudit = JSON.parse(fs.readFileSync(auditFile, 'utf8')) as Array<{
      slug: string;
      legacyUrl: string;
      targetUrl: string;
      redirectRequired: boolean;
    }>;
    for (const entry of legacyAudit) {
      if (entry.redirectRequired && entry.legacyUrl !== entry.targetUrl) {
        LEGACY_STATIC_REDIRECTS.push({
          source: entry.legacyUrl,
          destination: entry.targetUrl,
          permanent: true,
          reason: `Legacy static service-area migration (${entry.slug})`,
        });
      }
    }
  }

  const rootAliases = [
    'arverne', 'bronx', 'cambria-heights', 'far-rockaway', 'howard-beach',
    'laurelton', 'nassau-county', 'nassau', 'oceanside', 'ozone-park',
    'rockville-centre', 'rosedale', 'springfield-gardens', 'valley-stream',
    'wantagh', 'west-hempstead',
  ];
  const bySlug = new Map<string, string>();
  if (fs.existsSync(auditFile)) {
    const legacyAudit = JSON.parse(fs.readFileSync(auditFile, 'utf8')) as Array<{
      slug: string;
      targetUrl: string;
    }>;
    for (const e of legacyAudit) bySlug.set(e.slug, e.targetUrl);
  }
  for (const slug of rootAliases) {
    const src = `/${slug}`;
    const dest = bySlug.get(slug) || '/service-areas';
    LEGACY_STATIC_REDIRECTS.push({
      source: src,
      destination: dest,
      permanent: true,
      reason: `Legacy root location alias (${slug})`,
    });
  }

  for (const rule of LEGACY_STATIC_REDIRECTS) {
    if (rule.source !== rule.destination && !redirectMap.has(rule.source)) {
      redirectMap.set(rule.source, rule);
    }
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  fs.writeFileSync(path.join(OUTPUT_DIR, 'locations.json'), JSON.stringify(locations, null, 2));
  fs.writeFileSync(path.join(OUTPUT_DIR, 'services.json'), JSON.stringify(services, null, 2));
  fs.writeFileSync(path.join(OUTPUT_DIR, 'navigation.json'), JSON.stringify(navigation, null, 2));
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'testimonials.json'),
    JSON.stringify(testimonials, null, 2)
  );
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'redirects.json'),
    JSON.stringify(Array.from(redirectMap.values()), null, 2)
  );

  console.log(
    `Synced master data -> data/generated/: ${locations.length} locations, ${services.length} services, ${navigation.length} navigation items, ${testimonials.length} testimonials, ${redirectMap.size} redirects`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
