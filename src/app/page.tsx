import Link from "next/link";
import { OjjiConversation } from "@/components/demo/ojji-conversation";
import { EcosystemMap } from "@/components/ecosystem-map";
import { Glyph } from "@/components/glyph";
import { InvestigationExample } from "@/components/investigation-example";
import { PlatformStrata } from "@/components/platform-strata";
import { EnquiryBand } from "@/components/product-page";
import { SentencePath } from "@/components/sentence-path";
import { ButtonLink, CapabilityTag, Container, Ledger, Marker, ProductStatusTag, Section, SectionHead, TextLink, inlineLink } from "@/components/ui";
import { industries } from "@/lib/industries";
import { operations } from "@/lib/operations";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { controlStatus, type ControlStatus } from "@/lib/status";

export const metadata = pageMetadata({
  title: "Winfin Technologies | AI Software for Banks, NBFCs and Lenders",
  description: "B2B FinTech solutions from India: recovery call monitoring, AI voice agents for lending and enterprise automation for banks, NBFCs and cooperatives.",
  path: "/",
});

const stages = [
  ["Ingest", "Recordings uploaded in bulk"],
  ["Transcribe", "Timestamped text"],
  ["Flag", "Passages to check"],
  ["Link", "Words tied to audio"],
  ["Review", "A person decides"],
  ["Report", "Findings exported"],
];

const trust: [string, string, ControlStatus][] = [
  ["Tamper-evident audit record", "Ojji", "implemented"],
  ["Role-based access", "Ojji", "implemented"],
  ["Organisation-level data isolation", "Ojji", "implemented"],
  ["Automated retention and deletion", "All products", "planned"],
  ["Private cloud hosting", "All products", "deployment"],
];

