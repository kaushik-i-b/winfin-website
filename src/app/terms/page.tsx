import { LegalPage } from "@/components/legal-page";
import { inlineLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ title: "Terms of Use | Winfin Technologies", description: "Terms for using the Winfin Technologies website, its product information and its interactive demonstrations.", path: "/terms/" });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      path="/terms/"
      updated="24 December 2026"
      sections={[
        ["Using this site", <p key="a">These terms apply to winfintechnologies.com, which is run by {site.name} in India. Use of a Winfin product is covered by a separate agreement.</p>],
        ["Product information", <p key="b">Our products are at different stages. Status labels describe our understanding on the date shown, and plans can change. Nothing here is an offer, a commitment to deliver a feature, or a promise of performance.</p>],
        ["Demonstrations", <p key="c">Demonstrations use fictional people, lenders and figures. Loan amounts, rates and instalments in them are examples, not offers of credit.</p>],
        ["No professional advice", <p key="d">Content on this site is general information. It is not legal, regulatory, financial or credit advice.</p>],
        ["Our content", <p key="e">The Winfin name, marks, text and designs belong to {site.name} unless stated otherwise. You may share pages and brochures unchanged. Other companies’ names belong to them, and naming them does not imply a partnership.</p>],
        ["Acceptable use", <p key="f">Don’t try to disrupt the site, get around its security, or submit unlawful, harmful or confidential third-party information.</p>],
        ["Links and availability", <p key="g">We link to sites we don’t control and aren’t responsible for their content. We try to keep this site accurate and available, but can’t guarantee either.</p>],
        ["Governing law", <p key="h">These terms are governed by the laws of India. Questions can be sent to <a href={`mailto:${site.email}`} className={`${inlineLink} break-words`}>{site.email}</a>.</p>],
      ]}
    />
  );
}
