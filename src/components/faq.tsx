export type Faq = { q: string; a: string };

/** Accessible FAQ list using native disclosure widgets. Answers are in the initial HTML. */
export function FaqList({ items, level = 3 }: { items: Faq[]; level?: 2 | 3 }) {
  const H = `h${level}` as "h2" | "h3";
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <H className="font-display text-[1.0625rem] font-semibold">{f.q}</H>
            <svg viewBox="0 0 12 12" aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 text-accent transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 1v10M1 6h10" /></svg>
          </summary>
          <p className="max-w-[68ch] pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
