import type { Metadata } from "next";
import { ButtonLink, Container, TextLink } from "@/components/ui";

export const metadata: Metadata = { title: { absolute: "Page not found | Winfin Technologies" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <h1 className="font-display text-[2.1rem] font-medium leading-[1.14] sm:text-[3rem]">We can’t find that page.</h1>
      <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">The address may have changed. These links cover most of the site.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/">Go to the homepage</ButtonLink><ButtonLink href="/products/" variant="secondary">See our products</ButtonLink></div>
      <ul className="mt-8 flex flex-wrap gap-x-8"><li><TextLink href="/industries/">Industries</TextLink></li><li><TextLink href="/resources/">Resources</TextLink></li><li><TextLink href="/contact/">Contact</TextLink></li></ul>
    </Container>
  );
}
