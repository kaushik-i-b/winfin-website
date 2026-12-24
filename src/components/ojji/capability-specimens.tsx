import type { SpecimenId } from "@/lib/ojji";

/** Small worked examples, one per capability. Text stays real text so it can be read aloud. */
const line = "stroke-line-strong";

const specimens: Record<SpecimenId, React.ReactNode> = {
  colloquial: (
    <dl className="w-full text-[1.0625rem]">
      <div className="flex justify-between gap-4 border-b border-line pb-2 text-muted"><dt className="text-sm">Written</dt><dd lang="kn">ಪರಿಶೀಲಿಸುತ್ತೇನೆ</dd></div>
      <div className="flex justify-between gap-4 pt-2"><dt className="text-sm text-muted">Spoken</dt><dd lang="kn" className="font-medium">check ಮಾಡ್ತೀನಿ</dd></div>
    </dl>
  ),
  switching: (
    <p className="text-[1.0625rem]" lang="hi">
      {([["सर,", "Hindi"], ["payment", "English"], ["हो गया आपका?", "Hindi"]] as const).map(([w, l], i) => (
        <span key={i} className="mr-2 inline-block">
          <span lang={l === "English" ? "en" : "hi"} className={`block border-b-2 pb-1 font-medium ${l === "English" ? "border-accent" : "border-teal"}`}>{w}</span>
          <span lang="en" className="block pt-1 text-xs text-muted">{l}</span>
        </span>
      ))}
    </p>
  ),
  context: <p className="leading-loose">{["EMI", "Foreclosure", "NACH mandate", "Bounce charge", "Lakh, crore"].map((t) => <span key={t} className="mr-4 inline-block border-b border-line-strong">{t}</span>)}</p>,
  accent: (
    <p className="leading-loose"><span className="block text-sm text-muted">One language, many ways to say it</span>{["Mysuru", "Hubballi", "Mangaluru", "Kalaburagi"].map((t) => <span key={t} className="mr-4 inline-block font-medium">{t}</span>)}</p>
  ),
  tone: <p className="leading-loose">{["Frustration", "Confusion", "Hesitation", "Satisfaction"].map((t, i) => <span key={t} className="mr-5 inline-flex items-center gap-2"><svg viewBox="0 0 22 12" aria-hidden="true" className="h-3 w-5 fill-none stroke-teal" strokeWidth="1.6"><path d={["M1 9 5 2l4 8 4-9 4 9 4-6", "M1 6q5-8 10 0t10-3", "M1 6h5m5 0h3m5 0h2", "M1 9q10-1 20-7"][i]} /></svg>{t}</span>)}</p>,
  turns: (
    <svg viewBox="0 0 280 72" role="img" aria-label="Timeline: Ojji is speaking, the customer starts to talk, Ojji stops, then replies once the customer finishes." className="h-auto w-full max-w-[20rem]">
      <g className="fill-muted text-[11px]"><text x="0" y="22">Ojji</text><text x="0" y="56">Customer</text></g>
      <path d="M62 36H280" className={line} />
      <rect x="62" y="11" width="72" height="14" className="fill-teal" /><rect x="134" y="11" width="34" height="14" className="fill-none stroke-teal" strokeDasharray="3 3" />
      <rect x="126" y="45" width="78" height="14" className="fill-ink" /><rect x="214" y="11" width="66" height="14" className="fill-teal" />
      <path d="M134 4v62" className="stroke-risk" strokeWidth="1.5" />
    </svg>
  ),
  prosody: (
    <svg viewBox="0 0 280 72" role="img" aria-label="A pitch line over the words “ek minute, check karte hain”, with a pause after “minute” and emphasis on “check”." className="h-auto w-full max-w-[20rem]">
      <path d="M4 34C22 18 44 14 66 30" className="fill-none stroke-teal" strokeWidth="2" /><path d="M112 30C128 6 146 6 160 22S220 36 262 36" className="fill-none stroke-teal" strokeWidth="2" />
      <path d="M80 34h18" className={line} strokeWidth="2" strokeDasharray="2 4" />
      <g className="fill-ink text-[15px]"><text x="2" y="62" lang="hi">एक मिनट</text><text x="112" y="62" className="font-semibold">check</text><text x="160" y="62" lang="hi">करते हैं</text></g>
    </svg>
  ),
  stack: (
    <div className="w-full border border-line-strong p-3">
      <p className="text-sm text-muted">Your environment</p>
      <ul className="mt-2 grid grid-cols-3 gap-px bg-line-strong text-center text-sm font-medium">{["Recognition", "Language", "Voice"].map((t) => <li key={t} className="bg-surface py-2">{t}</li>)}</ul>
    </div>
  ),
  retention: (
    <dl className="w-full text-[0.95rem]">
      {[["Recordings", "You set the period"], ["Transcripts", "You set the period"], ["Card numbers, OTPs", "Redacted"]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-line py-1.5 last:border-0"><dt className="text-muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
    </dl>
  ),
};

export function Specimen({ id }: { id: SpecimenId }) {
  return <div className="flex min-h-24 items-center">{specimens[id]}</div>;
}
