import Link from "next/link";
import { SaakshiWorkbench } from "@/components/demo/saakshi-workbench";
import { FaqList } from "@/components/faq";
import { CapabilitySection, EnquiryBand, ProductHeader, RelatedReading } from "@/components/product-page";
import { ButtonLink, Ledger, Section, SectionHead, SmartLink, inlineLink } from "@/components/ui";
import { products } from "@/lib/products";
import { saakshiFaqs } from "@/lib/saakshi";
import { pageMetadata, softwareData } from "@/lib/seo";

const title = "Loan Recovery Call Monitoring Software for NBFCs | Saakshi";
const description = "Recovery call monitoring software, in development for banks, NBFCs and agencies. Transcripts, conduct flags and human review as RBI’s 2027 rules begin.";
export const metadata = pageMetadata({ title, description, path: "/saakshi/", image: { path: "/og/saakshi.png", alt: "Saakshi by Winfin: see what was said on every recovery call." } });

const software = softwareData({ name: "Saakshi", path: "/saakshi/", image: "/og/saakshi.png", description, category: "Loan recovery call monitoring", audience: "Banks, NBFCs, credit cooperatives and collection agencies" });

// Checked against RBI/2026-27/230 (NBFCs) and RBI/2026-27/223 (commercial banks) on 25 December 2026.
const rules = [
  { term: "Recovery calls are recorded", detail: "Pilot scope: upload those recordings in bulk and search them by loan reference." },
  { term: "Records are kept for six months", detail: "Your calling system stays the record. Saakshi is designed to help you use what is in it." },
  { term: "Calls stay between 8 am and 7 pm", detail: "Pilot scope: calls outside the hours you configure are marked for review." },
  { term: "Threats, abuse and harassment are harsh practices", detail: "Pilot scope: passages that may be a problem are marked at the exact moment, for a person to judge." },
  { term: "Lenders monitor their agencies", detail: "Pilot scope: export reviewed findings and decisions for your own oversight file." },
];

const review = [
  { term: "A passage is marked", detail: "The flag sits at the exact timestamp, with the reason it was raised." },
  { term: "A reviewer checks it", detail: "They read the lines around it and play the original recording, because transcripts can be wrong." },
  { term: "The reviewer decides", detail: "They confirm or dismiss the flag and write down why." },
  { term: "The decision is kept", detail: "Flag, decision, note and reviewer stay together, ready for internal review or a complaint file." },
];

export default function SaakshiPage() {
  return (
    <>
      <ProductHeader product={products.saakshi} title={title} description={description} about={software}>
        <ButtonLink href="#demo" variant="secondary">Try the walkthrough</ButtonLink>
      </ProductHeader>

      <Section id="demo" labelledBy="demo-heading">
        <SectionHead id="demo-heading" title="Review three calls yourself.">
          <p>Two flags deserve a closer look. One is a false alarm. Read the passages, decide, then open the report your decisions create.</p>
        </SectionHead>
        <div className="mt-8"><SaakshiWorkbench /></div>
      </Section>

      <Section id="rbi-2027" tone="navy" labelledBy="rbi-heading">
        <SectionHead id="rbi-heading" title="RBI’s recovery call rules start on 1 January 2027." onDark>
          <p>New directions set out how banks, NBFCs and other lenders record recovery calls and treat borrowers. Here is what they ask for, and where Saakshi is meant to help.</p>
        </SectionHead>
        <div className="mt-10"><Ledger rows={rules} onDark /></div>
        <p className="mt-6 max-w-[78ch] text-sm leading-relaxed text-on-navy">A summary, not legal advice. Read <SmartLink href="https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63305" className="font-medium text-white underline underline-offset-4">RBI’s announcement</SmartLink> or <SmartLink href="/resources/insights/rbi-recovery-call-recording-rules-2027/" className="font-medium text-white underline underline-offset-4">our plain-language guide</SmartLink>. Saakshi does not make a lender compliant by itself.</p>
      </Section>

      <div id="how-it-works">
        <CapabilitySection product={products.saakshi} title="What a first pilot includes, and what comes later.">
          <p>We propose a small first scope, so the question is simple: does this help your reviewers on your own recordings?</p>
        </CapabilitySection>
      </div>

      <Section id="human-review" labelledBy="review-heading">
        <SectionHead id="review-heading" title="The software marks. A person decides.">
          <p>Saakshi is a review aid. It does not decide whether a call broke a rule, certify compliance with any regulation, or carry any regulator’s approval or endorsement.</p>
        </SectionHead>
        <div className="mt-10"><Ledger rows={review} /></div>
      </Section>

      <Section id="faq" tone="surface" labelledBy="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h2 id="faq-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Questions buyers ask</h2>
            <p className="mt-4 leading-relaxed text-muted">Planning a trial? The <Link href="/saakshi/pilot/" className={inlineLink}>pilot page</Link> covers scope, set-up and what we need from you.</p>
          </div>
          <FaqList items={saakshiFaqs} />
        </div>
      </Section>
      <RelatedReading product={products.saakshi} links={[
        { href: "/industries/nbfcs/", label: "Software for NBFCs", note: "How recovery review and loan conversations fit together at an NBFC." },
        { href: "/industries/collection-agencies/", label: "For collection agencies", note: "Know what your agents say before your client asks." },
      ]} />
      <EnquiryBand title="See Saakshi on your own calls." body="We’re speaking with lenders, NBFCs and collection agencies about early pilots on a sample of their recordings." product="saakshi" />
    </>
  );
}
