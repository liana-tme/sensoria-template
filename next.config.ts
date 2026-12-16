import type { NextConfig } from "next";

/*
 * Security headers sent with every page. They are safe defaults for a static site: no other
 * site may show these pages inside a frame, browsers don't guess file types, other sites only
 * see your domain (not the full address) when a visitor follows a link, and the camera,
 * microphone and location stay off. Embedding a video or map from another site still works.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Photo quality steps the site may ask for (90: the hero photo, which is cropped on phones).
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      // Tailwind runs on the global stylesheet only (it @imports tokens.css).
      // Component *.module.css files stay CSS modules and read tokens via var().
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
