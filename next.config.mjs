/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  experimental: {
    scrollRestoration: false,
  },
};

// `npm run export:static` sets this to build a file:// friendly copy of the
// site (see scripts/export-static.mjs). Vercel builds never set it.
if (process.env.STATIC_EXPORT === '1') {
  nextConfig.output = 'export';
  // A placeholder; the export script rewrites it to relative paths.
  nextConfig.assetPrefix = '/__kp_static__';
  nextConfig.images = { unoptimized: true };
}

export default nextConfig;
