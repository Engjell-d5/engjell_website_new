/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'engjellrraklli.com',
        pathname: '/api/uploads/**',
      },
      {
        // d5 owns the blog content now, so images uploaded with a post are
        // served from its storage rather than this site's /api/uploads.
        // next/image throws on an unlisted host, so this has to be here
        // before any post references a d5-hosted image.
        protocol: 'https',
        hostname: 'app.division5.co',
        pathname: '/api/v1/storage/files/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/api/uploads/**',
      },
    ],
    // WebP only. At Next's default quality AVIF came out at about 26 KB for a
    // 1080px photo, which smeared detail and read as low resolution.
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 3600,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  reactStrictMode: true,
  swcMinify: true,
  // Optimize font loading to prevent render blocking
  optimizeFonts: true,
  // Enable standalone output for Docker
  output: 'standalone',
  // The podcast page used to live at /media. Keep the old URL alive with a
  // permanent redirect so existing links and search results don't 404.
  async redirects() {
    return [
      // The 16 Dec pine logo files, redrawn for the Swiss look on 17 Dec 2026:
      // old links get the new file in the matching role.
      ...[
        ['/brand/er-monogram-forest.svg', '/brand/er-monogram-red.svg'],
        ['/brand/er-monogram-paper.svg', '/brand/er-monogram-white.svg'],
        ['/brand/er-monogram-black.svg', '/brand/er-monogram-ink.svg'],
        ['/brand/er-monogram-small-black.svg', '/brand/er-monogram-ink.svg'],
        ['/brand/er-lockup-horizontal-pine.svg', '/brand/er-lockup-horizontal-red.svg'],
        ['/brand/er-lockup-stacked-pine.svg', '/brand/er-lockup-stacked-red.svg'],
        ['/brand/avatar-forest.svg', '/brand/avatar-red.svg'],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: '/media',
        destination: '/podcast',
        permanent: true,
      },
      // The Constraint Sprint (/sprint) was merged into the AI Integration
      // Sprint on 2026-11-12, and he took that off the site on 2026-12-15.
      // Old links and search results land on /work.
      ...['/sprint', '/ai-sprint'].map((source) => ({
        source,
        destination: '/work',
        permanent: true,
      })),
      // Short link on his BNA Tirana 2026 slides (QR code + spoken), to the
      // Albanian AI guide, now retired, so it lands on the Albanian essays.
      // Temporary so it can be repointed later; the UTM tags
      // let GA4 count the visits that came from the session.
      ...['/bna', '/BNA'].map((source) => ({
        source,
        destination: '/sq?utm_source=bna-2026&utm_medium=talk&utm_campaign=ai-guide#shkrime',
        permanent: false,
      })),
      // "Build what lasts" redesign (2026-12): the AI guide folds into Notes
      // and the contact page into the form on /work. /founder-questions is its
      // own page again (Edition 06 master, 17 Dec 2026).
      { source: '/ai-guide', destination: '/journal', permanent: true },
      // The Albanian AI guide goes the same way, to the Albanian essays on /sq
      // (there is no /sq/shkrime index page).
      { source: '/sq/udhezuesi-ai', destination: '/sq#shkrime', permanent: true },
      { source: '/contact', destination: '/work#contact', permanent: true },
    ];
  },
  // Headers for caching and security.
  // Note: Referrer-Policy is intentionally NOT set here — middleware.ts sets
  // it (strict-origin-when-cross-origin) for every route, and two different
  // values across the two layers made the effective policy hard to reason about.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/uploads/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
      // Production only: in development the chunk names carry no hash, so a
      // year-long cache kept browsers on old code after edits (17 Dec 2026).
      ...(process.env.NODE_ENV === 'production'
        ? [
            {
              source: '/_next/static/:path*',
              headers: [
                {
                  key: 'Cache-Control',
                  value: 'public, max-age=31536000, immutable',
                },
              ],
            },
          ]
        : []),
    ];
  },
}

module.exports = nextConfig
