import Link from "next/link";

/**
 * Winfin mark: a W drawn as three ledger bars, the last one rising.
 * The same slanted bar is the basis of the product glyphs in glyph.tsx.
 */
export function LogoMark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 34 28" aria-hidden="true" className={className}>
      <path d="M1 6h6.4l4.4 22H5.4z" fill={onDark ? "#fff" : "var(--color-ink)"} />
      <path d="M13.2 28h6.4l3-15h-6.4z" fill={onDark ? "#fff" : "var(--color-ink)"} />
      <path d="M21 28h6.4L33.2 0h-6.4z" fill={onDark ? "var(--color-accent-on-navy)" : "var(--color-accent)"} />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" aria-label="Winfin Technologies, home" className="inline-flex shrink-0 items-center gap-3 text-ink">
      <LogoMark className="h-6 w-auto" />
      <span className="font-display text-[1.1rem] font-semibold leading-none">
        Winfin <span className="font-medium text-muted max-[380px]:sr-only">Technologies</span>
      </span>
    </Link>
  );
}
