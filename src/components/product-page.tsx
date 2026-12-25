import { Breadcrumbs } from "./breadcrumbs";
import { Glyph } from "./glyph";
import { JsonLd } from "./json-ld";
import { ButtonLink, CapabilityTag, Ledger, PageHeader, ProductStatusTag, Section, SectionHead, SmartLink, StatusKey } from "./ui";
import { insights } from "@/lib/insights";
import type { Product } from "@/lib/products";
import type { CapabilityStatus } from "@/lib/status";
import { demoFor } from "@/lib/site";
import { absoluteUrl, orgId } from "@/lib/seo";

export function ProductHeader({ product, title, description, heading, lede, about, children }: { product: Product; title: string; description: string; heading?: React.ReactNode; lede?: React.ReactNode; about?: Record<string, unknown>; children?: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebPage",
          "@id": `${absoluteUrl(product.href)}#webpage`,
          url: absoluteUrl(product.href),
          name: title,
          description,
          publisher: { "@id": orgId },
          about: about ?? { "@type": "Thing", name: product.name, description: product.summary },
        }}
      />
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Products", path: "/products/" }, { name: product.name, path: product.href }]} />}
        title={heading ?? product.headline}
        lede={lede ?? <p>{product.summary}</p>}
        aside={
          <dl className="border-l-2 border-line-strong pl-6">
            <dt className="flex items-center gap-3 font-display text-xl font-semibold">
              <Glyph id={product.id} className="h-7 w-7" />
              {product.name}
            </dt>
            <dd className="mt-1 text-muted">{product.role}</dd>
            <dd className="mt-5"><ProductStatusTag status={product.status} /></dd>
            <dd className="mt-1 max-w-[38ch] text-[0.95rem] leading-relaxed text-muted">{product.statusNote}</dd>
          </dl>
        }
      >
        <ButtonLink href={demoFor(product.id)}>{product.status === "planned" ? `Discuss ${product.name}` : "Request a demo"}</ButtonLink>
        {children}
      </PageHeader>
    </>
  );
}

export function CapabilitySection({ product, title, children }: { product: Product; title: string; children: React.ReactNode }) {
  const used = (["built", "unverified", "partial", "pilot", "planned"] as CapabilityStatus[]).filter((s) => product.capabilities.some((c) => c.status === s));
  return (
    <Section id="capabilities" tone="surface" labelledBy="capabilities-heading">
      <SectionHead id="capabilities-heading" title={title}>{children}</SectionHead>
      <div className="mt-10">
        <Ledger rows={product.capabilities.map((c) => ({ term: c.title, detail: c.body, aside: <CapabilityTag status={c.status} /> }))} />
      </div>
      <div className="mt-8 max-w-4xl"><StatusKey show={used} /></div>
    </Section>
  );
}

/** Articles and pages on the same problem, so readers and search engines can follow the topic. */
export function RelatedReading({ product, links = [] }: { product: Product; links?: { href: string; label: string; note: string }[] }) {
  const items = [...insights.filter((a) => a.product === product.id).map((a) => ({ href: `/resources/insights/${a.slug}/`, label: a.title, note: a.description })), ...links];
  return (
    <Section id="reading" labelledBy="reading-heading">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 id="reading-heading" className="font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">Useful reading</h2>
        <ul className="border-t border-line">
          {items.map((x) => (
            <li key={x.href} className="border-b border-line py-5">
              <SmartLink href={x.href} className="font-display text-[1.0625rem] font-semibold underline-offset-4 hover:text-accent hover:underline">{x.label}</SmartLink>
              <p className="mt-1 max-w-[64ch] leading-relaxed text-muted">{x.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function EnquiryBand({ title, body, product, secondary = { href: "/contact/", label: "Contact us" } }: { title: string; body: string; product?: string; secondary?: { href: string; label: string } }) {
  return (
    <Section tone="navy" labelledBy="enquiry-heading" className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 id="enquiry-heading" className="max-w-[24ch] font-display text-[1.75rem] font-medium leading-[1.2] sm:text-[2.2rem]">{title}</h2>
        <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-relaxed text-on-navy">{body}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
        <ButtonLink href={product ? demoFor(product) : "/request-demo/"}>Request a demo</ButtonLink>
        <ButtonLink href={secondary.href} variant="onNavy">{secondary.label}</ButtonLink>
      </div>
    </Section>
  );
}
