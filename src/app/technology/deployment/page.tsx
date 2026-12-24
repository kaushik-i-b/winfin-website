import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryBand } from "@/components/product-page";
import { Ledger, PageHeader, Section, SectionHead } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Deployment Models: Cloud, Private Cloud, On-Premises | Winfin",
  description: "Where Winfin software can run: shared cloud, private cloud in an Indian region or your own servers, with the trade-offs and current status of each.",
  path: "/technology/deployment/",
});

const models = [
  { name: "Shared cloud", suits: "Demonstrations and pilots with synthetic or approved sample data", who: "Winfin operates it", status: "Planned as a service", limit: "Your data sits beside other organisations’ data, separated by software." },
  { name: "Private cloud", suits: "Institutions that need their own environment in a region they choose", who: "Shared, as agreed", status: "Documented for Vaani, not yet run for a customer", limit: "Hosting cost and access for support need to be agreed." },
  { name: "Your own servers", suits: "Policies that rule out external hosting", who: "Your team, with our support", status: "Partly possible for Vaani", limit: "Speech and language services are external today, so text or audio would leave your network. Self-hosted models are planned." },
];

export default function DeploymentPage() {
  return (
    <>
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Technology", path: "/technology/" }, { name: "Deployment", path: "/technology/deployment/" }]} />} title="Your data policy decides where it runs." lede={<p>We agree the hosting model before any customer data is shared. Each option has a cost, and we’d rather you saw it here first.</p>} />
      <Section labelledBy="models-heading">
        <h2 id="models-heading" className="sr-only">Deployment options</h2>
        <div className="grid gap-px border border-line-strong bg-line-strong lg:grid-cols-3">
          {models.map((m) => (
            <article key={m.name} className="bg-surface p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold">{m.name}</h3>
              <dl className="mt-5 space-y-4">
                {[["Suits", m.suits], ["Run by", m.who], ["Status", m.status], ["Trade-off", m.limit]].map(([k, v]) => <div key={k}><dt className="text-sm text-subtle">{k}</dt><dd className="mt-0.5 leading-relaxed">{v}</dd></div>)}
              </dl>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="surface" labelledBy="agree-heading">
        <SectionHead id="agree-heading" title="What we settle before go-live"><p>These decisions belong in writing, whichever model you choose.</p></SectionHead>
        <div className="mt-8"><Ledger rows={[
          { term: "Region and residency", detail: "Where the database, backups, logs and recordings are kept, and which providers process data elsewhere." },
          { term: "Access", detail: "Who at Winfin can reach the environment, how it is approved and how it is logged." },
          { term: "Keys and secrets", detail: "Who holds encryption keys and provider credentials, and how often they change." },
          { term: "Backups and recovery", detail: "How often data is backed up, and when recovery is tested." },
          { term: "Exit", detail: "How your data is exported and deleted if you stop." },
        ]} /></div>
      </Section>
      <EnquiryBand title="Check your hosting rules with us." body="Share the constraints from your security policy. We’ll say which option fits, or if none does yet." />
    </>
  );
}
