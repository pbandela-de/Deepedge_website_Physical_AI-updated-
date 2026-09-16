import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { listPostSlugs } from "@/lib/blog";

const PAGE_SLUGS = [
  "privacy-policy", "blog", "about-us", "careers",
  "pricing", "construction-2", "application-form",
  "manufacturing", "smart-cities", "security-surveillance",
  "media-entertainment", "voice-intelligence",
  "industrial-acoustic-monitoring", "predictive-analytics",
  "enterprise-ai-agents", "train", "terms-conditions", "deploy", "label",
  "evaluate", "data", "cookie-policy",
  "device-farm", "market", "case-study-2", "case-study-3",
  "services", "services/data-annotation", "hardware",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];
  for (const slug of new Set(PAGE_SLUGS)) {
    urls.push({
      url: `${base}/${slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const slug of listPostSlugs()) {
    urls.push({
      url: `${base}/blog/${slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }
  return urls;
}
