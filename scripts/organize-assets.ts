import fs from 'node:fs';
import path from 'node:path';
import type { LocationRoute, ServiceRoute } from '../types/routing.ts';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const LEGACY_ASSETS_DIR = path.join(PUBLIC_DIR, '247 havc');

const locations: LocationRoute[] = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data', 'generated', 'locations.json'), 'utf8')
);
const services: ServiceRoute[] = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data', 'generated', 'services.json'), 'utf8')
);

function collectSourceFiles(dir: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!fs.existsSync(dir)) return map;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of Array.from(collectSourceFiles(full).entries())) {
        map.set(k, v);
      }
    } else {
      map.set(entry.name.toLowerCase(), full);
    }
  }
  return map;
}

function main() {
  const sourceByFilename = collectSourceFiles(LEGACY_ASSETS_DIR);
  const targets = [
    ...locations.map((l) => ({
      id: l.Route_ID,
      publicPath: l.Image_Public_Path,
      filename: l.Image_Filename,
    })),
    ...services.map((s) => ({
      id: s.Service_ID,
      publicPath: s.Image_Public_Path,
      filename: s.Image_Filename,
    })),
  ];

  let present = 0;
  let copied = 0;
  const missing: Array<{ id: string; publicPath: string }> = [];

  for (const item of targets) {
    if (!item.publicPath) continue;
    const dest = path.join(PUBLIC_DIR, item.publicPath.replace(/^\/+/, ''));
    if (fs.existsSync(dest)) {
      present++;
      continue;
    }

    const src = sourceByFilename.get((item.filename || path.basename(dest)).toLowerCase());
    if (src && fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
      copied++;
    } else {
      missing.push({ id: item.id, publicPath: item.publicPath });
    }
  }

  console.log(
    `Asset check complete: ${present} already present, ${copied} copied into public/247-havc/, ${missing.length} missing WebP assets`
  );
  if (missing.length > 0) {
    console.log('Sample missing WebP files (first 10):', missing.slice(0, 10));
  }
}

main();
