import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/enquiry-form";
import { Section, PageHeader, inlineLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { mailto, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Winfin Technologies | Demos, Pilots and Partnerships",
  description: "Contact Winfin Technologies about a demonstration, pilot, integration or partnership. Email, phone and enquiry form for financial institutions.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={<Breadcrumbs items={[{ name: "Contact", path: "/contact/" }]} />}
        title="Contact us"
        lede={<p>For a demonstration, a pilot, an integration or a general question.</p>}
        aside={
          <dl className="space-y-4 border-l-2 border-line-strong pl-6">
            <div><dt className="text-sm text-muted">Email</dt><dd><a href={mailto({ subject: "Enquiry for Winfin Technologies" })} className={`${inlineLink} break-words`}>{site.email}</a></dd></div>
            <div><dt className="text-sm text-muted">Phone</dt><dd><a href={`tel:${site.phoneHref}`} className={inlineLink}>{site.phone}</a></dd></div>
            <div><dt className="text-sm text-muted">Based in</dt><dd>{site.location}</dd></div>
          </dl>
        }
      />
      <Section labelledBy="form-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 id="form-heading" className="font-display text-[1.75rem] font-medium leading-[1.2]">Send an enquiry</h2>
            <p className="mt-3 max-w-[42ch] leading-relaxed text-muted">Questions about the Oppuna app are welcome too. Choose “Not sure yet” as the product, or write to us by email.</p>
          </div>
          <Suspense fallback={<p className="border border-line-strong bg-surface p-8 text-muted">Loading the form. If it doesn’t appear, write to {site.email}.</p>}><EnquiryForm /></Suspense>
        </div>
      </Section>
    </>
  );
}
