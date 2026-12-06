import fs from 'node:fs';
import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
  },
  async redirects() {
    const redirectsFile = path.join(process.cwd(), 'data', 'generated', 'redirects.json');
    if (!fs.existsSync(redirectsFile)) return [];
    const rules = JSON.parse(fs.readFileSync(redirectsFile, 'utf8'));
    return rules.map((r) => ({
      source: r.source,
      destination: r.destination,
      permanent: r.permanent !== false,
    }));
  },
};

export default nextConfig;
