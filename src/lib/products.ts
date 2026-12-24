import type { CapabilityStatus, ProductStatus } from "./status";

export type ProductId = "saakshi" | "ojji" | "nexus" | "oppuna";

export type Capability = { title: string; body: string; status: CapabilityStatus };

export type Product = {
  id: ProductId;
  name: string;
  /** One short phrase, used in menus and tables. */
  role: string;
  headline: string;
  summary: string;
  status: ProductStatus;
  statusNote: string;
  href: string;
  capabilities: Capability[];
};

export const products: Record<ProductId, Product> = {
  saakshi: {
    id: "saakshi",
    name: "Saakshi",
    role: "Recovery intelligence",
    headline: "See what was said on every recovery call.",
    summary:
      "Saakshi is being developed to turn recorded recovery calls into transcripts, mark passages that may be a conduct problem, and keep your reviewer’s decision with the evidence.",
    status: "development",
    statusNote: "Taking pilot enquiries from lenders and collection agencies.",
    href: "/saakshi/",
    capabilities: [
      { title: "Bulk recording upload", body: "Bring in a batch of recordings from the calling system you already use.", status: "pilot" },
      { title: "Hindi and English transcripts", body: "Timestamped, searchable by loan reference, agent, date or phrase.", status: "pilot" },
      { title: "One regional language", body: "Chosen with you, based on where your calls are made.", status: "pilot" },
      { title: "Conduct flags", body: "Possible threats, abuse, third-party disclosure and calls outside your configured hours.", status: "pilot" },
      { title: "Evidence-linked review", body: "A person confirms or dismisses each flag beside the words and the audio.", status: "pilot" },
      { title: "Report export", body: "Reviewed findings, ready for internal reporting or a complaint file.", status: "pilot" },
      { title: "Dialler integrations", body: "Recordings arriving automatically from telephony and collections systems.", status: "planned" },
      { title: "Agency scorecards", body: "Findings followed over time, agency by agency.", status: "planned" },
      { title: "Collection operations", body: "Case queues, allocation, promise-to-pay tracking and settlement approvals.", status: "planned" },
    ],
  },
  ojji: {
    id: "ojji",
    name: "Ojji",
    role: "Conversational speech AI",
    headline: "Built to understand India. Designed to speak like India.",
    summary:
      "Ojji is being engineered to understand the way Indians naturally communicate: across languages, accents, colloquial expressions, emotional cues and cultural contexts.",
    status: "development",
    statusNote: "Loan conversations run end to end in simulation. Live phone calls have not been tested yet.",
    href: "/ojji/",
    capabilities: [
      { title: "Five languages", body: "Hindi, Kannada, Gujarati, Marathi and Indian English, including mixed speech and mid-call switching.", status: "built" },
      { title: "AI disclosure first", body: "Every call opens by saying it is an AI. The line is fixed wording and cannot be interrupted.", status: "built" },
      { title: "Calculated figures", body: "EMI and preliminary eligibility come from fixed calculators and your product rules, never from a language model.", status: "built" },
      { title: "Policy check on every sentence", body: "Guarantees, invented discounts and requests for an OTP, PIN or CVV are blocked before they are spoken.", status: "built" },
      { title: "Consent and calling limits", body: "Consent, opt-outs, calling hours and contact frequency are checked before a call starts.", status: "built" },
      { title: "Callback and human request", body: "Books a callback, or queues a priority call from a person when the customer asks for one.", status: "built" },
      { title: "Speech and phone providers", body: "Adapters for speech, language-model and telephony services.", status: "unverified" },
      { title: "Our own speech models", body: "Self-hosted recognition, tone analysis and speech synthesis, trained for Indian languages.", status: "planned" },
      { title: "Live transfer to a person", body: "Passing the call across while the customer is still on the line.", status: "planned" },
      { title: "CRM and loan-system links", body: "Leads and call outcomes written back to your systems.", status: "planned" },
    ],
  },
  nexus: {
    id: "nexus",
    name: "Winfin Nexus",
    role: "Enterprise operations",
    headline: "One operating layer over the systems you already run.",
    summary:
      "Nexus is a planned modular platform for sales, lending operations, vendors, finance and risk. You would switch on one workflow at a time.",
    status: "planned",
    statusNote: "Product design stage. We are looking for institutions to shape the first modules.",
    href: "/nexus/",
    capabilities: [
      { title: "Seven operating modules", body: "Sales, lending, vendors, finance, risk, workflow and reporting, each usable on its own.", status: "planned" },
      { title: "Approval workflows", body: "Maker-checker steps, delegation limits and an action history.", status: "planned" },
      { title: "Scoped AI agents", body: "Agents that investigate an exception and draft an action for a manager to approve.", status: "planned" },
      { title: "Integration hub", body: "APIs, connectors and secure imports for your CRM, loan and accounting systems.", status: "planned" },
    ],
  },
  oppuna: {
    id: "oppuna",
    name: "Oppuna",
    role: "On-device wellness",
    headline: "Private, on-device AI for everyday wellness.",
    summary: "A wellness journal for Android whose AI runs on the phone, so personal entries stay there.",
    status: "available",
    statusNote: "Available on Google Play.",
    href: "/oppuna/",
    capabilities: [],
  },
};

export const financeProducts = [products.saakshi, products.ojji, products.nexus];
