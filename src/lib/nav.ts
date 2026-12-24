import type { ProductId } from "./products";

export type NavLink = { href: string; label: string; note?: string; product?: ProductId };
export type NavGroup = { label: string; href?: string; links?: NavLink[] };

export const nav: NavGroup[] = [
  {
    label: "Products",
    links: [
      { href: "/saakshi/", label: "Saakshi", note: "Review recovery calls with evidence", product: "saakshi" },
      { href: "/vaani/", label: "Vaani", note: "AI voice agent for loan conversations", product: "vaani" },
      { href: "/nexus/", label: "Winfin Nexus", note: "Modular operations platform", product: "nexus" },
      { href: "/products/", label: "All products", note: "Compare what each one does, and its status" },
    ],
  },
  {
    label: "Industries",
    links: [
      { href: "/industries/banks/", label: "Banks" },
      { href: "/industries/nbfcs/", label: "NBFCs" },
      { href: "/industries/credit-cooperatives/", label: "Credit cooperatives" },
      { href: "/industries/collection-agencies/", label: "Collection agencies" },
      { href: "/industries/technology-partners/", label: "Financial technology partners" },
    ],
  },
  {
    label: "Technology",
    links: [
      { href: "/technology/ai/", label: "AI and machine learning", note: "Where models are used, and where they aren’t" },
      { href: "/technology/integration/", label: "Integration architecture", note: "How products connect to your systems" },
      { href: "/technology/deployment/", label: "Deployment models", note: "Where the software can run" },
      { href: "/technology/developers/", label: "Developer resources", note: "Interfaces and event records" },
    ],
  },
  { label: "Security & Trust", href: "/security/" },
  {
    label: "Resources",
    links: [
      { href: "/resources/demos/", label: "Product demonstrations" },
      { href: "/resources/brochures/", label: "Product brochures" },
      { href: "/resources/documentation/", label: "Technical documentation" },
      { href: "/resources/insights/", label: "Insights" },
      { href: "/resources/faqs/", label: "FAQs" },
    ],
  },
  { label: "Company", href: "/about/" },
];
