import type { Metadata } from "next";
import { MovedPage } from "@/components/moved-page";
import { absoluteUrl } from "@/lib/seo";

// Ojji was called Vaani until December 2026. Keeps old links working.
export const metadata: Metadata = {
  title: { absolute: "Moved | Winfin Technologies" },
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl("/ojji/") },
};

export default function VaaniMoved() {
  return <MovedPage to="/ojji/" label="Ojji by Winfin" />;
}
