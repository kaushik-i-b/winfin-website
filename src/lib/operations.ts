import type { ProductId } from "./products";
import type { CapabilityStatus } from "./status";

/** The six operations shown in the homepage ecosystem section. */
export const operations: {
  title: string;
  products: ProductId[];
  how: string;
  person: string;
  status: CapabilityStatus;
}[] = [
  {
    title: "Recovery and conduct monitoring",
    products: ["saakshi"],
    how: "Recorded calls become searchable transcripts. Passages that may be a conduct problem are marked at their exact timestamp.",
    person: "A reviewer listens, then confirms or dismisses each flag.",
    status: "pilot",
  },
  {
    title: "Customer communication",
    products: ["vaani"],
    how: "An AI voice agent explains a loan in the customer’s language, collects the basics and gives an indicative EMI.",
    person: "Your loan team makes the callback and every credit decision.",
    status: "built",
  },
  {
    title: "Enterprise operations",
    products: ["nexus"],
    how: "Sales, lending, vendor and finance work would share one directory, one set of permissions and one history.",
    person: "Managers keep their existing authority and approval limits.",
    status: "planned",
  },
  {
    title: "Workflow automation",
    products: ["vaani", "nexus"],
    how: "Vaani already runs its call checks and follow-ups as a fixed sequence. Nexus would extend this to work across departments.",
    person: "Actions with consequences wait for approval.",
    status: "planned",
  },
  {
    title: "Human oversight",
    products: ["saakshi", "vaani", "nexus"],
    how: "Each product is designed so the AI proposes and a named person decides.",
    person: "Decisions carry the reviewer’s identity and reason.",
    status: "pilot",
  },
  {
    title: "Reporting and operational intelligence",
    products: ["saakshi", "vaani", "nexus"],
    how: "Vaani produces a report after every simulated call. Saakshi’s pilot includes findings reports. Cross-product reporting is planned.",
    person: "Leaders choose the measures and act on them.",
    status: "planned",
  },
];
