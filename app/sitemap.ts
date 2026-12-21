import type { MetadataRoute } from "next";
import { clinicians } from "@/content/clinicians";
import { practice } from "@/content/practice";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/team/", "/get-started/", "/services/trauma-and-emdr/", ...clinicians.map((c) => `/team/${c.slug}/`)];
  return paths.map((p) => ({ url: `${practice.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
