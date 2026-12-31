/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  experimental: {
    scrollRestoration: false,
  },
};

// `npm run cf:build` (scripts/cloudflare.mjs) sets STATIC_EXPORT=cloudflare: the
// same pages as plain static files for Cloudflare's free static hosting; the chat
// runs in cloudflare/worker.ts instead of src/app/api.
if (process.env.STATIC_EXPORT === 'cloudflare') {
  nextConfig.output = 'export';
  nextConfig.images = { unoptimized: true };
}

// `npm run export:static` sets this to build a file:// friendly copy of the
// site (see scripts/export-static.mjs). Vercel builds never set it.
if (process.env.STATIC_EXPORT === '1') {
  nextConfig.output = 'export';
  // A placeholder; the export script rewrites it to relative paths.
  nextConfig.assetPrefix = '/__kp_static__';
  nextConfig.images = { unoptimized: true };
}

export default nextConfig;
