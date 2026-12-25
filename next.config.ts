import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com",
      "style-src 'self' 'unsafe-inline' https://translate.googleapis.com https://www.gstatic.com",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "media-src 'self'",
      "connect-src 'self' https://asia-south1-rv-it-consulting.cloudfunctions.net https://translate.googleapis.com https://translate-pa.googleapis.com",
      "frame-src 'self' https://translate.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/cookies", destination: "/cookie-policy", permanent: true },
      { source: "/case-studies", destination: "/portfolio", permanent: true },
      { source: "/it-consulting", destination: "/services", permanent: true },
      {
        source: "/cloud-solutions",
        destination: "/services/cloud-engineering",
        permanent: true,
      },
      {
        source: "/data-analytics",
        destination: "/services/data-engineering-and-analytics",
        permanent: true,
      },
      {
        source: "/cybersecurity",
        destination: "/services/security-and-resilience",
        permanent: true,
      },
      {
        source: "/software-development",
        destination: "/services/software-engineering",
        permanent: true,
      },
      {
        source: "/projectsupports",
        destination: "/project-support",
        permanent: true,
      },
      {
        source: "/trainings",
        destination: "/corporate-trainings",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
