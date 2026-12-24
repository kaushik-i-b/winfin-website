"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Glyph } from "./glyph";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { nav, type NavGroup } from "@/lib/nav";
import { demoHref } from "@/lib/site";

const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

const chevron = (
  <svg viewBox="0 0 10 10" aria-hidden="true" className="h-2.5 w-2.5 transition-transform group-aria-expanded:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1.5 3.5L5 7l3.5-3.5" /></svg>
);

export function SiteHeader() {
  const pathname = strip(usePathname());
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close everything when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(null);
    setMobile(false);
  }

  // Desktop menus: close on Escape (returning focus) and on outside press.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      headerRef.current?.querySelector<HTMLElement>('nav button[aria-expanded="true"]')?.focus();
      setMenu(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  // Mobile menu: lock scroll, keep focus inside, close on Escape or resize.
  useEffect(() => {
    if (!mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a, summary")].filter(
        (el): el is HTMLElement => !!el && el.getClientRects().length > 0,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1130 && setMobile(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobile]);

  const isCurrent = (href: string) => pathname === strip(href);
  const inGroup = (g: NavGroup) => (g.href ? isCurrent(g.href) : !!g.links?.some((l) => pathname.startsWith(strip(l.href))));
  const item = "group inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-[0.92rem] font-medium transition-colors xl:px-3";

  return (
    <header ref={headerRef} className="site sticky top-0 z-50 h-[var(--header-h)] border-b border-line bg-surface">
      <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden min-[1130px]:block">
          <ul className="flex items-center">
            {nav.map((g) => {
              const open = menu === g.label;
              const tone = inGroup(g) || open ? "text-accent" : "text-ink hover:text-accent";
              if (!g.links) {
                return (
                  <li key={g.label}>
                    <Link href={g.href!} aria-current={isCurrent(g.href!) ? "page" : undefined} className={`${item} ${tone}`}>{g.label}</Link>
                  </li>
                );
              }
              const rich = g.links.some((l) => l.note);
              return (
                <li
                  key={g.label}
                  className="relative"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) setMenu((m) => (m === g.label ? null : m));
                  }}
                >
                  <button type="button" aria-expanded={open} aria-controls={`menu-${g.label}`} onClick={() => setMenu(open ? null : g.label)} className={`${item} ${tone}`}>
                    {g.label}
                    {chevron}
                  </button>
                  <div
                    id={`menu-${g.label}`}
                    hidden={!open}
                    className={`absolute left-0 top-[calc(100%+0.8rem)] border border-line border-t-2 border-t-accent bg-surface shadow-panel ${rich ? "w-[23rem]" : "w-[17rem]"}`}
                  >
                    <ul className="py-2">
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={() => setMenu(null)} aria-current={isCurrent(l.href) ? "page" : undefined} className="flex gap-3.5 px-5 py-2.5 transition-colors hover:bg-accent-soft aria-[current=page]:bg-accent-soft">
                            {g.label === "Products" && (l.product ? <Glyph id={l.product} className="mt-0.5 h-5 w-5" /> : <span aria-hidden="true" className="w-5 shrink-0" />)}
                            <span>
                              <span className="block text-[0.95rem] font-medium text-ink">{l.label}</span>
                              {l.note && <span className="block text-sm text-muted">{l.note}</span>}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={demoHref} className="hidden h-10 items-center whitespace-nowrap rounded-lg bg-accent px-4 text-[0.92rem] font-medium text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex">
            Request a demo
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((v) => !v)}
            className="inline-flex h-10 items-center rounded-lg border border-line-strong px-3 text-[0.92rem] font-medium min-[1130px]:hidden"
          >
            {mobile ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} hidden={!mobile} className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain bg-surface min-[1130px]:hidden">
        <nav aria-label="Mobile" className="px-5 pb-12 pt-2 sm:px-8">
          {nav.map((g) =>
            g.links ? (
              <details key={g.label} name="mobile-nav" className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-display text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {g.label}
                  <svg viewBox="0 0 10 10" aria-hidden="true" className="h-3 w-3 text-subtle transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1.5 3.5L5 7l3.5-3.5" /></svg>
                </summary>
                <ul className="pb-4">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setMobile(false)} aria-current={isCurrent(l.href) ? "page" : undefined} className="flex min-h-11 items-center gap-3 text-muted aria-[current=page]:text-accent">
                        {l.product && <Glyph id={l.product} className="h-5 w-5" />}
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link key={g.label} href={g.href!} onClick={() => setMobile(false)} className="flex min-h-14 items-center border-b border-line font-display text-lg font-medium">{g.label}</Link>
            ),
          )}
          <Link href={demoHref} onClick={() => setMobile(false)} className="mt-6 flex min-h-12 items-center justify-center rounded-lg bg-accent font-medium text-on-accent">Request a demo</Link>
          <Link href="/contact/" onClick={() => setMobile(false)} className="mt-3 flex min-h-12 items-center justify-center rounded-lg border border-line-strong font-medium">Contact us</Link>
        </nav>
      </div>
    </header>
  );
}
