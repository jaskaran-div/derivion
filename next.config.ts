import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static CSP (no nonces, so pages stay statically rendered). 'unsafe-inline'
// is needed for Next.js's inline bootstrap scripts and the GA snippet. If you
// add a third-party script, embed or form target, allow its host here.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://derivion.in https://isftglobal.com https://res.cloudinary.com https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  // Cloudinary hosts the /gallery photos and videos.
  "media-src 'self' https://res.cloudinary.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  // YouTube embed on /partners (Partner with ISFT video).
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "derivion.in",
      },
      {
        protocol: "https",
        hostname: "isftglobal.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // Old URLs that Google still requests. The five retired ISFT awards now live
  // on inside the ISFT Series certificates, so each points to the Series that
  // covers the same modules.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/isft-testimonials", destination: "/", permanent: true },
      { source: "/programme", destination: "/programs", permanent: true },
      {
        source: "/grid-blog",
        destination: "https://blog.derivionacademy.in/",
        permanent: true,
      },
      { source: "/programs/isft-", destination: "/programs", permanent: true },
      {
        source: "/programs/isft-award-in-introduction-to-behavioural-psychology-in-trading",
        destination: "/programs/isft-series-4-trader-risk-and-mindset-certificate",
        permanent: true,
      },
      {
        source: "/programs/isft-award-in-introduction-to-risk-management",
        destination: "/programs/isft-series-4-trader-risk-and-mindset-certificate",
        permanent: true,
      },
      {
        source: "/programs/isft-award-in-introduction-to-trading-government-bonds",
        destination: "/programs/isft-series-3-derivatives-and-fixed-income-markets-certificate",
        permanent: true,
      },
      {
        source: "/programs/isft-award-in-introduction-to-futures-trading",
        destination: "/programs/isft-series-3-derivatives-and-fixed-income-markets-certificate",
        permanent: true,
      },
      {
        source: "/programs/isft-certificate-in-introduction-to-technical-analysis-in-trading",
        destination: "/programs/isft-series-2-technical-analysis-and-trading-certificate",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
        ],
      },
    ];
  },
};

export default nextConfig;