export default function Home() {
  return (
    <>
      {/* A. Corporate hero */}
      <section aria-labelledby="hero-heading" className="on-navy bg-navy text-white">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <h1 id="hero-heading" className="max-w-[15ch] font-display text-[2.35rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[3.3rem]">
              Intelligent infrastructure for the future of finance.
            </h1>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-on-navy">
              AI-powered enterprise technology designed to transform financial operations, recovery intelligence and customer engagement.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#solutions" className="!bg-white !text-[#101828] hover:!bg-[#dce4ee]">Explore solutions</ButtonLink>
              <ButtonLink href="/request-demo/" variant="onNavy">Request a demo</ButtonLink>
            </div>
          </div>
          <EcosystemMap />
        </Container>
      </section>

      {/* B. Product ecosystem */}
      <Section id="solutions" labelledBy="ecosystem-heading">
        <SectionHead id="ecosystem-heading" title="Six kinds of work. Three products. People in charge.">
          <p>Each product handles a different part of a financial institution’s day. Open a row to see what the software does and what stays with your team.</p>
        </SectionHead>
        <div className="mt-10 border-t border-line-strong">
          {operations.map((o, i) => (
            <details key={o.title} open={i === 0} className="group border-b border-line-strong">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-4 md:grid-cols-[1.3fr_1fr_12rem_1rem] [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-lg font-semibold group-hover:text-accent">{o.title}</h3>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem] max-md:order-3">
                  {o.products.map((p) => <span key={p} className="inline-flex items-center gap-1.5"><Glyph id={p} className="h-4 w-4" />{products[p].name.replace("Winfin ", "")}</span>)}
                </span>
                <span className="max-md:order-4 max-md:col-span-2"><CapabilityTag status={o.status} /></span>
                <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3 w-3 text-accent transition-transform group-open:rotate-45 max-md:order-2 max-md:row-start-1 max-md:col-start-2" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 1v10M1 6h10" /></svg>
              </summary>
              <div className="grid gap-x-4 gap-y-4 pb-6 md:grid-cols-[1.3fr_1fr_12rem_1rem]">
                <div><p className="text-sm font-medium text-subtle">The software</p><p className="mt-1 max-w-[56ch] leading-relaxed text-muted">{o.how}</p></div>
                <div className="md:col-span-2"><p className="text-sm font-medium text-subtle">Your team</p><p className="mt-1 max-w-[46ch] leading-relaxed text-muted">{o.person}</p></div>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-6 max-w-[80ch] leading-relaxed text-muted">
          The products work separately today. Data shared between Saakshi, Ojji and Nexus is a design goal, not a current feature. <Link href="/technology/integration/" className={inlineLink}>See which integrations exist</Link>.
        </p>
      </Section>

      {/* C. Saakshi */}
      <Section id="saakshi" tone="surface" labelledBy="saakshi-heading">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1"><span className="inline-flex items-center gap-2.5 font-display text-lg font-semibold"><Glyph id="saakshi" />Saakshi</span><ProductStatusTag status={products.saakshi.status} /></p>
            <h2 id="saakshi-heading" className="mt-3 max-w-[20ch] font-display text-[1.9rem] font-medium leading-[1.18] tracking-[-0.012em] sm:text-[2.5rem]">{products.saakshi.headline}</h2>
          </div>
          <div className="max-w-[60ch] self-end text-[1.0625rem] leading-relaxed text-muted">
            <p>The recordings usually exist. The time to listen to them doesn’t. Saakshi, meaning “witness”, is being developed to take reviewers straight to the passages that matter, with the evidence in front of them.</p>
          </div>
        </div>
        <ol className="mt-10 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {stages.map(([t, d]) => (
            <li key={t} className={`border-b border-r border-line px-4 py-4 ${t === "Review" ? "bg-accent text-on-accent" : ""}`}>
              <p className="font-display font-semibold">{t}</p>
              <p className={`text-sm ${t === "Review" ? "" : "text-muted"}`}>{d}</p>
            </li>
          ))}
        </ol>
        <div id="example" className="mt-14 scroll-mt-24">
          <h3 className="font-display text-xl font-semibold">Follow one complaint from start to finish</h3>
          <p className="mb-6 mt-1 max-w-[60ch] text-muted">A borrower says an agent threatened to contact their employer. Step through how a reviewer would check it.</p>
          <InvestigationExample />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-line pt-5">
          <TextLink href="/saakshi/">Explore Saakshi</TextLink>
          <TextLink href="/saakshi/pilot/">See the pilot scope</TextLink>
          <p className="text-sm text-muted">Saakshi supports a reviewer. It doesn’t decide whether a rule was broken or certify compliance.</p>
        </div>
      </Section>

      {/* D. Ojji */}
      <Section id="ojji" labelledBy="ojji-heading">
        <div className="grid gap-10 xl:grid-cols-[19rem_1fr] xl:gap-14">
          <div>
            <p className="inline-flex items-center gap-2.5 font-display text-lg font-semibold"><Glyph id="ojji" />Ojji</p>
            <h2 id="ojji-heading" className="mt-3 font-display text-[1.75rem] font-medium leading-[1.2] tracking-[-0.012em] sm:text-[2.1rem]">{products.ojji.headline}</h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">Customers rush, change the amount and argue about the rate. See what Ojji understood after every line. We wrote the customer’s words. The rest came from Ojji’s own engine, in simulation.</p>
            <dl className="mt-6 space-y-4 border-t border-line pt-5 text-[0.95rem]">
              <div><dt><CapabilityTag status="built" /></dt><dd className="mt-0.5 text-muted">Conversation, calculators, policy checks, call reports</dd></div>
              <div><dt><CapabilityTag status="unverified" /></dt><dd className="mt-0.5 text-muted">Speech, language-model and phone providers</dd></div>
              <div><dt><CapabilityTag status="planned" /></dt><dd className="mt-0.5 text-muted">Our own speech models, live transfer, CRM and loan-system links</dd></div>
            </dl>
            <TextLink href="/ojji/" className="mt-4 text-accent">Explore Ojji</TextLink>
          </div>
          <div className="min-w-0"><OjjiConversation /></div>
        </div>
      </Section>

      {/* E. Nexus */}
      <Section id="nexus" tone="navy" labelledBy="nexus-heading">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1"><span className="inline-flex items-center gap-2.5 font-display text-lg font-semibold"><Glyph id="nexus" onDark />Winfin Nexus</span><ProductStatusTag status="planned" onDark /></p>
            <h2 id="nexus-heading" className="mt-3 max-w-[22ch] font-display text-[1.75rem] font-medium leading-[1.2] tracking-[-0.012em] sm:text-[2.2rem]">{products.nexus.headline}</h2>
          </div>
          <p className="max-w-[60ch] self-end text-[1.0625rem] leading-relaxed text-on-navy">You shouldn’t have to replace a loan system to fix an approval process. Nexus is designed so each module can be switched on alone, using the data you already hold.</p>
        </div>
        <div className="mt-10"><PlatformStrata /></div>
        <TextLink href="/nexus/" className="mt-3 text-accent-on-navy">Explore the Nexus concept</TextLink>
      </Section>

      {/* F. Industries */}
      <Section id="industries" labelledBy="industries-heading">
        <SectionHead id="industries-heading" title="What would you like to improve?">
          <p>Each page covers the problems involved, a proposed workflow, how it would connect, and what a pilot should measure.</p>
        </SectionHead>
        <ul className="mt-8 border-t border-line-strong">
          {industries.map((x) => (
            <li key={x.slug} className="border-b border-line">
              <Link href={`/industries/${x.slug}/`} className="group grid gap-x-10 gap-y-0.5 py-5 md:grid-cols-[17rem_1fr_auto] md:items-center">
                <span className="font-display text-lg font-semibold group-hover:text-accent">{x.name}</span>
                <span className="text-muted">{x.outcome}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true" className="hidden h-4 w-4 text-accent transition-transform group-hover:translate-x-1 md:block" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h9M9 4.5L12.5 8 9 11.5" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* G. Technology */}
      <Section id="technology" tone="surface" labelledBy="technology-heading">
        <SectionHead id="technology-heading" title="AI phrases the sentence. Code checks the facts.">
          <p>In finance, a fluent wrong answer is worse than no answer. In Ojji, a language model can only help with wording. Figures, rules and consent are handled by ordinary, testable software.</p>
        </SectionHead>
        <div className="mt-10"><SentencePath /></div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold"><Marker level="full" />In Ojji today</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line text-muted">
              {["API-first backend with a separate web console", "Modular packages for speech, conversation, calculation and compliance", "An event for every step of a call, sealed into a hash chain", "Metrics, tracing hooks and structured logs"].map((x) => <li key={x} className="py-3">{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold"><Marker level="none" />Target architecture</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line text-muted">
              {["Event-driven workflows shared across products", "AI agents limited to approved tools and records", "Connectors for CRM, loan and accounting systems", "One reporting layer for all three products"].map((x) => <li key={x} className="py-3">{x}</li>)}
            </ul>
          </div>
        </div>
        <TextLink href="/technology/" className="mt-5 text-accent">How our technology works</TextLink>
      </Section>

      {/* H. Trust */}
      <Section id="trust" labelledBy="trust-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 id="trust-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] tracking-[-0.012em] sm:text-[2.2rem]">We tell you what isn’t ready, too.</h2>
            <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted">Our Trust Centre lists every control as implemented, planned or dependent on your deployment. We hold no security certifications today, and we say so there.</p>
            <ButtonLink href="/security/" variant="secondary" className="mt-6">Visit the Trust Centre</ButtonLink>
          </div>
          <Ledger rows={trust.map(([t, p, s]) => ({ term: t, detail: <span className="whitespace-nowrap">{p}</span>, aside: <span className="inline-flex items-center gap-2 text-sm font-medium"><Marker level={s === "implemented" ? "full" : s === "deployment" ? "half" : "none"} />{controlStatus[s].label}</span> }))} />
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-3 text-muted"><Glyph id="oppuna" className="mt-0.5 h-5 w-5" /><span><span className="font-medium text-ink">Also from Winfin: Oppuna.</span> A private wellness journal for Android whose AI runs on the phone.</span></p>
          <TextLink href="/oppuna/" className="shrink-0 text-lavender">About Oppuna</TextLink>
        </div>
      </Section>

      {/* I. Enquiry */}
      <EnquiryBand title="Start with one workflow." body="Tell us where work slows down or evidence goes missing. We’ll show you what exists today, and what a pilot would need to prove." />
    </>
  );
}
