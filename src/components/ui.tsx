import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { capabilityStatus, productStatus, type CapabilityStatus, type ProductStatus } from "@/lib/status";

/* ---------------------------------------------------------------- layout */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Tone = "canvas" | "surface" | "navy";
const tones: Record<Tone, string> = {
  canvas: "",
  surface: "border-y border-line bg-surface",
  navy: "on-navy border-y border-navy-line bg-navy text-white",
};

export function Section({
  id,
  tone = "canvas",
  labelledBy,
  children,
  className = "",
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} ${tone !== "canvas" ? "-mt-px" : ""}`}>
      <Container className={`py-14 sm:py-20 ${className}`}>{children}</Container>
    </section>
  );
}

export const h2Class = "font-display text-[1.75rem] font-medium leading-[1.2] tracking-[-0.012em] sm:text-[2.2rem]";
export const h3Class = "font-display text-lg font-semibold leading-snug";

/** Section heading with its lede set beside it on wide screens. */
export function SectionHead({
  id,
  title,
  children,
  onDark = false,
}: {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
  onDark?: boolean;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <h2 id={id} className={h2Class}>{title}</h2>
      {children && (
        <div className={`max-w-[62ch] text-[1.0625rem] leading-relaxed lg:pt-1.5 ${onDark ? "text-on-navy" : "text-muted"}`}>{children}</div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- buttons */

type Variant = "primary" | "secondary" | "onNavy" | "lavender";
const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-medium transition-colors duration-150";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line-strong bg-surface text-ink hover:border-accent hover:text-accent",
  onNavy: "border border-[#5d7296] text-white hover:border-white",
  lavender: "bg-lavender text-on-lavender hover:bg-lavender-hover",
};

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
      {external ? <path d="M5 11L11 5M6 5h5v5" /> : <path d="M3 8h9M9 4.5L12.5 8 9 11.5" />}
    </svg>
  );
}

type AnchorProps = { href: string; children: ReactNode; className?: string } & Omit<ComponentProps<"a">, "href">;

/** One link component for internal, external and mail links. */
export function SmartLink({ href, children, ...rest }: AnchorProps) {
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (/^(mailto|tel):/.test(href)) return <a href={href} {...rest}>{children}</a>;
  return <Link href={href} {...rest}>{children}</Link>;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  arrow = false,
  children,
  ...rest
}: AnchorProps & { variant?: Variant; arrow?: boolean }) {
  return (
    <SmartLink {...rest} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {arrow && <Arrow external={/^https?:/.test(rest.href)} />}
    </SmartLink>
  );
}

export function TextLink({ className = "text-accent", children, ...rest }: AnchorProps) {
  return (
    <SmartLink {...rest} className={`group inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline ${className}`}>
      {children}
      <Arrow external={/^https?:/.test(rest.href)} />
    </SmartLink>
  );
}

export const inlineLink = "font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";

/* ---------------------------------------------------------------- status */

/** Solid square: exists. Half: exists but unproven, or scoped. Outline: not built. */
function Marker({ level }: { level: "full" | "half" | "none" }) {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" className="h-2.5 w-2.5 shrink-0">
      <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {level !== "none" && <rect x="1" y="1" width={level === "full" ? 8 : 4} height="8" fill="currentColor" />}
    </svg>
  );
}

const capLevel: Record<CapabilityStatus, "full" | "half" | "none"> = { built: "full", unverified: "half", partial: "half", pilot: "half", planned: "none" };

export function CapabilityTag({ status, onDark = false }: { status: CapabilityStatus; onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${onDark ? "text-on-navy" : status === "planned" ? "text-subtle" : "text-ink"}`}>
      <Marker level={capLevel[status]} />
      {capabilityStatus[status].label}
    </span>
  );
}

export function ProductStatusTag({ status, onDark = false }: { status: ProductStatus; onDark?: boolean }) {
  const level = status === "available" ? "full" : status === "development" ? "half" : "none";
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${onDark ? "text-on-navy" : "text-ink"}`}>
      <Marker level={level} />
      {productStatus[status]}
    </span>
  );
}

export { Marker };

export function StatusKey({ show }: { show: CapabilityStatus[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
      {show.map((s) => (
        <div key={s}>
          <dt><CapabilityTag status={s} /></dt>
          <dd className="mt-1 leading-relaxed text-muted">{capabilityStatus[s].note}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Label shown on every interface built with invented data. */
export function Illustrative({ children = "Illustrative, with fictional data" }: { children?: ReactNode }) {
  return <span className="inline-flex items-center rounded-sm bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn">{children}</span>;
}

/* ----------------------------------------------------------------- lists */

/** Term and description rows separated by hairlines. */
export function Ledger({ rows, onDark = false }: { rows: { term: ReactNode; detail: ReactNode; aside?: ReactNode }[]; onDark?: boolean }) {
  const line = onDark ? "border-navy-line" : "border-line";
  return (
    <dl className={`border-t ${line}`}>
      {rows.map((r, i) => (
        <div key={i} className={`grid gap-x-10 gap-y-1.5 border-b py-5 ${line} ${r.aside ? "md:grid-cols-[minmax(0,17rem)_1fr_13rem]" : "md:grid-cols-[minmax(0,17rem)_1fr]"}`}>
          <dt className="font-display font-semibold">{r.term}</dt>
          <dd className={`max-w-[68ch] leading-relaxed ${onDark ? "text-on-navy" : "text-muted"}`}>{r.detail}</dd>
          {r.aside && <dd className="md:text-right">{r.aside}</dd>}
        </div>
      ))}
    </dl>
  );
}

/* ---------------------------------------------------------- page headers */

export function PageHeader({
  title,
  lede,
  breadcrumbs,
  children,
  aside,
}: {
  title: ReactNode;
  lede?: ReactNode;
  breadcrumbs?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="border-b border-line bg-surface">
      <Container className="pb-12 pt-6 sm:pb-16">
        {breadcrumbs}
        <div className={`mt-9 grid gap-10 sm:mt-12 ${aside ? "lg:grid-cols-[1.45fr_1fr] lg:gap-16" : ""}`}>
          <div>
            <h1 className="max-w-[20ch] font-display text-[2.1rem] font-medium leading-[1.14] tracking-[-0.018em] sm:text-[3rem]">{title}</h1>
            {lede && <div className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{lede}</div>}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {aside && <div className="self-end">{aside}</div>}
        </div>
      </Container>
    </div>
  );
}
