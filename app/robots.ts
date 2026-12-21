import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Crawling stays allowed on purpose: a crawler has to read a page to see its noindex. No sitemap is
  // advertised, because this concept is not meant to be found through search.
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/poster/"] }] };
}
