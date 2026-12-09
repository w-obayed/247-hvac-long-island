import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import redirectsData from '@/data/generated/redirects.json';
import { getAllLocations, getAllServices } from '@/lib/routing';
import { getAllManufacturers } from '@/lib/manufacturers';
import { getAllArticles } from '@/data/learning-center';
import { getSiteUrl } from '@/lib/utils';

const SITE_URL = getSiteUrl();

function getFileMtime(relativePath: string, fallback: Date): Date {
  try {
    return fs.statSync(path.join(process.cwd(), relativePath)).mtime;
  } catch {
    return fallback;
  }
}

function discoverStaticAppRoutes(
  appDir: string,
  currentDir = appDir,
  results: Array<{ routePath: string; fileMtime: Date }> = []
): Array<{ routePath: string; fileMtime: Date }> {
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name.startsWith('[') || entry.name === 'api' || entry.name.startsWith('_')) {
        continue;
      }
      discoverStaticAppRoutes(appDir, path.join(currentDir, entry.name), results);
    } else if (entry.name === 'page.tsx') {
      const rel = path.relative(appDir, currentDir).replace(/\\/g, '/');
      const routePath = rel ? `/${rel}` : '';
      const fileMtime = fs.statSync(path.join(currentDir, entry.name)).mtime;
      results.push({ routePath, fileMtime });
    }
  }
  return results;
}

const ROUTE_PRIORITY_OVERRIDES: Record<
  string,
  { priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }
> = {
  '': { priority: 1.0, changeFrequency: 'weekly' },
  '/service-areas': { priority: 0.9, changeFrequency: 'weekly' },
  '/learning-center': { priority: 0.9, changeFrequency: 'weekly' },
  '/manufacturers': { priority: 0.85, changeFrequency: 'weekly' },
  '/24-7-emergency-hvac-services': { priority: 0.85, changeFrequency: 'weekly' },
  '/business-listings': { priority: 0.6, changeFrequency: 'monthly' },
  '/privacy-policy': { priority: 0.3, changeFrequency: 'yearly' },
  '/terms-of-service': { priority: 0.3, changeFrequency: 'yearly' },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const phase = (process.env.NEXT_PUBLIC_ROLLOUT_PHASE || 'all').toLowerCase();
  const fallbackDate = new Date();
  const servicesMtime = getFileMtime('data/generated/services.json', fallbackDate);
  const locationsMtime = getFileMtime('data/generated/locations.json', fallbackDate);
  const manufacturersMtime = getFileMtime('data/generated/manufacturers.json', fallbackDate);

  const redirectedSources = new Set(
    (redirectsData as Array<{ source: string }>).map((r) => r.source)
  );
  const seenUrls = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (
    routePath: string,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
    priority: number,
    lastModified: Date
  ) => {
    const normalizedPath = routePath === '/' ? '' : routePath;
    if (normalizedPath && redirectedSources.has(normalizedPath)) return;
    const fullUrl = `${SITE_URL}${normalizedPath}`;
    if (seenUrls.has(fullUrl)) return;
    seenUrls.add(fullUrl);
    entries.push({
      url: fullUrl,
      lastModified,
      changeFrequency,
      priority,
    });
  };

  // 1. Dynamically discovered static App Router pages
  const appDir = path.join(process.cwd(), 'app');
  const staticPages = discoverStaticAppRoutes(appDir).sort((a, b) =>
    a.routePath.localeCompare(b.routePath)
  );
  for (const page of staticPages) {
    const cfg = ROUTE_PRIORITY_OVERRIDES[page.routePath] || {
      priority: 0.8,
      changeFrequency: 'weekly' as const,
    };
    addEntry(page.routePath, cfg.changeFrequency, cfg.priority, page.fileMtime);
  }

  // 2. 6 Pillar Hubs (0.95) & 91 canonical service/equipment/guide pages (0.9)
  for (const srv of getAllServices()) {
    addEntry(
      srv.Canonical_URL_Path,
      'weekly',
      srv.Route_Type === 'Pillar Hub' ? 0.95 : 0.9,
      servicesMtime
    );
  }

  // 3. 14 published manufacturer pages (0.8)
  for (const mfg of getAllManufacturers()) {
    addEntry(mfg.canonicalPath, 'weekly', 0.8, manufacturersMtime);
  }

  // 3b. Learning Center articles (0.8)
  for (const article of getAllArticles()) {
    addEntry(
      `/learning-center/${article.slug}`,
      'monthly',
      0.8,
      new Date(article.updatedAt || article.publishedAt)
    );
  }

  // 4. Location routes (3 regions, 19 municipality hubs, 605 individual location pages)
  for (const loc of getAllLocations()) {
    const isHub =
      loc.Dynamic_Route_Pattern !== '/service-areas/[region]/[municipality]/[location]';
    const isNassau = loc.Region_Slug === 'nassau-county';
    const isSuffolk = loc.Region_Slug === 'suffolk-county';
    const isNyc = loc.Region_Slug === 'new-york-city';

    let include = true;
    if (phase === 'phase-1') {
      include = isHub;
    } else if (phase === 'phase-2') {
      include = isHub || isNassau;
    } else if (phase === 'phase-3') {
      include = isHub || isNassau || isSuffolk;
    } else if (phase === 'all') {
      include = isHub || isNassau || isSuffolk || isNyc;
    }

    if (!include) continue;

    let priority = 0.7;
    if (loc.Dynamic_Route_Pattern === '/service-areas/[region]') {
      priority = 0.85;
    } else if (loc.Dynamic_Route_Pattern === '/service-areas/[region]/[municipality]') {
      priority = 0.8;
    }

    addEntry(loc.Target_URL_Path, 'weekly', priority, locationsMtime);
  }

  return entries;
}
