import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink, Container, Eyebrow, PageHeader, StatusPill } from "@/components/ui";
import type { Faq } from "@/lib/saakshi";
import { mail } from "@/lib/site";
import { absoluteUrl, orgId, pageMetadata } from "@/lib/seo";

// Source: "Winfin Nexus product vision & pilot offering" (Dec 2026). Nexus is
// a product vision: describe capabilities as planned until they are confirmed.

const title = "Winfin Nexus: Operating Platform for NBFCs & Lenders";
const description =
  "Winfin Nexus is a planned platform for NBFCs, credit societies and lenders, covering sales, vendors, finance, lending and risk, with AI under human control.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/nexus/",
  image: { path: "/og/nexus.png", alt: "Winfin Nexus: run your institution from one platform." },
});

const h2 = "mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-[2.5rem] sm:leading-[1.1]";

const groups = [
  {
    title: "Growth and relationships",
    modules: [
      ["Sales and CRM", "Leads, pipeline, branch targets, and DSA referrals and commissions."],
      ["Marketing", "Consent-aware audiences, approved campaigns, spending and return."],
      ["Relationship management", "Customer history, manager portfolios, tasks and escalations."],
      ["Customer self-service", "Loan status, statements, service requests and grievances."],
    ],
  },
  {
    title: "People, vendors and finance",
    modules: [
      ["Vendor management", "Due diligence, approvals, contracts, renewals and service levels."],
      ["Procurement and finance", "Purchase orders, invoices, expenses and reconciliation exceptions."],
      ["People and performance", "Goals, KPIs, scorecards, incentive approvals and training."],
      ["Executive view", "Branch and department results, exceptions and scheduled reports."],
    ],
  },
  {
    title: "Lending, recovery and risk",
    modules: [
      ["Lending and servicing", "Application intake, documents, verification and loan views."],
      ["Recovery operations", "Case allocation, promises to pay, disputes and settlements."],
      ["Risk and compliance", "Policy reviews, control exceptions and audit evidence."],
      ["Society operations", "Member registration, committee tasks and society reports."],
    ],
  },
];

const agents = [
  ["Sales agent", "Reviews lead conversion and the follow-up backlog."],
  ["Vendor agent", "Checks for verification delays and missed service levels."],
  ["KPI agent", "Compares the branch’s results with its targets."],
  ["Executive agent", "Brings the findings together and drafts an action plan."],
];

const audiences = [
  ["Cooperative credit societies", "Member and relationship operations, vendors and essential KPIs."],
  ["Small and mid-size NBFCs", "Sales, collections, integrations, workflow automation and governed AI."],
  ["Large lenders and platforms", "Selected capabilities, volume-based pricing and dedicated infrastructure options."],
];

const steps = [
  ["Discover", "Choose one priority workflow."],
  ["Demonstrate", "Review a scenario tailored to you."],
  ["Pilot", "Test the agreed integrations and controls."],
  ["Expand", "Switch on more features as agreed."],
];

const faqs: Faq[] = [
  {
    q: "Is Nexus available now?",
    a: "Not yet. Nexus is a product vision, and we are looking for institutions to shape the first pilots. Features, pricing and availability are agreed with each institution.",
  },
  {
    q: "Do we have to replace our current systems?",
    a: "No. Nexus is designed to work alongside your CRM, lending, accounting and core systems through APIs, connectors and secure imports.",
  },
  {
    q: "Do we have to take the whole platform?",
    a: "No. The plan is feature-based subscriptions. You can start with a few workflows and add more later, or choose a bundle.",
  },
  {
    q: "Can the AI approve loans or move money?",
    a: "No. Loan sanction, movement of funds and account restrictions are not autonomous AI actions. Those decisions stay with authorised people at your institution.",
  },
  {
    q: "Where would Nexus run?",
    a: "As a shared cloud service or in a dedicated environment, depending on your requirements.",
  },
];

