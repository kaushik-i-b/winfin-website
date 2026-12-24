import { Breadcrumbs } from "@/components/breadcrumbs";
import { NexusExplorer } from "@/components/demo/nexus-explorer";
import { SaakshiWorkbench } from "@/components/demo/saakshi-workbench";
import { VaaniConversation } from "@/components/demo/vaani-conversation";
import { EnquiryBand } from "@/components/product-page";
import { ButtonLink, PageHeader, Section, SectionHead, TextLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Interactive Product Demonstrations | Winfin Technologies",
  description: "Try browser-based walkthroughs of Saakshi, Vaani and Winfin Nexus. All customers, calls and figures are fictional, and nothing you enter is saved.",
  path: "/resources/demos/",
});

export default function DemosPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Demonstrations", path: "/resources/demos/" }]} />} title="Product demonstrations" lede={<p>These walkthroughs run entirely in your browser. They are separate from our production software, use fictional data, and save nothing.</p>}>
        <ButtonLink href="#saakshi" variant="secondary">Saakshi</ButtonLink>
        <ButtonLink href="#vaani" variant="secondary">Vaani</ButtonLink>
        <ButtonLink href="#nexus" variant="secondary">Nexus</ButtonLink>
      </PageHeader>
      <Section id="saakshi" labelledBy="d1">
        <SectionHead id="d1" title="Saakshi: review a recovery call"><p>Choose a call, read the marked passage, then confirm or dismiss it. Your decisions fill in a sample report.</p></SectionHead>
        <div className="mt-8"><SaakshiWorkbench /></div>
        <TextLink href="/saakshi/" className="mt-3 text-accent">About Saakshi</TextLink>
      </Section>
      <Section id="vaani" tone="surface" labelledBy="d2">
        <SectionHead id="d2" title="Vaani: read a loan conversation"><p>Five calls in five languages, produced by Vaani’s own engine in simulation. See the handover your team would receive.</p></SectionHead>
        <div className="mt-8"><VaaniConversation /></div>
        <TextLink href="/vaani/" className="mt-3 text-accent">About Vaani</TextLink>
      </Section>
      <Section id="nexus" labelledBy="d3">
        <SectionHead id="d3" title="Nexus: explore the concept"><p>Pick a module to see what it would depend on, or open the branch dashboard. Nothing here is built yet.</p></SectionHead>
        <div className="mt-8"><NexusExplorer /></div>
        <TextLink href="/nexus/" className="mt-3 text-accent">About Winfin Nexus</TextLink>
      </Section>
      <EnquiryBand title="Want to see it with your own scenario?" body="We can prepare a walkthrough around your product, languages and policy." />
    </>
  );
}
