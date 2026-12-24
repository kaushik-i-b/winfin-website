"use client";

import { useState } from "react";
import { styleExamples } from "@/lib/ojji";
import { TabList, tabPanelProps } from "../tabs";

const bubble = "relative max-w-[32rem] rounded-xl px-5 py-4 text-[1.0625rem] leading-relaxed sm:text-[1.1875rem]";

/** The same line said two ways: textbook phrasing beside Ojji's intended style. */
export function StyleComparison() {
  const [code, setCode] = useState<string>("kn");
  const ex = styleExamples.find((x) => x.code === code)!;
  return (
    <div>
      <TabList idBase="style" label="Language" active={code} onChange={setCode} tabs={styleExamples.map((x) => ({ id: x.code, label: x.name, native: x.native, lang: x.code }))} />
      <div {...tabPanelProps("style", code)} className="pt-8">
        <div key={code} className="settle">
          <div aria-hidden="true" className="hidden grid-cols-2 gap-12 pb-4 font-display font-semibold md:grid">
            <p className="text-muted">Conventional voice AI</p>
            <p className="text-teal">Ojji, as designed</p>
          </div>
          <div className="space-y-10">
            {ex.pairs.map((p) => (
              <section key={p.intent + p.ojji} aria-label={p.intent}>
                <h3 className="mb-3 text-sm font-medium text-muted">{p.intent}</h3>
                <div className="grid gap-4 md:grid-cols-2 md:gap-12">
                  <div>
                    <p className="mb-1.5 text-sm font-medium text-muted md:sr-only">Conventional voice AI</p>
                    <blockquote lang={ex.code} className={`${bubble} rounded-bl-none border border-line-strong bg-canvas text-muted`}>{p.conventional}</blockquote>
                  </div>
                  <div className="max-md:pl-6">
                    <p className="mb-1.5 text-sm font-medium text-teal md:sr-only">Ojji, as designed</p>
                    <blockquote lang={ex.code} className={`${bubble} rounded-bl-none bg-teal-soft text-ink`}>{p.ojji}</blockquote>
                  </div>
                </div>
              </section>
            ))}
          </div>
          <p className="mt-8 max-w-[68ch] leading-relaxed text-muted">{ex.note}</p>
        </div>
      </div>
    </div>
  );
}
