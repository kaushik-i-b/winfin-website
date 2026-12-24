import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PageHeader, Section } from "@/components/ui";
import { companyFaqs, nexusFaqs, vaaniFaqs } from "@/lib/faqs";
import { pilotFaqs, saakshiFaqs } from "@/lib/saakshi";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions | Winfin Technologies",
  description: "Answers about Winfin, Saakshi recovery call review, Vaani voice agents and Winfin Nexus: availability, languages, data handling and human review.",
  path: "/resources/faqs/",
});

const groups = [
  { id: "company", title: "Winfin", items: companyFaqs },
  { id: "saakshi", title: "Saakshi", items: saakshiFaqs },
  { id: "pilots", title: "Saakshi pilots", items: pilotFaqs },
  { id: "vaani", title: "Vaani", items: vaaniFaqs },
  { id: "nexus", title: "Winfin Nexus", items: nexusFaqs },
];

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: groups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHeader breadcrumbs={<Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: "FAQs", path: "/resources/faqs/" }]} />} title="Frequently asked questions" />
      <Section>
        <div className="space-y-14">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="grid gap-5 lg:grid-cols-[16rem_1fr] lg:gap-14">
              <h2 id={`${g.id}-h`} className="font-display text-2xl font-medium">{g.title}</h2>
              <FaqList items={g.items} />
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
