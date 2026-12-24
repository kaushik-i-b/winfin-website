import { StatusPill } from "@/components/ui";

/** Illustrative Vaani call. Fictional customer and loan; EMI is 8,00,000 over 36 months at 14%. */
const turns: { who: "Vaani" | "Customer"; text: string; gloss?: string; note?: string }[] = [
  {
    who: "Vaani",
    text: "Namaste, main Vaani hoon, ek AI voice assistant. Kya abhi baat kar sakte hain?",
    gloss: "Hello, I’m Vaani, an AI voice assistant. Is now a good time to talk?",
    note: "AI disclosure",
  },
  {
    who: "Customer",
    text: "Haan, mujhe aath lakh ka loan chahiye, three years ke liye.",
    gloss: "Yes, I need a loan of eight lakh, for three years.",
    note: "₹8,00,000 · 36 months",
  },
  {
    who: "Vaani",
    text: "14% ke hisaab se EMI lagbhag ₹27,342 hogi. Yeh sirf indicative hai, approval nahin.",
    gloss: "At 14%, the EMI would be about ₹27,342. This is only indicative, not an approval.",
    note: "EMI from calculator",
  },
  {
    who: "Customer",
    text: "Theek hai, kal shaam ko kisi se baat karwa dijiye.",
    gloss: "Okay, have someone speak to me tomorrow evening.",
    note: "Callback booked",
  },
];

export function VaaniCall() {
  return (
    <figure aria-labelledby="vaani-call-caption" className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4 sm:px-7">
        <p className="font-semibold">Vaani · Loan enquiry call</p>
        <StatusPill tone="demo">Illustrative · fictional data</StatusPill>
      </div>
      <ol className="divide-y divide-line">
        {turns.map((t) => (
          <li key={t.text} className="grid gap-2 px-5 py-5 sm:grid-cols-[6rem_1fr_auto] sm:gap-6 sm:px-7">
            <p className={`text-sm font-semibold ${t.who === "Vaani" ? "text-accent" : "text-muted"}`}>{t.who}</p>
            <div>
              <p lang="hi-Latn" className="leading-relaxed">{t.text}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{t.gloss}</p>
            </div>
            <p className="font-mono text-xs text-subtle sm:pt-1 sm:text-right">{t.note}</p>
          </li>
        ))}
      </ol>
      <figcaption id="vaani-call-caption" className="border-t border-line px-5 py-4 text-sm text-subtle sm:px-7">
        A sample Hindi–English call. The small notes show what Vaani records at each step.
      </figcaption>
    </figure>
  );
}
