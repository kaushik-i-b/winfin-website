import { LegalPage } from "@/components/legal-page";
import { SmartLink, inlineLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { oppunaLinks, site } from "@/lib/site";

export const metadata = pageMetadata({ title: "Privacy Policy | Winfin Technologies", description: "What the Winfin Technologies website collects, why, who processes it and how to ask us to correct or delete it.", path: "/privacy/" });

const usesFormService = !!process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy/"
      updated="24 December 2026"
      sections={[
        ["What this covers", <p key="a">This policy covers winfintechnologies.com. A pilot or product contract has its own data terms. The Oppuna app has a separate <SmartLink href={oppunaLinks.privacy} className={inlineLink}>privacy policy</SmartLink>.</p>],
        ["Browsing the site", <><p>We don’t use advertising or analytics trackers, and we don’t set cookies. If you choose a light or dark theme, your browser remembers it on your own device.</p><p>The site is hosted on GitHub Pages. GitHub may record technical information such as your IP address to run and secure its service.</p></>],
        ["When you contact us", <><p>If you send an enquiry, we receive the details you enter: organisation, email address, industry, product, scale, deployment preference, and your name and requirements if you add them. We use them to answer you and to discuss a possible demonstration or pilot.</p><p>{usesFormService ? "The form is delivered to us by a third-party form service, which processes the details for that purpose." : "The form prepares an email on your device. We receive nothing until you send it."}</p><p>Please don’t send borrower, customer or account information through this site.</p></>],
        ["Demonstrations", <p key="d">The product demonstrations run in your browser with fictional data. What you select or type in them is not sent to us.</p>],
        ["Sharing and keeping", <p key="e">We don’t sell your details. We share them only with services that help us receive and answer messages, or where the law requires it. We keep enquiries for as long as we need them to deal with your request and any discussion that follows.</p>],
        ["Your choices", <p key="f">Write to <a href={`mailto:${site.email}`} className={`${inlineLink} break-words`}>{site.email}</a> to see, correct or delete the details you have sent us, or to raise a concern. We’ll post changes to this policy on this page.</p>],
      ]}
    />
  );
}
