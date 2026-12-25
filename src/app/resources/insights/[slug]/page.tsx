import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Container, Ledger, SmartLink, TextLink, inlineLink } from "@/components/ui";
import { insights } from "@/lib/insights";
import { products } from "@/lib/products";
import { absoluteUrl, orgId, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = insights.find((x) => x.slug === slug);
  if (!a) notFound();
  return pageMetadata({ title: a.metaTitle, description: a.description, path: `/resources/insights/${a.slug}/` });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const a = insights.find((x) => x.slug === slug);
  if (!a) notFound();
  const product = products[a.product];
  const next = insights[(insights.indexOf(a) + 1) % insights.length];
  return (
    <Container className="pb-20 pt-6">
      {/* The author is the organisation. Individuals are not named on this site. */}
      <JsonLd data={{ "@type": "Article", headline: a.title, description: a.description, datePublished: a.published, dateModified: a.published, image: absoluteUrl("/og/winfin.png"), inLanguage: "en-IN", about: { "@type": "Thing", name: product.name, url: absoluteUrl(product.href) }, ...(a.sources && { citation: a.sources.map((x) => x.href) }), author: { "@id": orgId }, publisher: { "@id": orgId }, mainEntityOfPage: absoluteUrl(`/resources/insights/${a.slug}/`) }} />
      <Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Insights", path: "/resources/insights/" }, { name: a.topic, path: `/resources/insights/${a.slug}/` }]} />
      <article className="mx-auto mt-10 max-w-[42rem] sm:mt-14">
        <h1 className="font-display text-[2.1rem] font-medium leading-[1.15] tracking-[-0.018em] sm:text-[2.75rem]">{a.title}</h1>
        <p className="mt-4 text-muted">Winfin Technologies, <time dateTime={a.published}>{new Date(a.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
        <div className="mt-8 border-t border-line-strong pt-8 text-[1.0938rem] leading-[1.75]">
          {a.blocks.map((b, i) => (
            <div key={i} className="mb-6">
              {b.h && <h2 className="mb-2 mt-9 font-display text-xl font-semibold">{b.h}</h2>}
              {b.p && <p>{b.p}</p>}
              {b.list && <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-subtle">{b.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              {b.rows && <div className="mt-4 text-base"><Ledger rows={b.rows.map(([term, detail]) => ({ term, detail }))} /></div>}
            </div>
          ))}
        </div>
        {a.sources && (
          <div className="border-t border-line-strong pt-5">
            <h2 className="font-display font-semibold">Sources</h2>
            <ul className="mt-2 space-y-1.5">{a.sources.map((x) => <li key={x.href}><SmartLink href={x.href} className={inlineLink}>{x.label}</SmartLink></li>)}</ul>
          </div>
        )}
        <div className="mt-10 border-l-4 border-accent pl-5">
          <p className="font-display text-lg font-semibold">{product.name}: {product.headline}</p>
          <TextLink href={product.href}>See {product.name}, and what is built so far</TextLink>
        </div>
        <div className="mt-10 border-t border-line-strong pt-5"><p className="text-muted">Next article</p><TextLink href={`/resources/insights/${next.slug}/`} className="text-lg text-accent">{next.title}</TextLink></div>
      </article>
    </Container>
  );
}
