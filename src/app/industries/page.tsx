import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { EnquiryBand } from "@/components/product-page";
import { PageHeader, Section } from "@/components/ui";
import { industries } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "B2B FinTech Solutions for Indian Lenders | Winfin Technologies",
  description: "B2B FinTech solutions for India’s banks, NBFCs, credit cooperatives, collection agencies and technology partners, each with a workflow and pilot plan.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Industries", path: "/industries/" }]} />} title="Built around how your institution works." lede={<p>A bank, a cooperative and a collection agency face different problems. Choose yours to see a proposed workflow and pilot.</p>} />
      <Section labelledBy="list-heading">
        <h2 id="list-heading" className="sr-only">Industries</h2>
        <ul className="border-t border-line-strong">
          {industries.map((x) => (
            <li key={x.slug} className="grid gap-x-14 gap-y-3 border-b border-line-strong py-8 lg:grid-cols-[18rem_1fr_9rem]">
              <h3 className="font-display text-xl font-semibold"><Link href={`/industries/${x.slug}/`} className="underline decoration-line-strong underline-offset-[6px] hover:text-accent hover:decoration-accent">{x.name}</Link></h3>
              <div><p className="text-lg">{x.outcome}</p><p className="mt-1 max-w-[62ch] leading-relaxed text-muted">{x.lede}</p></div>
              <p className="flex gap-3 lg:justify-end" role="img" aria-label={`Relevant products: ${x.uses.map((u) => u.product).join(", ")}`}>{x.uses.map((u) => <Glyph key={u.product} id={u.product} className="h-5 w-5" />)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <EnquiryBand title="Don’t see your institution?" body="If you lend, collect or serve those who do, tell us what you need." />
    </>
  );
}
