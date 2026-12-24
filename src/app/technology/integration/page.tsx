import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { CapabilityTag, Ledger, PageHeader, Section, SectionHead, StatusKey } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import type { CapabilityStatus } from "@/lib/status";

export const metadata = pageMetadata({
  title: "Integration Architecture for Lending Systems | Winfin",
  description: "How Winfin products connect to telephony, CRM, loan and accounting systems: which integrations are built, which are untested live and which are planned.",
  path: "/technology/integration/",
});

const list: [string, string, CapabilityStatus][] = [
  ["Contact import", "Vaani reads a CSV file with consent evidence, removes duplicates and applies the opt-out list.", "built"],
  ["Report and audit export", "Vaani exports call reports as JSON, CSV and PDF, and audit events as JSON and CSV.", "built"],
  ["Speech services", "Adapters for Sarvam and AssemblyAI.", "unverified"],
  ["Language models", "Adapters for OpenAI and Google Gemini. Both are optional.", "unverified"],
  ["Telephony", "An adapter for Exotel’s two-way audio streaming, limited to approved test numbers.", "unverified"],
  ["Recording upload", "Bulk upload into Saakshi from a dialler export.", "pilot"],
  ["CRM", "Leads in, outcomes out.", "planned"],
  ["Loan origination and management", "Loan references, instalments and status.", "planned"],
  ["Accounting", "Vendor invoices and reconciliation exceptions.", "planned"],
  ["Between Winfin products", "Shared customer, loan and case references across Saakshi, Vaani and Nexus.", "planned"],
];

export default function IntegrationPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Technology", path: "/technology/" }, { name: "Integration", path: "/technology/integration/" }]} />} title="Start with a file. Connect when it’s worth it." lede={<p>A first pilot shouldn’t wait for an integration project. Files are enough to test the idea. Connections follow once the value is clear.</p>} />
      <Section labelledBy="list-heading">
        <SectionHead id="list-heading" title="Every integration, and its real status"><p>Naming a provider here means we have written an adapter for its service. It does not mean a partnership or endorsement.</p></SectionHead>
        <div className="mt-8"><Ledger rows={list.map(([term, detail, s]) => ({ term, detail, aside: <CapabilityTag status={s} /> }))} /></div>
        <div className="mt-8 max-w-4xl"><StatusKey show={["built", "unverified", "pilot", "planned"]} /></div>
      </Section>
      <Section tone="surface" labelledBy="rules-heading">
        <SectionHead id="rules-heading" title="Rules we design to" />
        <div className="mt-8"><Ledger rows={[
          { term: "Use the reference you already have", detail: "Loan and customer numbers stay the common key, so nothing needs renumbering." },
          { term: "Take the least data that works", detail: "Each connection lists the fields it reads and why it needs them." },
          { term: "Fail in the open", detail: "In Vaani, if a real provider is missing the call is refused and the reason shown. It never switches quietly to a simulation." },
          { term: "Write back carefully", detail: "Changes to your records would wait for approval, and carry the approver’s name." },
        ]} /></div>
      </Section>
      <EnquiryBand title="Tell us what you run today." body="A list of your systems is enough for a first view of what could connect, and in what order." />
    </>
  );
}
