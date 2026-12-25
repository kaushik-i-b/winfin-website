import { NexusExplorer } from "@/components/demo/nexus-explorer";
import { FaqList } from "@/components/faq";
import { PlatformStrata } from "@/components/platform-strata";
import { CapabilitySection, EnquiryBand, ProductHeader, RelatedReading } from "@/components/product-page";
import { ButtonLink, Ledger, Section, SectionHead } from "@/components/ui";
import { nexusFaqs } from "@/lib/faqs";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

// Nexus is a design. Nothing on this page may read as if a module exists.

const title = "NBFC ERP and Operations Platform, Planned | Winfin Nexus";
const description = "Winfin Nexus is a planned operations platform for NBFCs, banks and cooperatives: approvals, vendors, finance and risk above the loan system you have.";
export const metadata = pageMetadata({ title, description, path: "/nexus/", image: { path: "/og/nexus.png", alt: "Winfin Nexus: one operating layer over the systems you already run." } });

const compare = [
  { term: "Loan origination (LOS)", detail: "Takes an application to a decision. Nexus would read from it, not replace it." },
  { term: "Loan management (LMS)", detail: "Holds schedules, receipts and balances. It stays the official record." },
  { term: "Accounting or general ERP", detail: "Holds the ledger, which stays where it is." },
  { term: "Winfin Nexus", detail: "The planned layer above: approvals, exceptions, vendors and one view of performance across departments." },
];
const sizes = [
  { term: "Cooperative credit societies", detail: "Member and relationship operations, vendors and essential measures." },
  { term: "Small and mid-size NBFCs", detail: "Sales, collections, integrations, workflow automation and governed AI." },
  { term: "Large lenders and platforms", detail: "Selected capabilities, volume-based pricing and options for dedicated infrastructure." },
];
const steps = [["Discover", "Choose one priority workflow."], ["Demonstrate", "Review a scenario built around it."], ["Pilot", "Test the agreed integrations and controls."], ["Expand", "Switch on more when it has earned its place."]];

export default function NexusPage() {
  return (
    <>
      <ProductHeader product={products.nexus} title={title} description={description}>
        <ButtonLink href="#explore" variant="secondary">Explore the concept</ButtonLink>
      </ProductHeader>
      <Section id="explore" labelledBy="explore-heading">
        <SectionHead id="explore-heading" title="Pick a module and see what it touches.">
          <p>Work in a lender crosses departments: a slow field check becomes a missed branch target. This concept shows how the planned modules would share that picture.</p>
        </SectionHead>
        <div className="mt-8"><NexusExplorer /></div>
      </Section>
      <Section id="features" tone="navy" labelledBy="arch-heading">
        <SectionHead id="arch-heading" title="Add a layer. Keep your systems." onDark>
          <p>Nexus is designed to sit above your loan, accounting and customer systems. Balances and regulated decisions stay where they are.</p>
        </SectionHead>
        <div className="mt-10"><PlatformStrata /></div>
      </Section>
      <Section id="nbfc-erp" labelledBy="erp-heading">
        <SectionHead id="erp-heading" title="Is Nexus an NBFC ERP?"><p>Partly. Many products sold as NBFC ERP software are loan systems. Nexus is designed for the work between your systems, so it would run beside the ones you keep.</p></SectionHead>
        <div className="mt-10"><Ledger rows={compare} /></div>
      </Section>
      <CapabilitySection product={products.nexus} title="What we plan to build."><p>All of this is planned. Features, pricing and availability will be agreed with the institutions that help define them.</p></CapabilitySection>
      <Section id="who-its-for" labelledBy="who-heading">
        <SectionHead id="who-heading" title="Sized for your institution."><p>The plan is feature-based subscriptions. You would pay for the workflows you use, and agree support and service levels before deployment.</p></SectionHead>
        <div className="mt-10"><Ledger rows={sizes} /></div>
        <h3 className="mt-14 font-display text-xl font-semibold">How we would start</h3>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([t, d], i) => <li key={t} className="border-t-2 border-ink pt-3"><p className="font-display font-semibold">{i + 1}. {t}</p><p className="mt-1 text-muted">{d}</p></li>)}</ol>
      </Section>
      <Section id="faq" tone="surface" labelledBy="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16"><h2 id="faq-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Questions about Nexus</h2><FaqList items={nexusFaqs} /></div>
      </Section>
      <RelatedReading product={products.nexus} links={[
        { href: "/industries/credit-cooperatives/", label: "For credit cooperatives", note: "Modern operations, sized for a society." },
        { href: "/technology/integration/", label: "Integration architecture", note: "Which connections exist today, and which are planned." },
      ]} />
      <EnquiryBand title="Help define the first module." body="Bring us the workflow that crosses the most desks. We’ll map it with you before anything is built." product="nexus" />
    </>
  );
}
