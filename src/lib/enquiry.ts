// Enquiry form options and validation. No borrower or customer data is asked for.
export const options = {
  industry: ["Bank", "NBFC", "Credit cooperative", "Collection agency", "Financial technology partner", "Other"],
  product: ["Saakshi", "Ojji", "Winfin Nexus", "More than one product", "Implementation services", "Not sure yet"],
  scale: ["Small: one team or location", "Medium: several teams or branches", "Large: many branches or partner agencies", "Prefer to discuss"],
  deployment: ["Shared cloud", "Private cloud", "On our own servers", "Not decided"],
} as const;

export type Field = "organisation" | "email" | "name" | keyof typeof options | "requirements";
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

export const limits = { organisation: 160, email: 200, name: 120, requirements: 3000 };

/** Accepts ?product=ojji and the older ?topic=ojji links. Ojji was called Vaani until December 2026. */
export function productFromParam(p: string | null): string {
  const map: Record<string, string> = {
    saakshi: "Saakshi",
    integration: "Saakshi",
    ojji: "Ojji",
    vaani: "Ojji",
    nexus: "Winfin Nexus",
    project: "Implementation services",
    licensing: "Implementation services",
  };
  return (p && map[p]) || "";
}

/** Accepts ?industry=partner, used by the "Partner with Winfin" links. */
export function industryFromParam(p: string | null): string {
  return p === "partner" ? "Financial technology partner" : "";
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.organisation.trim()) e.organisation = "Enter your organisation’s name.";
  if (!v.email.trim()) e.email = "Enter your business email address.";
  else if (!emailRe.test(v.email.trim())) e.email = "Enter a full email address, such as name@company.com.";
  for (const k of ["industry", "product", "scale", "deployment"] as const) {
    if (!(options[k] as readonly string[]).includes(v[k])) {
      e[k] = { industry: "Choose your industry.", product: "Choose a product.", scale: "Choose an approximate scale.", deployment: "Choose a deployment preference." }[k];
    }
  }
  return e;
}

export const labels: Record<Field, string> = {
  organisation: "Organisation name",
  email: "Business email",
  name: "Your name",
  industry: "Industry",
  product: "Product of interest",
  scale: "Approximate scale",
  deployment: "Deployment preference",
  requirements: "Requirements",
};

export function asText(v: Values) {
  return (Object.keys(labels) as Field[]).filter((k) => v[k].trim()).map((k) => `${labels[k]}: ${v[k].trim()}`).join("\n");
}
