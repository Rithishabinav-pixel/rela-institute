const ALLOW_SEARCH_INDEXING = process.env.ALLOW_SEARCH_INDEXING === 'true'

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  poweredByHeader: false,
  experimental: {
    // Caps how many static-generation workers/pages run concurrently during
    // `next build`. With ~550 routes the default spawns dozens of workers,
    // each opening its own Prisma connection pool - that collectively
    // exceeds the local Postgres max_connections (100) and fails the build
    // with "sorry, too many clients already". Keeping concurrency low here
    // trades some build time for staying under that connection ceiling.
    staticGenerationMinPagesPerWorker: 150,
    staticGenerationMaxConcurrency: 4,
  },
  images: {
    qualities: [50, 75, 90, 100],
    remotePatterns: [
      new URL('https://articles.relainstitute.com/wp-content/uploads/**'),
      new URL('https://articles.relainstitute.com/wp-content/themes/**'),
      new URL('https://articles.relainstitute.com/wp-content/cache/**'),
      new URL('https://img.youtube.com/vi/**'),
    ],
    // Needed so next/image can serve uploaded Department Icon SVGs (see
    // src/app/api/admin/departments/upload-icon/route.js, which sanitizes
    // SVGs with DOMPurify before they're saved). contentSecurityPolicy keeps
    // the optimizer from executing any script that sanitization missed.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Static landing pages live at public/lp/<name>/index.html but are served
  // at the clean URL /lp/<name> (their CSS, script and images use absolute
  // /lp/<name>/... paths, so they load correctly from that URL). The old
  // .../index.html address redirects to the clean one, keeping the query
  // string (UTM tags). Names containing a dot (files such as
  // /lp/enquiry-form.js) are not matched.
  async redirects() {
    return [
      {source: '/wp-content/uploads/2026/03/MHC-04-03-2026.pdf',
        destination: '/assets/pdf/MHC.pdf',
        permanent: true,

      },
      {
        source: '/lp/:name([^/.]+)/index.html',
        destination: '/lp/:name',
        permanent: false,
      },
      // Doctor detail pages moved from the plural /doctors/[slug] to the
      // singular /doctor/[slug] (the listing stays at /doctors). Excludes
      // "thank-you", which is a real static page under /doctors and must
      // keep resolving there, not redirect into the nonexistent /doctor/thank-you.
      {
        source: '/doctors/:slug((?!thank-you$)[^/.]+)',
        destination: '/doctor/:slug',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/lp/:name([^/.]+)',
        destination: '/lp/:name/index.html',
      },
    ];
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://cdn.gtranslate.net https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://use.typekit.net https://p.typekit.net",
      "img-src 'self' data: blob: https: http:",
      "font-src 'self' https://use.typekit.net https://p.typekit.net data:",
      "connect-src 'self' https://cdn.gtranslate.net https://translate.googleapis.com https://challenges.cloudflare.com",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://challenges.cloudflare.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join('; ');

    const headers = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
      },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'Content-Security-Policy-Report-Only', value: csp },
    ];

    if (!ALLOW_SEARCH_INDEXING) {
      headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    }

    return [
      {
        source: '/:path*',
        headers,
      },
    ];
  },
};

export default nextConfig;
