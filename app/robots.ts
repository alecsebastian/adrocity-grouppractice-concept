import type { MetadataRoute } from "next";
import { practice } from "@/content/practice";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/poster/"] }], sitemap: `${practice.url}/sitemap.xml` };
}
