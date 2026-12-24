/** Subpath the site is served from ("" on its own domain). Mirrors next.config basePath. */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export const site = {
  name: "Winfin Technologies",
  shortName: "Winfin",
  tagline: "Intelligent infrastructure for the future of finance.",
  description:
    "Winfin Technologies builds AI-powered financial operations, recovery intelligence and enterprise automation software for banks, NBFCs, credit cooperatives and collection agencies in India.",
  /** Production origin, without a trailing slash. NEXT_PUBLIC_SITE_URL overrides it. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://winfintechnologies.com").replace(/\/+$/, ""),
  email: "sales@winfintechnologies.com",
  phone: "+91 88676 33148",
  /** For tel: links and structured data (E.164). */
  phoneHref: "+918867633148",
  location: "India",
} as const;

/**
 * Search engines may index the site only when the build sets
 * ALLOW_INDEXING=true (the GitHub Pages workflow does). Local and test
 * builds get noindex on every page.
 */
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const demoHref = "/request-demo/";
export const partnerHref = `${demoHref}?product=ojji&industry=partner`;
export const demoFor = (product: string) => `${demoHref}?product=${product}`;

export const oppunaLinks = {
  website: "https://oppuna.com/oppuna/",
  play: "https://play.google.com/store/apps/details?id=com.oppuna.care",
  privacy: "https://oppuna.com/privacy/",
  terms: "https://oppuna.com/terms/",
} as const;

export function mailto({ subject, body }: { subject: string; body?: string }) {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${q.join("&")}`;
}
