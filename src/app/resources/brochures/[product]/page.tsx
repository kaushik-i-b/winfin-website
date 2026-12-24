import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Glyph } from "@/components/glyph";
import { LogoMark } from "@/components/logo";
import { PrintButton } from "@/components/print-button";
import { CapabilityTag, Container, ProductStatusTag } from "@/components/ui";
import { financeProducts } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ product: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => financeProducts.map((p) => ({ product: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await params;
  const p = financeProducts.find((x) => x.id === product);
  if (!p) notFound();
  return pageMetadata({ title: `${p.name} Brochure | Winfin Technologies`, description: `A printable summary of ${p.name} from Winfin Technologies: what it does, who it is for and the current status of each capability.`, path: `/resources/brochures/${p.id}/` });
}

export default async function BrochurePage({ params }: Props) {
  const { product } = await params;
  const p = financeProducts.find((x) => x.id === product);
  if (!p) notFound();
  return (
    <Container className="pb-20 pt-6 print:max-w-none print:p-0">
      <div className="no-print">
        <Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Brochures", path: "/resources/brochures/" }, { name: p.name, path: `/resources/brochures/${p.id}/` }]} />
        <div className="mt-8"><PrintButton /></div>
      </div>
      <article className="mt-8 max-w-[52rem] border border-line-strong bg-surface p-6 sm:p-12 print:m-0 print:max-w-none print:border-0 print:p-0">
        <p className="flex items-center gap-3 border-b-2 border-ink pb-4 font-display font-semibold"><LogoMark className="h-5 w-auto" />{site.name}</p>
        <p className="mt-8 flex items-center gap-2.5 font-display text-lg font-semibold print:mt-5"><Glyph id={p.id} />{p.name}</p>
        <h1 className="mt-2 max-w-[22ch] font-display text-[2rem] font-medium leading-[1.15] sm:text-[2.5rem] print:text-[19pt]">{p.headline}</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted print:mt-2 print:text-[10pt]">{p.summary}</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-4 print:mt-2"><ProductStatusTag status={p.status} /><span className="text-muted">{p.statusNote}</span></p>
        <h2 className="mt-8 border-b border-line-strong pb-2 font-display text-lg font-semibold print:mt-5">What it covers</h2>
        <dl>
          {p.capabilities.map((c) => (
            <div key={c.title} className="grid gap-x-6 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[1fr_11.5rem] print:grid-cols-[1fr_11.5rem] print:break-inside-avoid print:py-1">
              <dt className="font-medium">{c.title}</dt>
              <dd className="sm:row-span-2 print:row-span-2"><CapabilityTag status={c.status} /></dd>
              <dd className="text-[0.95rem] text-muted print:text-[9.5pt]">{c.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-muted print:mt-3 print:text-[8.5pt]">People make every decision that affects a customer. {p.name} does not certify compliance, and no regulator has approved or endorsed it.</p>
        <p className="mt-6 border-t border-line-strong pt-4 text-[0.95rem] print:mt-3 print:pt-2 print:text-[9pt]"><span className="font-medium">Request a demo:</span> {site.email}, {site.phone}, winfintechnologies.com</p>
      </article>
    </Container>
  );
}