export default function NexusPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebPage",
          "@id": `${absoluteUrl("/nexus/")}#webpage`,
          url: absoluteUrl("/nexus/"),
          name: title,
          description,
          publisher: { "@id": orgId },
        }}
      />
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Winfin Nexus", path: "/nexus/" }]} />}
        eyebrow="Winfin Nexus · Product vision · Pilot enquiries welcome"
        title="Run your institution from one platform."
        lede={
          <p>
            Nexus is a planned operating platform for NBFCs, credit societies
            and lenders. It brings sales, vendors, finance, lending and risk
            together, and works with the systems you already have.
          </p>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={mail.nexus}>Discuss a Nexus pilot</ButtonLink>
          <ButtonLink href="#features" variant="secondary" arrow={false}>See what it covers</ButtonLink>
        </div>
      </PageHeader>

      <section id="features" aria-labelledby="features-heading">
        <Container className="py-20 sm:py-24">
          <h2 id="features-heading" className={`max-w-3xl ${h2}`}>Start with the features you need.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Each area below is planned as a separate feature, so you can begin
            with one workflow and add others later.
          </p>
          <div className="mt-14 space-y-14">
            {groups.map((g) => (
              <div key={g.title} className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-14">
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {g.modules.map(([t, d]) => (
                    <div key={t}>
                      <dt className="font-semibold">{t}</dt>
                      <dd className="mt-1.5 leading-relaxed text-muted">{d}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="ai" aria-labelledby="ai-heading" className="on-navy border-y border-navy-line bg-navy text-white">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow className="text-accent-on-navy">AI agents</Eyebrow>
            <h2 id="ai-heading" className={h2}>AI investigates. Your managers decide.</h2>
            <p className="mt-6 text-lg leading-relaxed text-on-navy">
              Nexus agents are designed to spot an exception, look through the
              records they are allowed to see, and draft an action with the
              evidence attached. Nothing runs outside your approved policy.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-on-navy">
              Balances and regulated decisions stay with your institution.
              Nexus has not been approved or endorsed by any regulator.
            </p>
          </div>
          <figure aria-labelledby="agent-caption" className="self-start overflow-hidden rounded-xl border border-navy-line bg-navy-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-line px-6 py-4">
              <figcaption id="agent-caption" className="font-semibold">A branch is below its disbursement target</figcaption>
              <StatusPill tone="demo">Illustrative</StatusPill>
            </div>
            <ul className="divide-y divide-navy-line">
              {agents.map(([t, d]) => (
                <li key={t} className="grid gap-1 px-6 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <span className="font-medium text-accent-on-navy">{t}</span>
                  <span className="leading-relaxed text-on-navy">{d}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-navy-line px-6 py-4 leading-relaxed">
              <strong className="font-semibold">Then a manager approves,</strong>{" "}
              assigns the tasks and tracks the result.
            </p>
          </figure>
        </Container>
      </section>

      <section id="who-its-for" aria-labelledby="who-heading" className="border-b border-line bg-surface">
        <Container className="py-20 sm:py-24">
          <h2 id="who-heading" className={`max-w-3xl ${h2}`}>Sized for your institution.</h2>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {audiences.map(([t, d]) => (
              <li key={t} className="rounded-xl border border-line bg-canvas p-7">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-16 text-xl font-semibold">How we would start</h3>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-accent/30 pt-4">
                <p className="font-semibold">{i + 1}. {t}</p>
                <p className="mt-1.5 leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="faq" aria-labelledby="faq-heading">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow className="text-accent">FAQ</Eyebrow>
            <h2 id="faq-heading" className={h2}>About Nexus.</h2>
            <div className="mt-8"><ButtonLink href="/contact/?topic=nexus" variant="secondary">Ask us a question</ButtonLink></div>
          </div>
          <FaqList items={faqs} />
        </Container>
      </section>
    </>
  );
}
