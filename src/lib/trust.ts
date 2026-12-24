import type { ControlStatus } from "./status";

export type Control = { status: ControlStatus; product: string; detail: string };
export type Topic = { id: string; title: string; controls: Control[] };

/**
 * Trust Centre register. "Implemented" needs code and an automated test in a
 * product repository. Vaani entries were checked on 24 December 2026.
 * Never add a certification or approval that hasn't been independently issued.
 */
export const reviewed = "24 December 2026";

export const topics: Topic[] = [
  {
    id: "encryption",
    title: "Data encryption",
    controls: [
      { status: "implemented", product: "Vaani", detail: "Customer phone numbers are encrypted in the database and shown masked on screen." },
      { status: "deployment", product: "All products", detail: "Encryption in transit, disk encryption and key management are set up with the hosting environment." },
    ],
  },
  {
    id: "isolation",
    title: "Data isolation",
    controls: [
      { status: "implemented", product: "Vaani", detail: "Calls, customers and reports are separated by organisation on every request." },
      { status: "planned", product: "Saakshi, Nexus", detail: "The same separation is a design requirement before any customer data is loaded." },
      { status: "deployment", product: "All products", detail: "A dedicated environment can be agreed where logical separation isn’t enough." },
    ],
  },
  {
    id: "access",
    title: "Role-based access",
    controls: [
      { status: "implemented", product: "Vaani", detail: "Five roles, including a compliance officer and a read-only viewer, with permissions checked by the server." },
      { status: "planned", product: "All products", detail: "Single sign-on with your identity provider." },
    ],
  },
  {
    id: "audit",
    title: "Audit logs",
    controls: [
      { status: "implemented", product: "Vaani", detail: "Each event carries a hash of the one before it, and the database refuses edits and deletions. The chain can be verified and exported." },
      { status: "planned", product: "Saakshi, Nexus", detail: "Reviewer decisions and approvals recorded the same way." },
    ],
  },
  {
    id: "ai",
    title: "AI governance",
    controls: [
      { status: "implemented", product: "Vaani", detail: "Every AI sentence passes a policy check before it is spoken. Loan figures come from fixed calculators." },
      { status: "implemented", product: "Vaani", detail: "The AI identifies itself at the start of each call." },
      { status: "planned", product: "Saakshi", detail: "A named reviewer confirms or dismisses each flag. This is part of the proposed pilot scope." },
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    controls: [
      { status: "planned", product: "All products", detail: "Automatic retention schedules. Until they exist, retention is agreed in writing for each pilot and carried out by hand." },
    ],
  },
  {
    id: "deletion",
    title: "Data deletion",
    controls: [
      { status: "planned", product: "All products", detail: "Self-service deletion and deletion certificates. Vaani’s append-only audit record needs its own agreed treatment." },
    ],
  },
  {
    id: "models",
    title: "Model provider transparency",
    controls: [
      { status: "implemented", product: "Vaani", detail: "The console names the provider used for each step. Vaani has adapters for Sarvam, OpenAI, Google Gemini and AssemblyAI, and can run on rules alone." },
      { status: "implemented", product: "Vaani", detail: "Card numbers, OTPs, PINs, Aadhaar and PAN are redacted before text reaches a language model." },
      { status: "deployment", product: "All products", detail: "Providers, processing locations and their terms are listed for you before a pilot begins." },
    ],
  },
  {
    id: "private-cloud",
    title: "Private cloud deployment",
    controls: [{ status: "deployment", product: "Vaani", detail: "Packaged in containers, with a documented set-up for a cloud region in India. It has not yet been run for a customer." }],
  },
  {
    id: "on-premises",
    title: "On-premises deployment",
    controls: [{ status: "deployment", product: "Vaani", detail: "The containers can run on your servers, but the speech and language services are external today. Self-hosted models are planned." }],
  },
  {
    id: "incidents",
    title: "Incident management",
    controls: [
      { status: "planned", product: "Company", detail: "A formal incident response plan with notification times. Contacts and escalation are agreed before any pilot." },
    ],
  },
  {
    id: "recovery",
    title: "Disaster recovery",
    controls: [
      { status: "deployment", product: "Vaani", detail: "Daily backups with point-in-time recovery are the recommended set-up for a production database." },
      { status: "planned", product: "All products", detail: "Tested recovery objectives. We won’t quote recovery times until they have been measured." },
    ],
  },
];
