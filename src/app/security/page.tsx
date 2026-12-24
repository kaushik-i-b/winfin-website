import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { Ledger, Marker, PageHeader, Section, SectionHead } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { controlStatus, type ControlStatus } from "@/lib/status";
import { reviewed, topics } from "@/lib/trust";

export const metadata = pageMetadata({
  title: "Security & Trust Centre | Winfin Technologies",
  description: "Every Winfin security control, listed as implemented, planned or dependent on deployment: encryption, access, audit logs, AI governance and data handling.",
  path: "/security/",
});

const level = { implemented: "full", deployment: "half", planned: "none" } as const;
const Tag = ({ s }: { s: ControlStatus }) => (
  <span className={`inline-flex items-center gap-2 text-sm font-medium ${s === "planned" ? "text-subtle" : ""}`}><Marker level={level[s]} />{controlStatus[s].label}</span>
);

const notHeld = ["ISO 27001 certification", "SOC 2 report", "CERT-In empanelled audit report", "Approval or endorsement by the RBI or any regulator", "Independent penetration test"];

const regulatory = [
  { term: "Your obligations stay yours", detail: "Outsourcing, recovery conduct, commercial calling and data protection rules apply to you as a regulated institution. Our software can support your controls. It cannot meet the obligations for you." },
  { term: "Scripts and settings need review", detail: "Your compliance team should approve call wording, consent handling, calling hours and retention against current regulations before any customer is contacted." },
  { term: "No regulatory conclusions", detail: "Saakshi marks passages for a person to check. No product here declares that a rule was broken or followed." },
];

export default function SecurityPage() {
  const counts = (["implemented", "deployment", "planned"] as ControlStatus[]).map((s) => [s, topics.flatMap((t) => t.controls).filter((c) => c.status === s).length] as const);
  return (
    <>
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Security & Trust", path: "/security/" }]} />}
        title="Security & Trust Centre"
        lede={<p>What exists, what doesn’t yet, and what depends on how you deploy. Use this page as the starting point for your vendor assessment.</p>}
        aside={
          <dl className="border-l-2 border-line-strong pl-6">
            {counts.map(([s, n]) => (
              <div key={s} className="py-2">
                <dt className="flex items-center justify-between gap-6"><Tag s={s} /><span className="font-mono">{n}</span></dt>
                <dd className="mt-0.5 max-w-[44ch] text-sm text-muted">{controlStatus[s].note}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <Section labelledBy="register-heading">
        <div className="grid gap-10 lg:grid-cols-[13rem_1fr] lg:gap-14">
          <nav aria-label="Trust topics" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] lg:block">
              {topics.map((t) => <li key={t.id}><a href={`#${t.id}`} className="inline-flex min-h-8 items-center text-muted underline-offset-4 hover:text-accent hover:underline">{t.title}</a></li>)}
              <li><a href="#regulatory" className="inline-flex min-h-8 items-center text-muted underline-offset-4 hover:text-accent hover:underline">Regulatory considerations</a></li>
            </ul>
          </nav>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id="register-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Control register</h2>
              <p className="text-sm text-muted">Last reviewed {reviewed}</p>
            </div>
            <div className="mt-6 border-t-2 border-ink">
              {topics.map((t) => (
                <section key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="grid scroll-mt-24 gap-x-8 gap-y-3 border-b border-line-strong py-6 md:grid-cols-[12rem_1fr]">
                  <h3 id={`${t.id}-h`} className="font-display text-lg font-semibold leading-snug">{t.title}</h3>
                  <ul className="space-y-4">
                    {t.controls.map((c) => (
                      <li key={c.detail} className="grid gap-x-8 gap-y-1 sm:grid-cols-[1fr_12.5rem]">
                        <p className="max-w-[58ch] leading-relaxed text-muted"><span className="font-medium text-ink">{c.product}.</span> {c.detail}</p>
                        <p className="max-sm:order-first"><Tag s={c.status} /></p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section tone="surface" labelledBy="notheld-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="notheld-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">What we don’t hold</h2>
            <p className="mt-4 max-w-[54ch] leading-relaxed text-muted">We are an early-stage company. If your policy needs one of these before a pilot, tell us early so neither side loses time.</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">{notHeld.map((x) => <li key={x} className="flex items-center gap-3 py-3.5"><Marker level="none" />{x}</li>)}</ul>
        </div>
      </Section>
      <Section id="regulatory" labelledBy="regulatory-heading">
        <SectionHead id="regulatory-heading" title="Regulatory considerations" />
        <div className="mt-8"><Ledger rows={regulatory} /></div>
      </Section>
      <EnquiryBand title="Send us your security questionnaire." body="We’ll answer it line by line, with the same three labels used here." />
    </>
  );
}
