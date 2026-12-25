import type { Metadata } from "next";
import { site } from "./site";

/**
 * Absolute URL on the configured site URL (which may include a subpath, e.g.
 * https://example.github.io/winfin-website). Paths keep their trailing slash.
 */
export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMeta = {
  /** Full <title>, used as-is (no template). */
  title: string;
  description: string;
  /** Path with a trailing slash, e.g. "/saakshi/". */
  path: string;
  /** Social preview image route. Defaults to the site-wide Winfin image. */
  image?: { path: string; alt: string };
};

const defaultImage = {
  path: "/og/winfin.png",
  alt: "Winfin Technologies: intelligent infrastructure for the future of finance.",
};

/** Unique title, description, self-referencing canonical and social tags for a page. */
export function pageMetadata({ title, description, path, image = defaultImage }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(image.path), width: 1200, height: 630, alt: image.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** SoftwareApplication data. No price, rating or availability is stated, because there is none to state. */
export function softwareData({ name, path, image, description, category, features, audience }: { name: string; path: string; image: string; description: string; category: string; features?: string[]; audience: string }) {
  return {
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: category,
    operatingSystem: "Web",
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    description,
    creativeWorkStatus: "In development",
    ...(features?.length && { featureList: features }),
    audience: { "@type": "BusinessAudience", audienceType: audience },
    publisher: { "@id": orgId },
  };
}

export const orgId = `${absoluteUrl("/")}#organization`;
export const websiteId = `${absoluteUrl("/")}#website`;
