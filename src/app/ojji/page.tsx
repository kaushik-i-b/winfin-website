import { OjjiConversation } from "@/components/demo/ojji-conversation";
import { FaqList } from "@/components/faq";
import { CapabilitySection, EnquiryBand, ProductHeader, RelatedReading } from "@/components/product-page";
import { ProductShot } from "@/components/product-shot";
import { ServiceConversation } from "@/components/ojji/service-conversation";
import { SpeechArchitecture } from "@/components/ojji/speech-architecture";
import { StyleComparison } from "@/components/ojji/style-comparison";
import { TechCapabilities } from "@/components/ojji/tech-capabilities";
import { SentencePath } from "@/components/sentence-path";
import { ButtonLink, Ledger, Section, SectionHead } from "@/components/ui";
import { ojjiFaqs } from "@/lib/faqs";
import { engineeringDirection, useCases } from "@/lib/ojji";
import { products } from "@/lib/products";
import { pageMetadata, softwareData } from "@/lib/seo";
import { partnerHref } from "@/lib/site";

// Keep claims in line with the implementation status in the Ojji repository.

const title = "Ojji: Multilingual Voice AI for Banks and NBFCs in India";
const description = "Ojji is Indian conversational AI in development for loan calls. It follows Hindi, Kannada, Gujarati, Marathi and English the way customers speak them.";
export const metadata = pageMetadata({ title, description, path: "/ojji/", image: { path: "/og/ojji.png", alt: "Ojji by Winfin: built to understand India, designed to speak like India." } });

const software = {
  // Only what the product repository marks as built.
  ...softwareData({ name: "Ojji", path: "/ojji/", image: "/og/ojji.png", description, category: "Enterprise conversational speech AI", features: products.ojji.capabilities.filter((c) => c.status === "built").map((c) => c.title), audience: "Banks, NBFCs, cooperative societies and enterprises" }),
  availableLanguage: ["hi", "kn", "gu", "mr", "en-IN"],
};

const phases = [
  ["Before the call", ["Checks recorded consent and opt-outs", "Keeps to calling hours and contact limits", "Refuses the call if any check fails"]],
  ["During the call", ["Says it is an AI, in the customer’s language", "Never asks for an OTP, PIN or CVV", "Never promises an approval or invents a rate"]],
  ["After the call", ["Writes a summary with needs, objections and next steps", "Seals each step into a tamper-evident record", "Exports the record for your compliance team"]],
] as const;

