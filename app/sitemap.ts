import type { MetadataRoute } from "next";
import { CLUSTER_PAGES, livePillars } from "./lib/site-data";
import { PLATFORMS, isIndexablePlatform } from "./lib/platforms";
import { getPromoCodes } from "./lib/promo-codes";

const BASE = "https://allyonoarcade.com";

// Scheduled posts join the sitemap on their publish date, so build it per request.
export const dynamic = "force-dynamic";

/** Fresh lastModified for noindexed URLs kept in the sitemap temporarily (Dec 2026 spam update). */
const NOINDEX_RECRAWL_LASTMOD = new Date("2026-12-12");
const NOINDEX_DIWA_POST = /^\/blog\/diwa[a-z0-9]*-apk-download$/;
/** Published posts that are linked from other pages but not listed on the blog index. */
const UNLISTED_POSTS = ["/blog/what-is-gold-rummy", "/blog/money-rummy-and-yono-network-lookalikes"];

/**
 * No per-page CMS/content timestamps are tracked in this repo, so `lastModified`
 * is only emitted where a genuine source date exists (currently: promo-code.txt's
 * own file mtime for /promo-codes). Everywhere else it's omitted rather than
 * stamped with `new Date()` on every build, which would falsely claim every page
 * changed today.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { lastUpdated: promoCodesUpdated } = getPromoCodes();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/blog`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${BASE}/about`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/disclaimer`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/privacy-policy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE}/contact`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const clusterPages: MetadataRoute.Sitemap = CLUSTER_PAGES.map((page) => ({
    url: `${BASE}${page.slug}`,
    ...(page.slug === "/promo-codes" && promoCodesUpdated ? { lastModified: promoCodesUpdated } : {}),
    changeFrequency: page.slug === "/promo-codes" ? ("daily" as const) : ("weekly" as const),
    priority: 0.8,
  }));

  // Dec 2026 spam update: per-app pages not in INDEXABLE_PLATFORM_SLUGS now
  // emit noindex. They stay listed TEMPORARILY, with a fresh lastModified, so
  // Google recrawls them and sees the noindex sooner. Remove non-indexable
  // entries from the sitemap once GSC shows them as "Excluded by noindex"
  // (target: early January 2027).
  const platformPages: MetadataRoute.Sitemap = PLATFORMS.map((platform) => ({
    url: `${BASE}/all-games/${platform.slug}`,
    ...(isIndexablePlatform(platform.slug) ? {} : { lastModified: NOINDEX_RECRAWL_LASTMOD }),
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const blogPillars: MetadataRoute.Sitemap = [...new Set([...livePillars().map((p) => p.slug), ...UNLISTED_POSTS])].map((slug) => ({
    url: `${BASE}${slug}`,
    // Noindexed Diwa per-app posts: fresh lastModified to speed recrawl (temporary).
    ...(NOINDEX_DIWA_POST.test(slug) ? { lastModified: NOINDEX_RECRAWL_LASTMOD } : {}),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...clusterPages, ...platformPages, ...blogPillars];
}
