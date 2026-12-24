import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "allyonoarcade.com" },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.analytics.google.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
      {
        source: "/:path((?!_next/static|_next/image|favicon.ico).*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
      // Dev-mode Turbopack reuses the same chunk filename across recompiles,
      // so an immutable/1-year cache here means the browser silently keeps
      // serving pre-edit CSS/JS forever. Only safe once file content is
      // actually hashed per-build, i.e. production.
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ]
        : []),
    ];
  },

  experimental: {
    optimizeCss: true,
    // The admin panel posts Server Actions from code.allyonoarcade.com.
    serverActions: {
      allowedOrigins: [process.env.ADMIN_HOST ?? "code.allyonoarcade.com"],
    },
  },

  async redirects() {
    return [
      // Platform pages moved from /alternatives/[slug] to /all-games/[slug].
      { source: "/alternatives/:slug", destination: "/all-games/:slug", permanent: true },
      // Moved from a top-level cluster page to a blog article shortly after launch.
      { source: "/yono-arcade-apps", destination: "/blog/yono-arcade-apps", permanent: true },
      // Never-published blog slugs that live posts linked to (Google logged them as 404). Send to the real pages.
      { source: "/blog/yono-arcade-login", destination: "/login", permanent: true },
      { source: "/blog/yono-arcade-all-games", destination: "/all-games", permanent: true },
      { source: "/blog/yono-arcade-promo-code", destination: "/promo-codes", permanent: true },
      { source: "/blog/yono-arcade-customer-care-number", destination: "/customer-care", permanent: true },
      { source: "/blog/yono-arcade-apk-guide", destination: "/game-apk", permanent: true },
      // Dec 2026 clean-up: one-app posts that repeated each other, merged into the page that covers them all.
      ...[
        "arcade-91-vs-yono-arcade",
        "bingo-101-vs-yono-arcade",
        "boss-rummy-vs-yono-arcade",
        "cash-rummy-vs-yono-arcade",
        "jaiho-play-vs-yono-arcade",
        "jaiho-spin-vs-yono-arcade",
        "joy-rummy-vs-yono-arcade",
        "maha-games-vs-yono-arcade",
        "mbm-bet-vs-yono-arcade",
        "rush-gala-vs-yono-arcade",
        "spin-arcade-vs-yono-arcade",
        "spin-gold-vs-yono-arcade",
        "spin-rummy-vs-yono-arcade",
        "spin-winner-vs-yono-arcade",
        "vip-rummy-vs-yono-arcade",
        "win-rummy-vs-yono-arcade",
        "yn-777-vs-yono-arcade",
        "jaiho-play-vs-jaiho-arcade",
        "yono-arcade-vs-club-inr",
        "yono-arcade-vs-rummy-91",
      ].map((slug) => ({ source: `/blog/${slug}`, destination: "/alternatives", permanent: true })),
      ...[
        "101z-apk-download",
        "123-rummy-apk-download",
        "cash-rummy-apk-download",
        "club-inr-apk-download",
        "jaiho-play-apk-download",
        "jeet-spin-apk-download",
        "money-rummy-apk-download",
        "rush-gala-apk-download",
        "spin-dost-apk-download",
        "spin-rummy-apk-download",
        "vip-rummy-apk-download",
        "win-rummy-apk-download",
        "yono-777-apk-download",
      ].map((slug) => ({ source: `/blog/${slug}`, destination: "/blog/complete-list-of-all-yono-apps", permanent: true })),
      { source: "/blog/goodslots-apk-download", destination: "/blog/diwa-apps-list-which-is-which", permanent: true },
    ];
  },
};

export default nextConfig;
