import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { EnquiryBand } from "@/components/product-page";
import { Ledger, PageHeader, ProductStatusTag, Section, SectionHead, SmartLink } from "@/components/ui";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// The founders are not named on this site. Don't add names, photographs or
// biographies here, in structured data or in article bylines.

export const metadata = pageMetadata({
  title: "About Winfin Technologies | Financial Technology, India",
  description: "Winfin Technologies is an early-stage financial technology company in India, building AI products for recovery, lending and operations.",
  path: "/about/",
});

const principles = [
  { term: "Evidence before opinion", detail: "If our software raises a concern, it shows the words, the time and the reason. Nobody should have to take a score on trust." },
  { term: "People keep the decision", detail: "Credit, conduct and money are human responsibilities. We design the point of approval first, and the automation around it." },
  { term: "Say what isn’t ready", detail: "Each capability carries a status. We’d rather lose a meeting than surprise you in a pilot." },
  { term: "Collect less", detail: "We ask for the least data a task needs, and keep credentials and identity numbers away from language models." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Company", path: "/about/" }]} />}
        title="We build AI that finance teams can question."
        lede={<p>{site.name} is an early-stage product company in India. We make software for the places where lenders need judgement, evidence and speed at once.</p>}
      />
      <Section labelledBy="why-heading">
        <SectionHead id="why-heading" title="Why we exist">
          <p>Lending in India runs on conversations: a loan explained in Kannada, a promise to pay in Hindi, a difficult recovery call at the end of a month. Those conversations decide how customers are treated, yet they are among the least visible parts of a financial institution.</p>
          <p className="mt-4">We started there. Saakshi examines what was said. Vaani helps say it properly the first time. Nexus is our plan for the work that follows.</p>
        </SectionHead>
      </Section>
      <Section tone="surface" labelledBy="principles-heading">
        <SectionHead id="principles-heading" title="How we work" />
        <div className="mt-8"><Ledger rows={principles} /></div>
      </Section>
      <Section labelledBy="portfolio-heading">
        <SectionHead id="portfolio-heading" title="What we make" />
        <div className="mt-8">
          <Ledger rows={Object.values(products).map((p) => ({ term: <SmartLink href={p.href} className="inline-flex items-center gap-2.5 text-lg underline decoration-line-strong underline-offset-[6px] hover:text-accent"><Glyph id={p.id} className="h-5 w-5" />{p.name}</SmartLink>, detail: p.summary, aside: <ProductStatusTag status={p.status} /> }))} />
        </div>
        <p className="mt-6 max-w-[70ch] leading-relaxed text-muted">We are a small team and keep individual profiles off this site. During an assessment, we provide the company and contact information your process requires.</p>
      </Section>
      <EnquiryBand title="Work with us early." body="First customers shape what we build. If you’d like that influence, let’s talk." />
    </>
  );
}
