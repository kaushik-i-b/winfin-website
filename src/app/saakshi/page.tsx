import Link from "next/link";
import { SaakshiWorkbench } from "@/components/demo/saakshi-workbench";
import { FaqList } from "@/components/faq";
import { CapabilitySection, EnquiryBand, ProductHeader } from "@/components/product-page";
import { ButtonLink, Ledger, Section, SectionHead, inlineLink } from "@/components/ui";
import { products } from "@/lib/products";
import { saakshiFaqs } from "@/lib/saakshi";
import { pageMetadata } from "@/lib/seo";

const title = "Recovery Call Monitoring and Review for Lenders | Saakshi";
const description = "Saakshi is recovery call monitoring software in development for lenders and agencies: transcripts, conduct flags, linked evidence and human review.";
export const metadata = pageMetadata({ title, description, path: "/saakshi/", image: { path: "/og/saakshi.png", alt: "Saakshi by Winfin: see what was said on every recovery call." } });

const review = [
  { term: "A passage is marked", detail: "The flag sits at the exact timestamp, with the reason it was raised." },
  { term: "A reviewer checks it", detail: "They read the lines around it and play the original recording, because transcripts can be wrong." },
  { term: "The reviewer decides", detail: "They confirm or dismiss the flag and write down why." },
  { term: "The decision is kept", detail: "Flag, decision, note and reviewer stay together, ready for internal review or a complaint file." },
];

export default function SaakshiPage() {
  return (
    <>
      <ProductHeader product={products.saakshi} title={title} description={description}>
        <ButtonLink href="#demo" variant="secondary">Try the walkthrough</ButtonLink>
      </ProductHeader>

      <Section id="demo" labelledBy="demo-heading">
        <SectionHead id="demo-heading" title="Review three calls yourself.">
          <p>Two flags deserve a closer look. One is a false alarm. Read the passages, decide, then open the report your decisions create.</p>
        </SectionHead>
        <div className="mt-8"><SaakshiWorkbench /></div>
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
      <EnquiryBand title="See Saakshi on your own calls." body="We’re speaking with lenders, NBFCs and collection agencies about early pilots on a sample of their recordings." product="saakshi" />
    </>
  );
}
