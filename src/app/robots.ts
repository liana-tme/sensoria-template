/*
 * /robots.txt — lets search engines crawl the whole site and points them to the sitemap.
 * Pages that should stay out of search results say so in their own metadata (robots: index false).
 */
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
