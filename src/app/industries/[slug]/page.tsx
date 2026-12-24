import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { EnquiryBand } from "@/components/product-page";
import { ButtonLink, Ledger, PageHeader, ProductStatusTag, Section, SectionHead, SmartLink } from "@/components/ui";
import { industries } from "@/lib/industries";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = industries.find((i) => i.slug === slug);
  if (!found) notFound();
  return pageMetadata({ title: found.metaTitle, description: found.description, path: `/industries/${found.slug}/` });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const x = industries.find((i) => i.slug === slug);
  if (!x) notFound();
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Industries", path: "/industries/" }, { name: x.name, path: `/industries/${x.slug}/` }]} />} title={x.title} lede={<p>{x.lede}</p>}>
        <ButtonLink href="/request-demo/">Request a demo</ButtonLink>
        <ButtonLink href="#pilot" variant="secondary">See a possible pilot</ButtonLink>
      </PageHeader>

      <Section labelledBy="problems-heading">
        <SectionHead id="problems-heading" title="Where work gets stuck" />
        <div className="mt-8"><Ledger rows={x.problems.map(([term, detail]) => ({ term, detail }))} /></div>
      </Section>

      <Section tone="navy" labelledBy="workflow-heading">
        <SectionHead id="workflow-heading" title={x.workflow.title} onDark><p>A proposed workflow, not a description of a live customer.</p></SectionHead>
        <ol className="mt-10 grid gap-px bg-navy-line sm:grid-cols-2 lg:grid-cols-5">
          {x.workflow.steps.map((s, i) => (
            <li key={s} className={`bg-navy-2 p-5 ${i === 4 ? "sm:max-lg:col-span-2" : ""}`}><span className="font-mono text-sm text-accent-on-navy">{i + 1}</span><p className="mt-3 leading-relaxed">{s}</p></li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="products-heading">
        <SectionHead id="products-heading" title="Products that fit" />
        <div className="mt-8">
          <Ledger
            rows={x.uses.map((u) => ({
              term: <SmartLink href={products[u.product].href} className="inline-flex items-center gap-2.5 text-lg underline decoration-line-strong underline-offset-[6px] hover:text-accent"><Glyph id={u.product} className="h-5 w-5" />{products[u.product].name}</SmartLink>,
              detail: u.body,
              aside: <ProductStatusTag status={products[u.product].status} />,
            }))}
          />
        </div>
      </Section>

      <Section id="pilot" tone="surface" labelledBy="pilot-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="pilot-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">What a pilot could look like</h2>
            <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-relaxed">{x.pilot}</p>
            <h3 className="mt-8 font-display text-lg font-semibold">Connecting to your systems</h3>
            <p className="mt-2 max-w-[56ch] leading-relaxed text-muted">{x.integration}</p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold">What to measure</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">{x.evaluate.map((e) => <li key={e} className="py-3.5">{e}</li>)}</ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">These are measures to agree before starting. We don’t have customer results to quote, and won’t estimate them.</p>
          </div>
        </div>
      </Section>
      <EnquiryBand title="Talk through your first workflow." body="A short conversation is enough to tell whether a pilot makes sense." />
    </>
  );
}
