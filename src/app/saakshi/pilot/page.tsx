import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq";
import { EnquiryBand } from "@/components/product-page";
import { ButtonLink, Ledger, PageHeader, ProductStatusTag, Section, SectionHead, inlineLink } from "@/components/ui";
import { pilotFaqs, pilotScope } from "@/lib/saakshi";
import { pageMetadata } from "@/lib/seo";
import { demoFor } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Recovery Call Review Pilot for Lenders and Agencies | Saakshi",
  description: "Pilot Saakshi on your own recovery-call recordings: bulk upload, Hindi and English transcription, timestamped flags, human review and report export.",
  path: "/saakshi/pilot/",
  image: { path: "/og/saakshi.png", alt: "Saakshi by Winfin: see what was said on every recovery call." },
});

const stages = [
  { term: "Scoping conversation", detail: "We learn about your call volumes, languages, calling system, conduct policy and calling-hour rules, and agree how recordings will be handled." },
  { term: "Set-up", detail: "We agree a representative sample of recordings, the regional language to cover, who will review flags and how long the pilot will run." },
  { term: "Review period", detail: "Your reviewers use Saakshi beside your current process, and tell us what works and what doesn’t." },
  { term: "Wrap-up", detail: "We go through the reviewed findings together and agree whether there should be a next phase." },
];

export default function PilotPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Products", path: "/products/" }, { name: "Saakshi", path: "/saakshi/" }, { name: "Pilot", path: "/saakshi/pilot/" }]} />}
        title="A recovery call review pilot on your own recordings."
        lede={<p>Saakshi is in development. We’re looking for a small number of lenders, NBFCs and collection agencies to try it with their reviewers, in their languages.</p>}
        aside={
          <div className="border-l-2 border-line-strong pl-6">
            <ProductStatusTag status="development" />
            <p className="mt-5 font-medium">What we’ll need from you</p>
            <p className="mt-1 max-w-[40ch] leading-relaxed text-muted">A sample of recordings, your conduct policy and calling hours, people to review flags, and regular feedback.</p>
          </div>
        }
      >
        <ButtonLink href={demoFor("saakshi")}>Discuss a pilot</ButtonLink>
        <ButtonLink href="/saakshi/" variant="secondary">About Saakshi</ButtonLink>
      </PageHeader>
      <Section id="scope" labelledBy="scope-heading">
        <SectionHead id="scope-heading" title="Proposed scope">
          <p>Volumes, languages and timelines are agreed with each customer. Calling-system integrations and agency scorecards come later.</p>
        </SectionHead>
        <div className="mt-10"><Ledger rows={pilotScope.map(([term, detail]) => ({ term, detail }))} /></div>
      </Section>
      <Section id="how-a-pilot-runs" tone="surface" labelledBy="stages-heading">
        <SectionHead id="stages-heading" title="How a pilot runs" />
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s, i) => (
            <li key={s.term} className="border-t-2 border-accent pt-4">
              <h3 className="font-display text-lg font-semibold">{i + 1}. {s.term}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="faq" labelledBy="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h2 id="faq-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Setting up a pilot</h2>
            <p className="mt-4 leading-relaxed text-muted">For languages, importing and reviewing, see the <Link href="/saakshi/#faq" className={inlineLink}>Saakshi questions</Link>.</p>
          </div>
          <FaqList items={pilotFaqs} />
        </div>
      </Section>
      <div id="enquiry"><EnquiryBand title="Shape Saakshi’s first pilots with us." body="Tell us your organisation type, approximate call volume, languages and calling system." product="saakshi" /></div>
    </>
  );
}
