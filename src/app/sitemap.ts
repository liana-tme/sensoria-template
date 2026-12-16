/*
 * /sitemap.xml — every page search engines should know about. Articles, jobs and legal documents
 * are added from their Markdown files automatically.
 * Adding a page? Add its address to `pages` below (the launch check reports pages that are missing).
 */
import type { MetadataRoute } from "next";
import { getJobs } from "@/lib/careers";
import { getPosts } from "@/lib/journal";
import { getLegalDocs } from "@/lib/legal";
import { siteUrl } from "@/lib/site";

const pages = ["/", "/about", "/journal", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...getPosts().map((post) => `/journal/${post.slug}`),
    ...getJobs().map((job) => `/careers/${job.slug}`),
    ...getLegalDocs().map((doc) => `/legal/${doc.slug}`),
  ];
  return paths.map((p) => ({ url: p === "/" ? siteUrl : `${siteUrl}${p}` }));
}
