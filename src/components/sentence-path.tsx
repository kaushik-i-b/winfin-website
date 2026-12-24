/** What happens to one AI sentence in Vaani before a customer hears it. Taken from the code. */
const stages: { title: string; body: string; kind: "input" | "fixed" | "model" | "gate" | "output" }[] = [
  { title: "Customer speaks", body: "Speech becomes text. OTPs, card numbers and ID numbers are redacted.", kind: "input" },
  { title: "Rules choose the step", body: "A fixed sequence decides what the call needs next.", kind: "fixed" },
  { title: "Calculators do the sums", body: "EMI and criteria come from code, not a model.", kind: "fixed" },
  { title: "Wording", body: "An approved template, or a language model for flexible phrasing.", kind: "model" },
  { title: "Policy check", body: "Every sentence is checked. A blocked one is replaced.", kind: "gate" },
  { title: "Customer hears it", body: "Each step is written to the audit record.", kind: "output" },
];

const tone = { input: "border-line-strong", fixed: "border-ink", model: "border-dashed border-accent", gate: "border-accent bg-accent text-on-accent", output: "border-line-strong" };

export function SentencePath() {
  return (
    <figure aria-labelledby="path-caption">
      <ol className="grid gap-2 sm:grid-cols-2 lg:-mr-5 lg:grid-cols-6 lg:gap-0">
        {stages.map((s, i) => (
          <li key={s.title} className="relative lg:pr-5">
            <div className={`h-full border-2 p-4 ${tone[s.kind]}`}>
              <p className="font-display font-semibold leading-snug">{s.title}</p>
              <p className={`mt-1.5 text-sm leading-relaxed ${s.kind === "gate" ? "" : "text-muted"}`}>{s.body}</p>
            </div>
            {i < stages.length - 1 && <svg viewBox="0 0 20 10" aria-hidden="true" className="absolute right-0 top-1/2 hidden h-2.5 w-5 -translate-y-1/2 text-subtle lg:block" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 5h16M13 1.5L17 5l-4 3.5" /></svg>}
          </li>
        ))}
      </ol>
      <figcaption id="path-caption" className="mt-4 text-sm text-muted">The dashed step is the only one that can involve a language model. This path is implemented in Vaani and covered by its tests.</figcaption>
    </figure>
  );
}
