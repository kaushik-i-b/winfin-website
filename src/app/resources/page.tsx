import { Breadcrumbs } from "@/components/breadcrumbs";
import { Ledger, PageHeader, Section, SmartLink } from "@/components/ui";
import { nav } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resources: Demos, Brochures and Documentation | Winfin",
  description: "Interactive product demonstrations, printable brochures, technical documentation, articles and answers from Winfin Technologies.",
  path: "/resources/",
});

const about: Record<string, string> = {
  "/resources/demos/": "Try Saakshi, Vaani and Nexus in your browser, with fictional data.",
  "/resources/brochures/": "Short product summaries to print or save as PDF.",
  "/resources/documentation/": "How Vaani is put together, how it is tested, and its known limits.",
  "/resources/insights/": "Short articles on recovery, lending and trustworthy AI.",
  "/resources/faqs/": "Answers about our products and company.",
};

export default function ResourcesPage() {
  const links = nav.find((g) => g.label === "Resources")!.links!;
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }]} />} title="Look closely before you talk to us." lede={<p>Everything here is open, with no form to fill in first.</p>} />
      <Section>
        <h2 className="sr-only">All resources</h2>
        <Ledger rows={links.map((l) => ({ term: <SmartLink href={l.href} className="text-lg underline decoration-line-strong underline-offset-[6px] hover:text-accent hover:decoration-accent">{l.label}</SmartLink>, detail: about[l.href] }))} />
      </Section>
    </>
  );
}
