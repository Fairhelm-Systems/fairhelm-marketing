import { blogPosts } from "@/content/blog/posts";
import { publishedSearchPages } from "@/content/published-search-pages";
export const dynamic = "force-static";

import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { comparisons } from "@/content/comparisons";
import { intentPages } from "@/content/intent-pages";
import { canonicalUrl, createLanguageAlternates, SEO_CONFIG } from "@/lib/seo";

/**
 * SquareCampus Sitemap
 * -------------------
 * Only indexable pages are listed. Careers, press, the competitor notice,
 * redirect stubs, and /hello are intentionally absent (noindex or utility).
 *
 * Two deliberate non-HTML entries: /llms.txt and /llms-full.txt. These are
 * crawlable, indexable text documents, and a sitemap entry is the
 * strongest crawl signal available — stronger than the footer link alone. An
 * SEO linter may flag a non-HTML URL here; that is cosmetic, and the crawl is
 * the point.
 *
 * lastmod is derived from the git commit time of each route's content
 * sources, so it reflects content change rather than "we deployed again".
 * Builds without source history omit the date.
 *
 * Every URL is emitted through `canonicalUrl()`, i.e. in the trailing-slash
 * form the site actually serves. The previous form (`${SITE_URL}${path}`)
 * listed `/platform`, which the edge 301s to `/platform/` — a sitemap of
 * redirects, and a mismatch with the canonical tag on the page itself.
 */
