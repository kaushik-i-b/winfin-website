import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { CapabilityTag, Ledger, PageHeader, Section, SectionHead } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI and Machine Learning for Financial Institutions | Winfin",
  description: "Where Winfin uses AI in lending and recovery software, where it uses fixed rules instead, and how people stay responsible for each decision.",
  path: "/technology/ai/",
});

const uses = [
  { term: "Speech to text", detail: "Turning calls into timestamped text. Accuracy varies with language, accent and line quality, so it is measured on your own recordings.", aside: <CapabilityTag status="unverified" /> },
  { term: "Understanding a reply", detail: "Vaani reads amounts, dates and intent from mixed-language speech using rules written for Indian lending.", aside: <CapabilityTag status="built" /> },
  { term: "Phrasing a sentence", detail: "A language model can word flexible replies. If it fails or is slow, approved wording is used instead.", aside: <CapabilityTag status="unverified" /> },
  { term: "Marking a passage", detail: "Saakshi’s conduct flags, guided by your own policy.", aside: <CapabilityTag status="pilot" /> },
  { term: "Investigating an exception", detail: "Nexus agents that gather records and draft an action for approval.", aside: <CapabilityTag status="planned" /> },
];
const never = [
  { term: "Approving or pricing a loan", detail: "Credit decisions stay with the lender. Any figure Vaani gives is calculated and described as indicative." },
  { term: "Judging misconduct", detail: "A flag is a reason to listen. The reviewer decides." },
  { term: "Moving money or restricting an account", detail: "No product here takes either action by itself." },
];

export default function AiPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Technology", path: "/technology/" }, { name: "AI and machine learning", path: "/technology/ai/" }]} />} title="AI where it helps. Rules where it matters." lede={<p>Language is messy, so models are useful there. Money and consent are not, so ordinary code handles them.</p>} />
      <Section labelledBy="uses-heading"><SectionHead id="uses-heading" title="Where AI is used" /><div className="mt-8"><Ledger rows={uses} /></div></Section>
      <Section tone="navy" labelledBy="never-heading"><SectionHead id="never-heading" title="What the AI never does alone" onDark /><div className="mt-8"><Ledger onDark rows={never} /></div></Section>
      <Section labelledBy="eval-heading">
        <SectionHead id="eval-heading" title="How we would evaluate it with you.">
          <p>A demonstration shows that something can work. A pilot should show how often. Before starting, we agree a test set from your own data, have people label it, and compare the software with those labels in each language. We don’t publish accuracy figures, because we haven’t yet measured any on customer data.</p>
        </SectionHead>
      </Section>
      <EnquiryBand title="Put a model question to us." body="Ask about providers, data flows, failure modes or evaluation. We’ll answer in plain language." />
    </>
  );
}
