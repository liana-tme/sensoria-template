/*
 * The site's public address. Link previews, each page's canonical address, the sitemap and
 * robots.txt are built from it.
 * - On Vercel it is found automatically: the production address, which becomes your own domain
 *   once you connect it (Project → Settings → Domains).
 * - On any other host set the environment variable NEXT_PUBLIC_SITE_URL to your address
 *   (e.g. https://example.com).
 * NEXT_PUBLIC_ variables are visible to every visitor: never put a secret key in one.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");
