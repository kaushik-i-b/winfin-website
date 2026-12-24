import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { ProductShot } from "@/components/product-shot";
import { Ledger, PageHeader, Section, SectionHead, TextLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Documentation: Vaani Architecture | Winfin",
  description: "An overview of Vaani’s architecture, automated tests and known limits, for technology and risk teams assessing Winfin products.",
  path: "/resources/documentation/",
});

const parts = [
  { term: "Conversation engine", detail: "A 15-stage state machine that decides what the call needs next. Approved wording in five languages." },
  { term: "Financial calculators", detail: "EMI, total repayment, income-to-obligation checks, balance-transfer comparison, and Indian number formats." },
  { term: "Compliance checks", detail: "Calling eligibility before a call, redaction during it, and a policy check on every sentence." },
  { term: "Voice pipeline", detail: "Listening and speaking at the same time, with interruption handling. Tested with simulated speech services." },
  { term: "Audit record", detail: "Hash-chained events, append-only storage, verification and export." },
  { term: "Console", detail: "A web application for live calls, history, audit, campaigns, costs and settings." },
];
const limits = [
  { term: "No live calls yet", detail: "Phone and speech providers have not been tested against their real services." },
  { term: "One media server", detail: "Live call state sits in a single process, so very large volumes need further work." },
  { term: "No live transfer", detail: "A request for a person becomes a priority callback." },
  { term: "No registry lookup", detail: "Do-not-disturb lists must be imported. There is no automatic check against the national registry." },
  { term: "No automatic deletion", detail: "Retention and deletion are manual." },
];

export default function DocumentationPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Documentation", path: "/resources/documentation/" }]} />} title="How Vaani is built." lede={<p>A summary for technology and risk teams. Fuller documents, including set-up and compliance notes, are shared during an assessment.</p>} />
      <Section labelledBy="parts-heading">
        <SectionHead id="parts-heading" title="Main parts"><p>Vaani is one deployable service made of separate packages. The conversation and calculation code runs the same way in a simulation as it would on a real call.</p></SectionHead>
        <div className="mt-8"><Ledger rows={parts} /></div>
        <TextLink href="/technology/developers/" className="mt-3 text-accent">Event format and API areas</TextLink>
      </Section>
      <Section tone="surface" labelledBy="audit-heading">
        <SectionHead id="audit-heading" title="The audit record, on screen"><p>Every row is one step of a simulated call: speech, tool, policy check or handover.</p></SectionHead>
        <div className="mt-8"><ProductShot name="vaani-audit-explorer" alt="Vaani’s Audit Explorer, a table of numbered events from a simulated call. Each row has a time, event type, component and detail." caption="Audit Explorer in simulation mode, with synthetic data." /></div>
      </Section>
      <Section labelledBy="limits-heading">
        <SectionHead id="limits-heading" title="Known limits"><p>The gaps we would raise in a design review, as of 24 December 2026.</p></SectionHead>
        <div className="mt-8"><Ledger rows={limits} /></div>
      </Section>
      <EnquiryBand title="Request the full documents." body="Architecture, deployment, provider and compliance notes are available to institutions assessing Vaani." product="vaani" />
    </>
  );
}
