import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { insights } from "@/lib/insights";
import { financeProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

/** Update when page content changes meaningfully. */
const lastModified = "2026-12-24";
/** Pages that changed after the rest. */
const changed: Record<string, string> = {
  ...Object.fromEntries(["/", "/products/", "/saakshi/", "/ojji/", "/nexus/", "/resources/demos/", "/resources/insights/", "/resources/faqs/"].map((p) => [p, "2026-12-25"])),
  ...Object.fromEntries(insights.map((a) => [`/resources/insights/${a.slug}/`, a.published])),
};

const pages: [path: string, priority: number][] = [
  ["/", 1],
  ["/products/", 0.9],
  ["/saakshi/", 0.9],
  ["/saakshi/pilot/", 0.8],
  ["/ojji/", 0.9],
  ["/nexus/", 0.8],
  ["/industries/", 0.8],
  ...industries.map((x): [string, number] => [`/industries/${x.slug}/`, 0.8]),
  ["/technology/", 0.7],
  ["/technology/ai/", 0.6],
  ["/technology/integration/", 0.6],
  ["/technology/deployment/", 0.6],
  ["/technology/developers/", 0.5],
  ["/security/", 0.8],
  ["/resources/", 0.6],
  ["/resources/demos/", 0.7],
  ["/resources/brochures/", 0.5],
  ...financeProducts.map((p): [string, number] => [`/resources/brochures/${p.id}/`, 0.4]),
  ["/resources/documentation/", 0.5],
  ["/resources/insights/", 0.6],
  ...insights.map((a): [string, number] => [`/resources/insights/${a.slug}/`, 0.6]),
  ["/resources/faqs/", 0.6],
  ["/request-demo/", 0.8],
  ["/contact/", 0.6],
  ["/about/", 0.6],
  ["/services/", 0.5],
  ["/oppuna/", 0.5],
  ["/privacy/", 0.2],
  ["/terms/", 0.2],
];

// Generated once at build time (static export for GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: changed[path] ?? lastModified, changeFrequency: "monthly", priority }));
}
