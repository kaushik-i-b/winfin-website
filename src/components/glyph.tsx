import type { ProductId } from "@/lib/products";

/** Product glyphs, all drawn from the slanted bar in the Winfin mark. */
const paths: Record<ProductId, React.ReactNode> = {
  // Lines of a transcript, one of them marked.
  saakshi: (
    <>
      <path d="M5 4h18l-1 4H4z" opacity=".35" />
      <path d="M3.5 10h14l-1 4h-14z" />
      <path d="M2 16h18l-1 4H1z" opacity=".35" />
    </>
  ),
  // A voice, as bars.
  vaani: (
    <>
      <path d="M3 9h3.4L5 15H1.6z" opacity=".5" />
      <path d="M8.4 4h3.4L8.2 20H4.8z" transform="translate(1.4)" />
      <path d="M14.6 7h3.4l-2.2 10h-3.4z" opacity=".7" transform="translate(.6)" />
      <path d="M20 10h3.4l-.9 4h-3.4z" opacity=".5" />
    </>
  ),
  // Modules, one switched on.
  nexus: (
    <>
      <path d="M4.5 4h8l-1.6 7h-8z" />
      <path d="M14.5 4h8l-1.6 7h-8z" opacity=".35" />
      <path d="M2.4 13h8l-1.6 7h-8z" opacity=".35" />
      <path d="M12.4 13h8l-1.6 7h-8z" opacity=".35" />
    </>
  ),
  oppuna: (
    <>
      <circle cx="12" cy="12" r="9" opacity=".3" />
      <circle cx="12" cy="12" r="4.5" />
    </>
  ),
};

const colour: Record<ProductId, [light: string, dark: string]> = {
  saakshi: ["text-accent", "text-accent-on-navy"],
  vaani: ["text-teal", "text-teal-on-navy"],
  nexus: ["text-ink", "text-white"],
  oppuna: ["text-lavender", "text-lavender"],
};

export function Glyph({ id, className = "h-6 w-6", onDark = false }: { id: ProductId; className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={`shrink-0 ${colour[id][onDark ? 1 : 0]} ${className}`}>
      {paths[id]}
    </svg>
  );
}
