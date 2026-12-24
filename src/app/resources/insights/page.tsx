import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader, Section } from "@/components/ui";
import { insights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights on Recovery, Lending and Trustworthy AI | Winfin",
  description: "Short, practical articles from Winfin on recovery call review, AI in loan conversations and audit records for financial institutions.",
  path: "/resources/insights/",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "Insights", path: "/resources/insights/" }]} />} title="Insights" lede={<p>What we’re learning while building AI for lenders.</p>} />
      <Section>
        <h2 className="sr-only">Articles</h2>
        <ul className="border-t border-line-strong">
          {insights.map((a) => (
            <li key={a.slug} className="grid gap-x-14 gap-y-1 border-b border-line-strong py-8 lg:grid-cols-[12rem_1fr]">
              <p className="text-muted">{a.topic}</p>
              <div>
                <h3 className="font-display text-xl font-semibold sm:text-2xl"><Link href={`/resources/insights/${a.slug}/`} className="underline-offset-[6px] hover:text-accent hover:underline">{a.title}</Link></h3>
                <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{a.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
