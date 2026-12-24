import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { SentencePath } from "@/components/sentence-path";
import { Ledger, Marker, PageHeader, Section, SectionHead, SmartLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology for Financial Enterprise Automation | Winfin",
  description: "How Winfin engineers AI for finance: deterministic calculations, policy checks, audit events, modular deployment and human review, with status shown.",
  path: "/technology/",
});

const rows: { term: string; today: string; target: string }[] = [
  { term: "API-first", today: "Vaani’s console uses the same documented API that an integration would.", target: "Public, versioned APIs for all three products." },
  { term: "Modular deployment", today: "Vaani’s calculation, compliance, audit and voice code are separate packages in one deployable service.", target: "Modules switched on individually across Nexus." },
  { term: "Event-driven workflows", today: "Vaani emits a typed event for every step of a call.", target: "Workflows that start from events in any product." },
  { term: "AI orchestration", today: "A fixed state machine controls the call. The model only proposes wording.", target: "Agents with approved tools, records and spending limits." },
  { term: "People in the loop", today: "Vaani hands over to a person by callback. Operators can stop a live session.", target: "Maker-checker approval for any action with consequences." },
  { term: "Observability", today: "Metrics, tracing hooks, structured logs and a cost view in Vaani.", target: "One operations view across products." },
  { term: "Existing systems", today: "Contact import from file. Exports in JSON, CSV and PDF.", target: "Connectors for CRM, loan and accounting systems." },
];

const more = [
  ["/technology/ai/", "AI and machine learning", "Where models are used, and where they aren’t."],
  ["/technology/integration/", "Integration architecture", "What connects today, and what is planned."],
  ["/technology/deployment/", "Deployment models", "Shared cloud, private cloud and your own servers."],
  ["/technology/developers/", "Developer resources", "Event records, interfaces and how to verify them."],
];

export default function TechnologyPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Technology", path: "/technology/" }]} />} title="Engineered so you can check our work." lede={<p>Financial software has to explain itself. We separate what a model may say from what the system is allowed to do, and record both.</p>} />
      <Section labelledBy="path-heading">
        <SectionHead id="path-heading" title="One sentence, step by step."><p>This is what happens in Vaani between a customer’s question and the reply they hear.</p></SectionHead>
        <div className="mt-10"><SentencePath /></div>
      </Section>
      <Section tone="surface" labelledBy="arch-heading">
        <SectionHead id="arch-heading" title="What is verified, and what is the target."><p>The left column describes Vaani’s code as it is. The right column is the architecture we are building towards.</p></SectionHead>
        <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Verified and target architecture">
          <table className="w-full min-w-[42rem] text-left">
            <thead className="border-b-2 border-ink"><tr><td className="w-48" /><th scope="col" className="py-3 pr-8 font-display font-semibold"><span className="inline-flex items-center gap-2"><Marker level="full" />Verified in Vaani</span></th><th scope="col" className="py-3 font-display font-semibold"><span className="inline-flex items-center gap-2"><Marker level="none" />Target for all products</span></th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.term} className="border-b border-line align-top"><th scope="row" className="py-4 pr-6 font-medium">{r.term}</th><td className="py-4 pr-8 text-muted">{r.today}</td><td className="py-4 text-muted">{r.target}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section labelledBy="more-heading">
        <SectionHead id="more-heading" title="Go deeper" />
        <div className="mt-8"><Ledger rows={more.map(([href, t, d]) => ({ term: <SmartLink href={href} className="underline decoration-line-strong underline-offset-[6px] hover:text-accent hover:decoration-accent">{t}</SmartLink>, detail: d }))} /></div>
      </Section>
      <EnquiryBand title="Bring your architects." body="We’re happy to go through the code structure, the test approach and the open gaps with your technology team." />
    </>
  );
}
