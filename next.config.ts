import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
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
      {
        source: "/blog/third-post",
        destination: "/blog/ai-automation-kya-hai",
        permanent: true,
      },
      {
        source: "/blog/fifth-post",
        destination: "/blog/llm-kya-hota-hai",
        permanent: true,
      },
      {
        source: "/blog/seventh-post",
        destination: "/blog/openai-ipo-kya-hai",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/feed",
        destination: "/feed.xml",
      },
    ];
  },
};

export default nextConfig;


