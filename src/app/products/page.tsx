import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { EnquiryBand } from "@/components/product-page";
import { ButtonLink, PageHeader, ProductStatusTag, Section, SectionHead, TextLink } from "@/components/ui";
import { financeProducts, products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Financial Enterprise Automation Products | Winfin Technologies",
  description: "Compare Winfin’s products: Saakshi for recovery call monitoring, Vaani for multilingual loan conversations and Nexus for modular financial operations.",
  path: "/products/",
});

const compare: [string, string, string, string][] = [
  ["Best for", "Collections quality, compliance and agency oversight", "Loan sales and customer outreach", "Operations, finance and risk teams"],
  ["Works with", "Recorded calls", "Consented contact lists and loan products", "CRM, loan and accounting systems"],
  ["Who decides", "Your reviewer", "Your loan team", "Your managers and approvers"],
  ["Available as", "Pilot discussion", "Simulation demo and pilot discussion", "Design partnership"],
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Products", path: "/products/" }]} />} title="Products for the working day of a lender." lede={<p>Three finance products, each useful alone. Every page says plainly what is built and what isn’t.</p>} />
      <Section labelledBy="finance-heading">
        <h2 id="finance-heading" className="sr-only">Finance products</h2>
        <ul className="border-t border-line-strong">
          {financeProducts.map((p) => (
            <li key={p.id} className="grid gap-x-14 gap-y-4 border-b border-line-strong py-10 lg:grid-cols-[18rem_1fr]">
              <div>
                <h3 className="flex items-center gap-3 font-display text-2xl font-semibold"><Glyph id={p.id} className="h-7 w-7" />{p.name}</h3>
                <p className="mt-1 text-muted">{p.role}</p>
                <p className="mt-4"><ProductStatusTag status={p.status} /></p>
              </div>
              <div>
                <p className="font-display text-xl font-medium">{p.headline}</p>
                <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{p.summary} {p.statusNote}</p>
                <TextLink href={p.href} className="mt-2 text-accent">Explore {p.name}</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="surface" labelledBy="compare-heading">
        <SectionHead id="compare-heading" title="Which one fits?" />
        <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Product comparison">
          <table className="w-full min-w-[44rem] text-left">
            <thead className="border-b-2 border-ink"><tr><td className="w-40" />{financeProducts.map((p) => <th key={p.id} scope="col" className="py-3 pr-6 font-display text-lg font-semibold"><Link href={p.href} className="hover:text-accent">{p.name}</Link></th>)}</tr></thead>
            <tbody>{compare.map(([h, ...c]) => <tr key={h} className="border-b border-line align-top"><th scope="row" className="py-4 pr-6 font-medium">{h}</th>{c.map((x) => <td key={x} className="py-4 pr-6 text-muted">{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section labelledBy="wider-heading">
        <div className="grid gap-6 border-l-2 border-lavender pl-6 sm:pl-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 id="wider-heading" className="flex items-center gap-3 font-display text-2xl font-semibold"><Glyph id="oppuna" className="h-7 w-7" />Oppuna</h2>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">Outside finance, we also make {products.oppuna.name}: a wellness journal for Android. Its AI runs on the phone, so personal entries stay there. It is a separate consumer product and shares no data with our finance software.</p>
          </div>
          <div className="lg:text-right"><ButtonLink href="/oppuna/" variant="secondary">About Oppuna</ButtonLink></div>
        </div>
      </Section>
      <EnquiryBand title="Not sure where to begin?" body="Describe the problem. We’ll tell you which product fits, or that none of them does." />
    </>
  );
}