function gitLastmod(sources: string[]): Date | undefined {
  try {
    const options = {
      encoding: "utf8" as const,
      stdio: ["ignore", "pipe", "ignore"] as ["ignore", "pipe", "ignore"],
    };
    const iso = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", ...sources],
      options
    ).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

const APP = "src/app";
const CONTENT = "src/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const SITE_URL = SEO_CONFIG.baseUrl;

  /**
   * Crawl strategy:
   * - The money pages are the crown jewels.
   * - The supporting pages stay visible, but not louder than the core.
   * - Legal pages exist for trust, not traffic.
   */
  // Absolute URLs for the product screenshots we want Google Images to index
  // and associate with each page. Only images that actually render on the
  // listed URL belong here — Google drops image-sitemap entries whose image
  // is not present on the page. The device frames around product screens are
  // drawn in CSS (src/components/site/device-frames.tsx), so there is no
  // decorative bezel image to exclude any more.
  const img = (path: string) => `${SITE_URL}${path}`;

  const routes: Array<{
    path: `/${string}` | "/";
    sources: string[];
    images?: string[];
    editorialDate?: string;
  }> = [
    // Primary intent / "rank me for this" page
    {
      path: "/school-management-system",
      sources: [`${APP}/(company)/school-management-system`],
      images: [img("/images/marketing/dashboard.webp")],
    },

    // Search-intent pages: one per query cluster, flat keyword slugs, all
    // reachable from the category page above and from the footer.
    ...intentPages.map((page) => ({
      path: `/${page.slug}` as const,
      sources: [`${APP}/(company)/[intent]`, `${CONTENT}/intent-pages.ts`],
    })),

    // Home: high authority, frequent link target
    {
      path: "/",
      sources: [`${APP}/page.tsx`, `${APP}/layout.tsx`],
      images: [img("/images/editorial/campus-courtyard.webp")],
    },

    // Canonical entity answer: "what is SquareCampus". High authority for
    // category resolution by search engines and language models.
    {
      path: "/what-is-squarecampus",
      sources: [`${APP}/(company)/what-is-squarecampus`, `${CONTENT}/what-is-squarecampus.ts`],
    },

    {
      path: "/enterprise",
      sources: [`${APP}/(company)/enterprise`, `${CONTENT}/commercial.ts`, `${CONTENT}/pricing.ts`],
    },

    ...publishedSearchPages.map((page) => ({
      path: page.path as `/${string}`,
      sources: [`${CONTENT}/${page.lang ? "localized-search-pages" : page.path.startsWith("/in/") ? "regional-pages" : "search-pages"}.ts`],
    })),
    {
      path: "/compare/best-school-management-software-india",
      sources: [`${APP}/(company)/compare/best-school-management-software-india`, `${CONTENT}/comparisons.ts`],
    },
    {
      path: "/blog",
      sources: [`${APP}/(company)/blog`, "../../packages/squarecampus-content/src/blog/posts.ts"],
    },
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}/` as const,
      sources: [],
      editorialDate: post.dateModified ?? post.date,
    })),
    // Conversion + differentiation pages
    {
      path: "/why-squarecampus",
      sources: [`${APP}/(company)/why-squarecampus`],
    },
    {
      path: "/compare",
      sources: [`${APP}/(company)/compare/page.tsx`, `${CONTENT}/comparisons.ts`],
    },
    ...comparisons.map((c) => ({
      path: `/compare/${c.slug}` as const,
      sources: [`${APP}/(company)/compare/[slug]`, `${CONTENT}/comparisons.ts`],
    })),
    {
      path: "/platform",
      sources: [`${APP}/(company)/platform`],
    },
    {
      path: "/aegis",
      sources: [`${APP}/(company)/aegis`],
    },
    {
      path: "/services",
      sources: [`${APP}/(company)/services`],
    },
    {
      path: "/rollout",
      sources: [`${APP}/(company)/rollout`],
    },
    {
      path: "/ecosystem",
      sources: [`${APP}/(company)/ecosystem`],
    },

    // Commercial model. High buyer intent; the model is published, figures
    // follow a written proposal.
    {
      path: "/pricing",
      sources: [`${APP}/(company)/pricing`, `${CONTENT}/pricing.ts`, "../../packages/squarecampus-content/src/pricing-policy.json", "src/components/pricing"],
    },

    // Founding Institutional Partner programme: a qualified-conversion page,
    // not another school-ERP keyword landing page. Sits next to /pricing
    // because it is the commercial path, not a product page.
    {
      path: "/launch-partners",
      sources: [`${APP}/(company)/launch-partners`, `${CONTENT}/founding-partners.ts`],
    },

    // The higher-education lane of the same programme. Lower priority than
    // its parent on purpose: the site is school-led, and this route is a
    // qualified path for universities and multi-school groups rather than a
    // second front door.
    {
      path: "/launch-partners/higher-education",
      sources: [
        `${APP}/(company)/launch-partners/higher-education`,
        `${CONTENT}/founding-partners.ts`,
      ],
    },

    // Trust pages
    {
      path: "/security",
      sources: [`${APP}/(company)/security`],
      // No image entry: /security/ now renders the audit screen as video, whose
      // poster is a `poster` attribute rather than an <img>. Listing it would
      // claim a page image Google cannot associate, which is the exact failure
      // the note above warns about.
    },
    {
      path: "/infrastructure",
      sources: [`${APP}/(company)/infrastructure`],
    },
    {
      path: "/pgp",
      sources: [`${APP}/(company)/pgp`],
    },
    {
      path: "/about",
      sources: [`${APP}/(company)/about`],
    },

    // Support & contact
    {
      path: "/faq",
      sources: [`${APP}/(company)/faq`, `${CONTENT}/faq.ts`],
    },
    {
      path: "/demo",
      sources: [
        `${APP}/(company)/demo`,
        `${CONTENT}/demo-intents.ts`,
        "src/components/site/contact-form.tsx",
        "src/lib/demo-enquiry.ts",
      ],
    },
    {
      path: "/contact",
      sources: [`${APP}/(company)/contact`, `${CONTENT}/company.ts`],
    },

    // Machine-readable site summary. Low priority on purpose: it exists to be
    // crawled and read by assistants, not to compete with the pages it points at.
    {
      path: "/llms.txt",
      sources: [`${APP}/llms.txt/route.ts`, `${CONTENT}/llms.ts`, `${CONTENT}/commercial.ts`],
    },
    {
      path: "/llms-full.txt",
      sources: ["src/app", "src/content", "scripts/llms-full.ts", "scripts/markdown-alternates.ts"],
    },
  ];

  return routes.map((r) => ({
    url: canonicalUrl(r.path),
    alternates: { languages: createLanguageAlternates(r.path) },
    lastModified: r.editorialDate ?? gitLastmod([
      ...r.sources,
      ...([
        "/",
        "/pricing",
        "/faq",
        "/security",
        "/school-management-system",
        "/launch-partners",
        "/launch-partners/higher-education",
        "/what-is-squarecampus",
        "/demo",
        "/multi-campus-school-management-software",
      ].includes(r.path)
        ? [`${CONTENT}/commercial.ts`]
        : []),
    ]),
    ...(r.images ? { images: r.images } : {}),
  }));
}
