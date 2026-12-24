import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { ButtonLink, Ledger, PageHeader, Section, SectionHead } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Implementation and Integration Services | Winfin",
  description: "Implementation services for financial institutions adopting Winfin products: integration, workflow design, document processing, assistants and licensing.",
  path: "/services/",
});

// Section ids are kept from the earlier services page so old links still work.
const services = [
  ["backend", "Systems integration", "APIs and data pipelines that link our products to your CRM, loan, accounting, telephony and identity systems, with monitoring and sensible failure handling."],
  ["ai-agents", "Workflow design", "Agents and automations with clear boundaries, approval steps where they matter, and a log of every action."],
  ["document-intelligence", "Document processing", "Reading statements, invoices and application forms, checking the fields against your rules, and sending doubtful cases to a person."],
  ["rag", "Knowledge assistants", "Search across your policies and procedures that cites the passage it used and respects who may see what."],
  ["apps", "Customer and staff applications", "Portals, mobile apps and internal tools built around a Winfin product."],
  ["licensing", "Product licensing", "Use a Winfin product or component inside your own environment or platform."],
] as const;

const process = [["Understand", "Who does the work today, what good looks like, and where errors cost most."], ["Prove", "A focused trial, judged against cases you choose."], ["Build", "Integration, security, monitoring and human review."], ["Operate", "Handover with documentation, or continued support."]];

export default function ServicesPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Implementation services", path: "/services/" }]} />} title="Implementation, by the people who build it." lede={<p>Our products come first. Where your systems or workflows need something more, our engineers do that work with you.</p>}>
        <ButtonLink href="/request-demo/?product=project">Discuss an implementation</ButtonLink>
      </PageHeader>
      <Section labelledBy="areas-heading">
        <SectionHead id="areas-heading" title="Where we help" />
        <div className="mt-8"><Ledger rows={services.map(([id, t, d]) => ({ term: <span id={id} className="scroll-mt-24">{t}</span>, detail: d }))} /></div>
      </Section>
      <Section id="engagements" tone="surface" labelledBy="process-heading">
        <SectionHead id="process-heading" title="Small proofs before big builds."><p>Work is scoped to a defined outcome, or runs as an ongoing partnership alongside your team. Each proposal states the scope, timeline and price.</p></SectionHead>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{process.map(([t, d], i) => <li key={t} className="border-t-2 border-accent pt-4"><h3 className="font-display text-lg font-semibold">{i + 1}. {t}</h3><p className="mt-1.5 leading-relaxed text-muted">{d}</p></li>)}</ol>
      </Section>
      <EnquiryBand title="Have a system that needs to join up?" body="Tell us what you run and where the handover breaks." product="project" />
    </>
  );
}
