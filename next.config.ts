import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The public site and /admin use separate root layouts so the site's
    // hand-written CSS and the admin's Tailwind never load together; a
    // global 404 is needed because there's no single root layout.
    globalNotFound: true,
    // Keep Next.js on security patches via `next upgrade --agent=security`.
    agentUpgrade: "security",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
