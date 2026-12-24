import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { Ledger, PageHeader, Section, SectionHead } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Developer Resources: Events and Interfaces | Winfin",
  description: "How Vaani’s audit events, hash chain, provider adapters and API areas are structured, for engineers assessing Winfin technology.",
  path: "/technology/developers/",
});

// Shape taken from AuditEvent in Vaani's contracts package. Values are examples.
const event = `{
  "call_id": "demo-call-01",
  "sequence": 186,
  "timestamp": "2026-12-16T18:15:00.622Z",
  "event_type": "POLICY_CHECK_PASSED",
  "category": "policy",
  "component": "policy-guard",
  "status": "ok",
  "policy_reference": "NO_GUARANTEE, NO_CREDENTIAL_REQUEST",
  "prev_hash": "sha256 of event 185",
  "hash": "sha256(prev_hash + this event)"
}`;

const areas = [
  { term: "Calls", detail: "Start a simulated call, follow it live, act on it as an operator, and fetch its report." },
  { term: "Consent and opt-outs", detail: "Read and revoke consent, and manage the suppression list." },
  { term: "Audit", detail: "Query events, verify one call’s chain, and export the record." },
  { term: "Campaigns", detail: "Create a campaign and import contacts with consent evidence." },
  { term: "Providers", detail: "List speech, language-model and phone providers, and test a connection." },
  { term: "Products", detail: "Loan products with versioned rates and limits." },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Technology", path: "/technology/" }, { name: "Developer resources", path: "/technology/developers/" }]} />} title="Interfaces an engineer can inspect." lede={<p>Vaani is our most complete codebase, so these notes describe it. There is no public API or sandbox yet. We share access details during a technical review.</p>} />
      <Section labelledBy="event-heading">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div>
            <h2 id="event-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Every step is an event.</h2>
            <p className="mt-4 max-w-[54ch] leading-relaxed text-muted">A call produces a numbered sequence of typed events. Each one includes the hash of the event before it, so an edited, removed or reordered event breaks the chain from that point on.</p>
            <p className="mt-4 max-w-[54ch] leading-relaxed text-muted">Text is redacted before it is stored. A model’s private reasoning is never recorded.</p>
          </div>
          <figure className="min-w-0">
            <pre tabIndex={0} aria-label="Example audit event" className="overflow-x-auto border border-navy-line bg-navy p-5 font-mono text-[0.82rem] leading-relaxed text-[#dce6f5]"><code>{event}</code></pre>
            <figcaption className="mt-3 text-sm text-muted">Shortened example with placeholder values. Not a published API contract.</figcaption>
          </figure>
        </div>
      </Section>
      <Section tone="surface" labelledBy="api-heading"><SectionHead id="api-heading" title="API areas in Vaani"><p>The console uses these same endpoints. Access is by role, and every request is limited to one organisation.</p></SectionHead><div className="mt-8"><Ledger rows={areas} /></div></Section>
      <Section labelledBy="adapter-heading"><SectionHead id="adapter-heading" title="Adding a provider"><p>Speech, language-model and telephony services each sit behind a small interface. An adapter states what it can do, such as streaming or a given language, and has contract tests that run without calling the real service.</p></SectionHead></Section>
      <EnquiryBand title="Arrange a technical review." body="For institutions and partners assessing an integration. We’ll cover interfaces, tests and known gaps." product="vaani" />
    </>
  );
}
