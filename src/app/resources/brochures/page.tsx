import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { ButtonLink, PageHeader, ProductStatusTag, Section } from "@/components/ui";
import { financeProducts } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Product Brochures | Winfin Technologies",
  description: "Short, printable summaries of Saakshi, Vaani and Winfin Nexus, with the current status of each capability. Save as PDF from your browser.",
  path: "/resources/brochures/",
});

export default function BrochuresPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Brochures", path: "/resources/brochures/" }]} />} title="Product brochures" lede={<p>Summaries you can pass to a colleague. Open one, then print it or save it as a PDF. They always match the current site.</p>} />
      <Section>
        <h2 className="sr-only">Brochures</h2>
        <ul className="grid gap-px border border-line-strong bg-line-strong md:grid-cols-3">
          {financeProducts.map((p) => (
            <li key={p.id} className="flex flex-col bg-surface p-6 sm:p-7">
              <Glyph id={p.id} className="h-9 w-9" />
              <h3 className="mt-8 font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-muted">{p.headline}</p>
              <p className="mb-6 mt-4"><ProductStatusTag status={p.status} /></p>
              <ButtonLink href={`/resources/brochures/${p.id}/`} variant="secondary" className="mt-auto self-start">Open the {p.name} brochure</ButtonLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
