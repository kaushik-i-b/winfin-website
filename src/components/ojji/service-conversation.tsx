"use client";

import { useRef, useState } from "react";
import { behaviours, serviceConversations, type BehaviourId } from "@/lib/ojji";
import { TabList, tabPanelProps } from "../tabs";
import { CapabilityTag, Illustrative } from "../ui";

/** A written example of a servicing call. Choosing a behaviour marks the lines that show it. */
export function ServiceConversation() {
  const [code, setCode] = useState<string>("kn");
  const [active, setActive] = useState<BehaviourId>("interruption");
  const [english, setEnglish] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);
  const c = serviceConversations.find((x) => x.code === code)!;
  const b = behaviours.find((x) => x.id === active)!;

  function choose(id: BehaviourId) {
    setActive(id);
    const box = scroller.current;
    const line = box?.querySelector<HTMLElement>(`[data-turn="${behaviours.find((x) => x.id === id)!.turns[0]}"]`);
    if (!box || !line) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: line.offsetTop - 24, behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <div role="group" aria-label="Payment status conversation" className="border border-line-strong bg-surface shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 pt-4 sm:px-6">
        <p className="font-display font-semibold">A customer has paid, but the reminders continue</p>
        <Illustrative>Illustrative conversation, not a live benchmark or production demonstration</Illustrative>
      </div>
      <div className="px-4 pt-2 sm:px-6">
        <TabList idBase="service" label="Conversation language" active={code} onChange={setCode} tabs={serviceConversations.map((x) => ({ id: x.code, label: x.name, native: x.native, lang: x.code }))} />
      </div>
      <div {...tabPanelProps("service", code)} className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[21rem_minmax(0,1fr)]">
        <div className="border-b border-line bg-canvas p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <h3 id="behaviours-label" className="font-display font-semibold">What to look for</h3>
          <div role="group" aria-labelledby="behaviours-label" className="mt-3 max-lg:flex max-lg:flex-wrap max-lg:gap-2 lg:border-t lg:border-line">
            {behaviours.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={x.id === active}
                onClick={() => choose(x.id)}
                className={`min-h-11 text-left text-[0.95rem] transition-colors max-lg:rounded-lg max-lg:border max-lg:px-3 lg:block lg:w-full lg:border-b lg:border-line lg:border-l-2 lg:py-2.5 lg:pl-3 ${x.id === active ? "font-medium text-teal max-lg:border-teal max-lg:bg-teal-soft lg:border-l-teal" : "hover:text-teal max-lg:border-line-strong lg:border-l-transparent"}`}
              >
                {x.title}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-5 lg:min-h-[12rem]">
            <div key={active} className="settle">
              <p className="leading-relaxed text-muted">{b.body}</p>
              <p className="mt-4"><CapabilityTag status={b.status} /></p>
              <p className="mt-1 text-sm text-muted">{b.today}.</p>
            </div>
          </div>
        </div>
        <div>
          <label className="flex min-h-12 cursor-pointer items-center gap-2 border-b border-line px-4 text-sm sm:px-6">
            <input type="checkbox" checked={english} onChange={(e) => setEnglish(e.target.checked)} className="h-4 w-4 accent-[var(--color-teal)]" />
            Show English translation
          </label>
          <div ref={scroller} tabIndex={0} role="region" aria-label={`Transcript, ${c.name}`} className="relative max-h-[34rem] overflow-y-auto outline-offset-[-3px]">
            <ol key={code} className="settle space-y-3 p-4 sm:p-6">
              {c.turns.map((t, i) => {
                const on = b.turns.includes(i);
                const mine = t.who === "ojji";
                return (
                  <li key={i} data-turn={i} className={`flex ${mine ? "" : "justify-end"}`}>
                    <div className={`max-w-[34rem] rounded-xl border px-4 py-3 transition-colors duration-200 max-sm:max-w-[92%] ${mine ? "rounded-bl-none bg-teal-soft" : "rounded-br-none bg-canvas"} ${on ? "border-teal" : mine ? "border-transparent" : "border-line"}`}>
                      <p className={`text-sm font-medium ${mine ? "text-teal" : "text-muted"}`}>
                        {mine ? "Ojji" : "Customer"}
                        {on && <span className="sr-only">, shows: {b.title}</span>}
                      </p>
                      <p lang={c.code} className="mt-0.5 leading-relaxed">
                        {t.text}
                        {t.cut && <span lang="en" className="ml-1.5 whitespace-nowrap text-sm text-muted">[interrupted]</span>}
                      </p>
                      {english && t.en !== t.text && <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">{t.en}{t.cut && " [interrupted]"}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
