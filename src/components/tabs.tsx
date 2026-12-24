"use client";

import { useRef } from "react";

export type Tab = { id: string; label: string; native?: string; lang?: string };

/** Tab list with arrow-key, Home and End support. Pair with `tabPanelProps`. */
export function TabList({ tabs, active, onChange, label, idBase }: { tabs: Tab[]; active: string; onChange: (id: string) => void; label: string; idBase: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const to = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    onChange(tabs[to].id);
    refs.current[to]?.focus();
  }
  return (
    <div role="tablist" aria-label={label} className="flex gap-6 border-b border-line-strong sm:gap-8">
      {tabs.map((t, i) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={on}
            aria-controls={`${idBase}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`-mb-px min-h-12 border-b-2 font-display font-medium transition-colors ${on ? "border-teal text-teal" : "border-transparent text-muted hover:text-ink"}`}
          >
            {t.label}
            {t.native && t.native !== t.label && <span lang={t.lang} className="ml-2 font-normal max-sm:hidden">{t.native}</span>}
          </button>
        );
      })}
    </div>
  );
}

export const tabPanelProps = (idBase: string, active: string) => ({ role: "tabpanel", id: `${idBase}-panel`, "aria-labelledby": `${idBase}-tab-${active}` }) as const;
