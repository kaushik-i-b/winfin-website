import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/enquiry-form";
import { Container, inlineLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Demo | Winfin Technologies",
  description: "Request a demonstration or pilot discussion for Saakshi, Vaani or Winfin Nexus. For banks, NBFCs, credit cooperatives and collection agencies.",
  path: "/request-demo/",
});

const next = [
  ["We read your request", "And ask any questions we need to prepare."],
  ["You see the product", "A walkthrough with fictional data, including what isn’t built yet."],
  ["We agree whether to pilot", "Scope, data handling and success measures are written down first."],
];

export default function RequestDemoPage() {
  return (
    <Container className="pb-16 pt-6 sm:pb-24">
      <Breadcrumbs items={[{ name: "Request a demo", path: "/request-demo/" }]} />
      <div className="mt-9 grid gap-10 sm:mt-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[2.1rem] font-medium leading-[1.14] tracking-[-0.018em] sm:text-[2.75rem]">Request a demo</h1>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">Tell us about your institution and the work you want to improve.</p>
          <h2 className="mt-10 font-display text-lg font-semibold">What happens next</h2>
          <ol className="mt-4 space-y-5 border-l-2 border-line-strong pl-6">
            {next.map(([t, d]) => (
              <li key={t}><p className="font-medium">{t}</p><p className="mt-0.5 max-w-[42ch] text-muted">{d}</p></li>
            ))}
          </ol>
          <p className="mt-10 text-muted">
            Prefer to talk? Call <a href={`tel:${site.phoneHref}`} className={`${inlineLink} whitespace-nowrap`}>{site.phone}</a> or write to <a href={`mailto:${site.email}`} className={`${inlineLink} break-words`}>{site.email}</a>.
          </p>
        </div>
        <Suspense fallback={<p className="border border-line-strong bg-surface p-8 text-muted">Loading the form. If it doesn’t appear, write to {site.email}.</p>}>
          <EnquiryForm />
        </Suspense>
      </div>
    </Container>
  );
}
