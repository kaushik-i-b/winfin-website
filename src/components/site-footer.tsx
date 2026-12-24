import Link from "next/link";
import { LogoMark } from "./logo";
import { Container } from "./ui";
import { nav } from "@/lib/nav";
import { mailto, site } from "@/lib/site";

const group = (label: string) => nav.find((g) => g.label === label)?.links ?? [];
const link = "inline-flex min-h-8 items-center text-on-navy transition-colors hover:text-white";

export function SiteFooter() {
  const columns = [
    { title: "Products", links: [...group("Products").slice(0, 3), { href: "/oppuna/", label: "Oppuna" }, { href: "/products/", label: "All products" }] },
    { title: "Industries", links: group("Industries") },
    { title: "Technology", links: group("Technology") },
    {
      title: "Company",
      links: [
        { href: "/about/", label: "About Winfin" },
        { href: "/security/", label: "Security & Trust" },
        { href: "/resources/", label: "Resources" },
        { href: "/services/", label: "Implementation services" },
        { href: "/contact/", label: "Contact" },
      ],
    },
  ];
  return (
    <footer className="site on-navy bg-navy text-white">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_3fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 font-display text-lg font-semibold"><LogoMark className="h-6 w-auto" onDark />{site.name}</p>
            <p className="mt-4 max-w-[32ch] leading-relaxed text-on-navy">{site.tagline}</p>
            <ul className="mt-5 text-[0.95rem]">
              <li><a href={mailto({ subject: "Enquiry for Winfin Technologies" })} className={link}>{site.email}</a></li>
              <li><a href={`tel:${site.phoneHref}`} className={link}>{site.phone}</a></li>
              <li className="flex min-h-8 items-center text-on-navy">{site.location}</li>
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="text-[0.95rem] font-semibold">{c.title}</h2>
                <ul className="mt-2.5 text-[0.95rem]">
                  {c.links.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-navy-line pt-6 text-sm text-on-navy md:flex-row md:justify-between">
          <p>© 2026 {site.name}. Product demonstrations use fictional data.</p>
          <p className="flex gap-6">
            <Link href="/privacy/" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms/" className="hover:text-white">Terms of use</Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
