"use client";

import { useState } from "react";
import { heard, styleExamples } from "@/lib/ojji";
import { TabList, tabPanelProps } from "../tabs";

/** Turns "[key words] and the rest" into text with the key words marked. */
function Marked({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? <mark key={i} className="bg-transparent text-inherit underline decoration-teal decoration-2 underline-offset-[6px]">{part.slice(1, -1)}</mark> : part,
  );
}

/** What a customer says beside what Ojji's engine takes from it, then how Ojji replies. */
export function LanguageExamples() {
  const [code, setCode] = useState<"kn" | "hi" | "en">("kn");
  const style = styleExamples.find((x) => x.code === code)!;
  return (
    <div className="border border-line-strong bg-surface shadow-panel">
      <div className="px-4 pt-3 sm:px-6">
        <TabList idBase="style" label="Language" active={code} onChange={(id) => setCode(id as typeof code)} tabs={styleExamples.map((x) => ({ id: x.code, label: x.name, native: x.native, lang: x.code }))} />
      </div>
      <div {...tabPanelProps("style", code)}>
        <div key={code} className="settle">
          <div aria-hidden="true" className="hidden grid-cols-[1.25fr_1fr] font-display font-semibold md:grid">
            <p className="px-6 pb-1 pt-6">The customer says</p>
            <p className="bg-teal-soft px-6 pb-1 pt-6 text-teal">Ojji understood</p>
          </div>
          <ul>
            {heard[code].map((h) => (
              <li key={h.say} className="grid border-b border-line md:grid-cols-[1.25fr_1fr]">
                <div className="px-4 py-5 sm:px-6">
                  <p className="mb-1 text-sm font-medium text-muted md:sr-only">The customer says</p>
                  <p lang={code} className="text-[1.1875rem] leading-[1.75] sm:text-[1.3125rem]"><Marked text={h.say} /></p>
                  {h.en && <p className="mt-1 leading-relaxed text-muted">{h.en}</p>}
                </div>
                <div className="bg-teal-soft px-4 py-5 sm:px-6">
                  <p className="mb-2 text-sm font-medium text-teal md:sr-only">Ojji understood</p>
                  <dl className="flex flex-wrap gap-x-10 gap-y-3">
                    {h.understood.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-sm text-muted">{k}</dt>
                        <dd className="font-display text-lg font-semibold leading-snug">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{h.why}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-4 py-6 sm:px-6">
            <h3 className="font-display text-lg font-semibold">And it answers the way they speak</h3>
            <div className="mt-4 space-y-5">
              {style.pairs.map((p) => (
                <dl key={p.ojji} className="grid gap-4 md:grid-cols-[1.25fr_1fr] md:gap-0">
                  <div className="md:pr-6">
                    <dt className="text-sm text-muted">Conventional voice AI</dt>
                    <dd lang={code} className="mt-1 leading-relaxed text-muted">{p.conventional}</dd>
                  </div>
                  <div className="md:px-6">
                    <dt className="text-sm font-medium text-teal">Ojji, as designed</dt>
                    <dd lang={code} className="mt-1 text-[1.0625rem] leading-relaxed">{p.ojji}</dd>
                  </div>
                </dl>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