export default function OjjiPage() {
  return (
    <>
      <ProductHeader
        product={products.ojji}
        title={title}
        description={description}
        about={software}
        heading={<>Built to understand India. <span className="wide:block wide:whitespace-nowrap">Designed to speak like India.</span></>}
        lede={
          <>
            <p className="font-display text-xl font-medium text-teal sm:text-2xl">Not just multilingual. Naturally Indian.</p>
            <p className="mt-4">{products.ojji.summary}</p>
          </>
        }
      >
        <ButtonLink href={partnerHref} variant="secondary">Partner with Winfin</ButtonLink>
      </ProductHeader>
      <Section id="style" labelledBy="style-heading">
        <SectionHead id="style-heading" title="Beyond Translation. Real Conversations.">
          <p>A sentence can be correct in Kannada or Hindi and still sound like nobody you know. Ojji is designed around the way people speak on the phone.</p>
        </SectionHead>
        <div className="mt-8"><StyleComparison /></div>
        <p className="mt-3 text-sm text-muted">We wrote these lines to show our design intent. “Conventional” describes a style, not a named product.</p>
      </Section>
      <Section id="conversation" tone="surface" labelledBy="conversation-heading">
        <SectionHead id="conversation-heading" title="An upset customer, a missing payment, one call.">
          <p>This is how we intend Ojji to handle a difficult servicing call. Choose a behaviour to see where it happens, and whether it exists today.</p>
        </SectionHead>
        <div className="mt-8"><ServiceConversation /></div>
        <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-muted">The customer, lender and payment are fictional. This is text only. We’ll add audio when it is Ojji’s own voice.</p>
      </Section>
      <Section id="technology" labelledBy="technology-heading">
        <SectionHead id="technology-heading" title="Speech intelligence we intend to own.">
          <p>Our goal is proprietary, self-hosted, multilingual speech AI for banks, NBFCs, cooperative societies and enterprises. Each item below says what we are engineering and what exists now.</p>
        </SectionHead>
        <div className="mt-12"><TechCapabilities /></div>
      </Section>
      <Section id="architecture" tone="surface" labelledBy="architecture-heading">
        <SectionHead id="architecture-heading" title="It listens to the words and the voice, side by side.">
          <p>Text alone loses the sigh, the pause and the raised voice. In our design, tone is analysed from the audio while the words are being recognised.</p>
        </SectionHead>
        <div className="mt-10"><SpeechArchitecture /></div>
        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h3 className="font-display text-[1.375rem] font-medium leading-snug">Engineering direction</h3>
            <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">Where we are taking the platform. These are plans, not features you can use today.</p>
          </div>
          <Ledger rows={engineeringDirection} />
        </div>
      </Section>
      <Section id="uses" labelledBy="uses-heading">
        <SectionHead id="uses-heading" title="Where an institution would use it.">
          <p>Loan enquiries are what Ojji runs in simulation today. These are the wider uses it is being designed for, each to be scoped with a pilot customer.</p>
        </SectionHead>
        <div className="mt-10"><Ledger rows={useCases} /></div>
        <div className="mt-10 border-l-4 border-teal pl-5 sm:pl-6">
          <h3 className="font-display text-lg font-semibold">Tone is a cue for how to respond, not a judgement.</h3>
          <p className="mt-2 max-w-[74ch] leading-relaxed text-muted">It may tell Ojji to slow down, explain again or offer a person. It must not be used to decide creditworthiness, repayment capacity, dishonesty or eligibility.</p>
        </div>
      </Section>
      <Section id="example" tone="surface" labelledBy="example-heading">
        <SectionHead id="example-heading" title="It understands the customer, line by line.">
          <p>This already runs in simulation. We wrote the customers’ lines, and Ojji’s own engine did the rest, reading them as text. Customers and lenders are fictional, and no phone call was made.</p>
        </SectionHead>
        <div className="mt-8"><OjjiConversation /></div>
      </Section>
      <Section labelledBy="path-heading">
        <SectionHead id="path-heading" title="The model never does the maths.">
          <p>Most of an Ojji call uses approved wording and ordinary code. If a language model is switched on, it only helps phrase flexible sentences, and each one is checked before it is spoken.</p>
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
        <p className="mt-8 max-w-[78ch] text-sm leading-relaxed text-on-navy">Ojji applies the controls you configure. It does not certify compliance with any regulation, and no regulator has approved or endorsed it.</p>
      </Section>
      <Section labelledBy="console-heading">
        <SectionHead id="console-heading" title="Your team sees the whole call.">
          <p>The transcript, the facts Ojji collected and every check it ran appear side by side. This is the actual console, in simulation mode.</p>
        </SectionHead>
        <div className="mt-8"><ProductShot name="ojji-call-studio" alt="Ojji’s Live Call Studio after a simulated Hindi call. The transcript is in the centre, the customer’s declared loan amount, income and calculated EMI are on the right, and the audit events are below." caption="Live Call Studio in simulation mode. The customer and lender are fictional." /></div>
      </Section>
      <CapabilitySection product={products.ojji} title="What works today, and what still needs proving."><p>“Built” means covered by automated tests and demonstrated in simulation. It doesn’t mean proven with real customers.</p></CapabilitySection>
      <Section id="faq" labelledBy="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16"><h2 id="faq-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Questions about Ojji</h2><FaqList items={ojjiFaqs} /></div>
      </Section>
      <RelatedReading product={products.ojji} links={[
        { href: "/technology/ai/", label: "Where we use AI, and where we don’t", note: "Which steps involve a model, and which are ordinary code." },
        { href: "/industries/banks/", label: "Software for banks", note: "Loan conversations and recovery oversight for banks." },
      ]} />
      <EnquiryBand title="Hear how Ojji would explain your loan." body="Tell us the product, the languages and the rules your team works to. We’ll prepare a simulation around them." product="ojji" secondary={{ href: partnerHref, label: "Partner with Winfin" }} />
    </>
  );
}
