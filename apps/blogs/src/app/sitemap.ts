import { getInsights } from "@fairhelm/fairhelm-content/insights";
import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: canonicalUrl("/fairhelm/") },
    ...getInsights().map((post) => ({ url: canonicalUrl(post.path), lastModified: post.dateModified ?? post.date })),
  ];
}
