"use client";

import { useRef, useState } from "react";
import { conversations } from "@/lib/demo/vaani";
import { Glyph } from "../glyph";
import { Illustrative } from "../ui";

export function VaaniConversation() {
  const [lang, setLang] = useState(0);
  const [english, setEnglish] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);
  const c = conversations[lang];

  return (
    <div role="group" aria-label="Vaani walkthrough" className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-5">
        <p className="flex items-center gap-2.5 font-display font-semibold"><Glyph id="vaani" className="h-5 w-5" />Vaani loan conversation</p>
        <Illustrative>Simulated call, fictional customer and lender</Illustrative>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line px-4 py-3 sm:px-5">
        <div role="group" aria-label="Language" className="flex flex-wrap gap-1.5">
          {conversations.map((x, i) => (
            <button
              key={x.code}
              type="button"
              aria-pressed={i === lang}
              onClick={() => {
                setLang(i);
                listRef.current?.scrollTo({ top: 0 });
              }}
              className={`min-h-10 rounded-lg border px-3 text-sm font-medium transition-colors ${i === lang ? "border-teal bg-teal-soft text-teal" : "border-line-strong hover:border-teal"}`}
            >
              {x.name}
              {x.native !== x.name && <span lang={x.code} className="ml-1.5 font-normal max-sm:hidden">{x.native}</span>}
            </button>
          ))}
        </div>
        {c.code !== "en" && (
          <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={english} onChange={(e) => setEnglish(e.target.checked)} className="h-4 w-4 accent-[var(--color-teal)]" />
            Show English
          </label>
        )}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div ref={listRef} tabIndex={0} role="region" aria-label={`${c.name} transcript`} className="max-h-[30rem] overflow-y-auto lg:h-0 lg:max-h-none lg:min-h-full overscroll-contain p-4 outline-offset-[-3px] sm:p-6">
          <ol className="space-y-4">
            {c.turns.map((t, i) => (
              <li key={`${c.code}-${i}`} className={`max-w-[36rem] border-l-2 pl-4 ${t.who === "vaani" ? "border-teal" : "ml-6 border-line-strong sm:ml-14"}`}>
                <p className={`text-sm font-medium ${t.who === "vaani" ? "text-teal" : "text-muted"}`}>
                  {t.who === "vaani" ? "Vaani" : "Customer"}
                  {t.note && <span className="ml-2 font-normal text-subtle">{t.note}</span>}
                </p>
                <p lang={c.code} className="mt-0.5 leading-relaxed">{t.text}</p>
                {english && t.en && <p className="mt-0.5 text-[0.9rem] leading-relaxed text-muted">{t.en}</p>}
              </li>
            ))}
          </ol>
        </div>
        <aside aria-label="What Vaani recorded" className="border-t border-line bg-canvas p-4 sm:p-6 lg:border-l lg:border-t-0">
          <h3 className="font-display font-semibold">What your team receives</h3>
          <p className="mt-1 text-sm text-muted">{c.product}, {c.name}</p>
          <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
            {c.facts.map(([k, v, s]) => (
              <div key={k} className="py-2.5">
                <dt className="text-muted">{k}</dt>
                <dd className="flex items-baseline justify-between gap-3"><span className="font-medium">{v}</span><span className="text-xs text-subtle">{s}</span></dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-muted">A loan specialist picks up here. Vaani does not approve, price or promise a loan.</p>
        </aside>
      </div>
    </div>
  );
}
