import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink, Container, Eyebrow, PageHeader } from "@/components/ui";
import { VaaniCall } from "@/components/vaani-call";
import type { Faq } from "@/lib/saakshi";
import { mail } from "@/lib/site";
import { absoluteUrl, orgId, pageMetadata } from "@/lib/seo";

// Vaani is in development. Keep claims in line with IMPLEMENTATION_STATUS.md
// in the winfin-vaani repository.

const title = "Vaani: Multilingual AI Voice Agent for Loan Sales | Winfin";
const description =
  "Vaani is an AI voice agent in development for Indian banks and NBFCs. It handles loan enquiry calls in Hindi, Kannada, Gujarati, Marathi and Indian English.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/vaani/",
  image: { path: "/og/vaani.png", alt: "Vaani by Winfin Technologies: loan conversations in your customer’s language." },
});

const h2 = "mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-[2.5rem] sm:leading-[1.1]";

const features = [
  {
    title: "Speaks the way customers do",
    body: "Hindi, Kannada, Gujarati, Marathi and Indian English, including mixed speech, mid-call language switches and amounts in lakh and crore.",
  },
  {
    title: "Qualifies the enquiry",
    body: "Collects the loan need, income and existing EMIs, and links each detail to what the customer said.",
  },
  {
    title: "Calculates, never guesses",
    body: "EMI and preliminary eligibility come from fixed calculators and your product rules. Every figure is described as indicative.",
  },
  {
    title: "Knows when to hand over",
    body: "Answers common objections, books a callback, or queues a priority call from your team when a customer asks for a person.",
  },
];

const controls = [
  {
    title: "Before the call",
    points: [
      "Checks for recorded consent and opt-outs",
      "Keeps to calling hours and contact limits",
      "Refuses the call if any check fails",
    ],
  },
  {
    title: "During the call",
    points: [
      "Says it is an AI at the start, in the customer’s language",
      "Checks every sentence against policy before it is spoken",
      "Never asks for an OTP, PIN or CVV, and never promises approval",
    ],
  },
  {
    title: "After the call",
    points: [
      "Produces a summary with needs, objections and follow-ups",
      "Keeps a tamper-evident log of each step",
      "Exports records for your compliance team",
    ],
  },
];

const faqs: Faq[] = [
  {
    q: "Is Vaani available now?",
    a: "Vaani is in development. The product runs end to end in simulation, and testing on live phone calls comes next. We are speaking with banks and NBFCs interested in an early pilot.",
  },
  {
    q: "Does Vaani tell customers they are speaking to an AI?",
    a: "Yes. Vaani identifies itself as an AI voice assistant at the start of the call, in the customer’s language. That line is fixed wording and cannot be skipped or interrupted.",
  },
  {
    q: "Can Vaani approve a loan?",
    a: "No. It gives indicative EMIs and a preliminary view of eligibility. The lender makes every credit decision.",
  },
  {
    q: "What happens if a customer asks not to be called?",
    a: "Vaani ends the pitch, closes the call politely and adds the number to the opt-out list, which is checked before every later call.",
  },
  {
    q: "Does Vaani make a lender compliant with RBI or TRAI rules?",
    a: "No product can do that alone. Vaani applies the controls you configure. Your compliance team should review the scripts, consent process and current regulations before any production use.",
  },
  {
    q: "How is Vaani different from Saakshi?",
    a: "Vaani holds loan sales conversations with customers. Saakshi reviews recordings of recovery calls that have already taken place.",
  },
];

export default function VaaniPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebPage",
          "@id": `${absoluteUrl("/vaani/")}#webpage`,
          url: absoluteUrl("/vaani/"),
          name: title,
          description,
          publisher: { "@id": orgId },
        }}
      />
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Vaani", path: "/vaani/" }]} />}
        eyebrow="Vaani · In development · Pilot enquiries welcome"
        title="Loan conversations in your customer’s language."
        lede={
          <p>
            Vaani is an AI voice agent being developed for Indian banks and
            NBFCs. It talks to customers about loans in five languages, answers
            their questions and passes interested customers to your team.
          </p>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={mail.vaani}>Discuss a Vaani pilot</ButtonLink>
          <ButtonLink href="#example" variant="secondary" arrow={false}>See a sample call</ButtonLink>
        </div>
      </PageHeader>

      <section id="example" aria-labelledby="example-heading">
        <Container className="py-20 sm:py-24">
          <h2 id="example-heading" className={`max-w-3xl ${h2}`}>From first hello to a booked callback.</h2>
          <div className="mt-10"><VaaniCall /></div>
          <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title} className="border-t-2 border-accent/30 pt-4">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="controls" aria-labelledby="controls-heading" className="on-navy border-y border-navy-line bg-navy text-white">
        <Container className="py-20 sm:py-24">
          <Eyebrow className="text-accent-on-navy">Controls</Eyebrow>
          <h2 id="controls-heading" className={`max-w-3xl ${h2}`}>Designed for a bank’s compliance team, too.</h2>
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {controls.map((c) => (
              <li key={c.title} className="rounded-xl border border-navy-line bg-navy-2 p-7">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <ul className="mt-4 space-y-3 text-on-navy">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1.5 h-4 w-4 flex-none text-accent-on-navy" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-on-navy">
            Vaani applies configured controls. It does not certify compliance
            with any regulation, and has not been approved or endorsed by any
            regulator.
          </p>
        </Container>
      </section>

      <section id="faq" aria-labelledby="faq-heading">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow className="text-accent">FAQ</Eyebrow>
            <h2 id="faq-heading" className={h2}>About Vaani.</h2>
            <div className="mt-8"><ButtonLink href="/contact/?topic=vaani" variant="secondary">Ask us a question</ButtonLink></div>
          </div>
          <FaqList items={faqs} />
        </Container>
      </section>
    </>
  );
}
