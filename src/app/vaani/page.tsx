import { VaaniConversation } from "@/components/demo/vaani-conversation";
import { FaqList } from "@/components/faq";
import { CapabilitySection, EnquiryBand, ProductHeader } from "@/components/product-page";
import { ProductShot } from "@/components/product-shot";
import { SentencePath } from "@/components/sentence-path";
import { ButtonLink, Section, SectionHead } from "@/components/ui";
import { vaaniFaqs } from "@/lib/faqs";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

// Keep claims in line with the implementation status in the Vaani repository.

const title = "Vaani: AI Voice Agents for Financial Institutions | Winfin";
const description = "Vaani is a multilingual AI voice agent in development for banks and NBFCs. It handles loan conversations in Hindi, Kannada, Gujarati, Marathi and English.";
export const metadata = pageMetadata({ title, description, path: "/vaani/", image: { path: "/og/vaani.png", alt: "Vaani by Winfin: loan conversations in your customer’s language." } });

const phases = [
  ["Before the call", ["Checks recorded consent and opt-outs", "Keeps to calling hours and contact limits", "Refuses the call if any check fails"]],
  ["During the call", ["Says it is an AI, in the customer’s language", "Never asks for an OTP, PIN or CVV", "Never promises an approval or invents a rate"]],
  ["After the call", ["Writes a summary with needs, objections and next steps", "Seals each step into a tamper-evident record", "Exports the record for your compliance team"]],
] as const;

export default function VaaniPage() {
  return (
    <>
      <ProductHeader product={products.vaani} title={title} description={description}>
        <ButtonLink href="#example" variant="secondary">Read a sample call</ButtonLink>
      </ProductHeader>
      <Section id="example" labelledBy="example-heading">
        <SectionHead id="example-heading" title="From first hello to a booked callback.">
          <p>These five calls came from Vaani’s own conversation engine, running its test scenarios. Customers and lenders are fictional, and no phone call was made.</p>
        </SectionHead>
        <div className="mt-8"><VaaniConversation /></div>
      </Section>
      <Section tone="surface" labelledBy="path-heading">
        <SectionHead id="path-heading" title="The model never does the maths.">
          <p>Most of a Vaani call uses approved wording and ordinary code. If a language model is switched on, it only helps phrase flexible sentences, and each one is checked before it is spoken.</p>
        </SectionHead>
        <div className="mt-10"><SentencePath /></div>
      </Section>
      <Section id="controls" tone="navy" labelledBy="controls-heading">
        <h2 id="controls-heading" className="max-w-[24ch] font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Written with a bank’s compliance team in mind.</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {phases.map(([t, points]) => (
            <div key={t}>
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <ul className="mt-3 divide-y divide-navy-line border-y border-navy-line text-on-navy">{points.map((p) => <li key={p} className="py-3 leading-relaxed">{p}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-[78ch] text-sm leading-relaxed text-on-navy">Vaani applies the controls you configure. It does not certify compliance with any regulation, and no regulator has approved or endorsed it.</p>
      </Section>
      <Section labelledBy="console-heading">
        <SectionHead id="console-heading" title="Your team sees the whole call.">
          <p>The transcript, the facts Vaani collected and every check it ran appear side by side. This is the actual console, in simulation mode.</p>
        </SectionHead>
        <div className="mt-8"><ProductShot name="vaani-call-studio" alt="Vaani’s Live Call Studio after a simulated Hindi call. The transcript is in the centre, the customer’s declared loan amount, income and calculated EMI are on the right, and the audit events are below." caption="Live Call Studio in simulation mode. The customer and lender are fictional." /></div>
      </Section>
      <CapabilitySection product={products.vaani} title="What works today, and what still needs proving."><p>“Built” means covered by automated tests and demonstrated in simulation. It doesn’t mean proven with real customers.</p></CapabilitySection>
      <Section id="faq" labelledBy="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16"><h2 id="faq-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Questions about Vaani</h2><FaqList items={vaaniFaqs} /></div>
      </Section>
      <EnquiryBand title="Hear how Vaani would explain your loan." body="Tell us the product, the languages and the rules your team works to. We’ll prepare a simulation around them." product="vaani" />
    </>
  );
}
