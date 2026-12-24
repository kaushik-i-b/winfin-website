"use client";

import { useId, useState } from "react";
import { branches, findings, modules, type ModuleId } from "@/lib/demo/nexus";
import { Glyph } from "../glyph";
import { Illustrative } from "../ui";

const nameOf = (id: ModuleId) => modules.find((m) => m.id === id)!.name;

export function NexusExplorer() {
  const [view, setView] = useState<"modules" | "dashboard">("modules");
  return (
    <div role="group" aria-label="Winfin Nexus concept" className="overflow-hidden rounded-xl border border-line-strong bg-surface text-ink shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-5">
        <p className="flex items-center gap-2.5 font-display font-semibold"><Glyph id="nexus" className="h-5 w-5" />Winfin Nexus concept</p>
        <Illustrative>Design concept, not built. Fictional data</Illustrative>
      </div>
      <div role="group" aria-label="View" className="flex border-b border-line px-4 sm:px-5">
        {([["modules", "Modules"], ["dashboard", "Branch dashboard"]] as const).map(([k, l]) => (
          <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)} className={`-mb-px mr-6 min-h-12 border-b-2 text-sm font-medium transition-colors ${view === k ? "border-accent text-accent" : "border-transparent text-muted hover:text-ink"}`}>{l}</button>
        ))}
      </div>
      {view === "modules" ? <Modules /> : <Dashboard />}
    </div>
  );
}

function Modules() {
  const [active, setActive] = useState<ModuleId>("lending");
  const m = modules.find((x) => x.id === active)!;
  const usedBy = modules.filter((x) => x.needs.includes(active));
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.25fr_1fr]">
      <ul className="grid content-start gap-2 p-4 sm:grid-cols-2 sm:p-6">
        {modules.map((x) => {
          const on = x.id === active;
          const role = on ? "Selected" : m.needs.includes(x.id) ? "Feeds this module" : usedBy.includes(x) ? "Uses this module" : "Independent";
          const linked = role !== "Independent";
          return (
            <li key={x.id} className={x.id === "workflow" ? "sm:col-span-2" : ""}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(x.id)}
                className={`flex min-h-16 w-full flex-col justify-center border px-4 py-2.5 text-left transition-colors ${on ? "border-accent bg-accent text-on-accent" : linked ? "border-accent bg-accent-soft" : "border-line-strong hover:border-accent"}`}
              >
                <span className="font-display font-semibold">{x.name}</span>
                <span className={`text-xs ${on ? "" : "text-muted"}`}>{role}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="border-t border-line bg-canvas p-4 sm:p-6 lg:border-l lg:border-t-0">
        <h3 className="font-display text-lg font-semibold">{m.name}</h3>
        <ul className="mt-3 space-y-1.5 text-[0.95rem]">{m.scope.map((s) => <li key={s} className="border-l-2 border-line-strong pl-3">{s}</li>)}</ul>
        <dl className="mt-5 space-y-3 text-sm">
          <div><dt className="text-muted">Would work with</dt><dd className="font-medium">{m.needs.length ? m.needs.map(nameOf).join(", ") : "Every other module"}</dd></div>
          <div><dt className="text-muted">Would connect to your</dt><dd className="font-medium">{m.connects}</dd></div>
        </dl>
      </div>
    </div>
  );
}

function Dashboard() {
  const [state, setState] = useState<"open" | "approved" | "returned">("open");
  const id = useId();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.1fr_1fr]">
      <div className="p-4 sm:p-6">
        <h3 id={id} className="font-display font-semibold">Disbursement against target, this month</h3>
        <p className="mt-1 text-sm text-muted">₹ lakh. The line marks each branch’s target.</p>
        <ul aria-labelledby={id} className="mt-5 space-y-4">
          {branches.map((b) => {
            const low = b.actual / b.target < 0.9;
            return (
              <li key={b.name}>
                <div className="flex justify-between text-sm"><span className="font-medium">{b.name}</span><span className="font-mono text-[0.82rem]">{b.actual} of {b.target}{low ? ", below target" : ""}</span></div>
                <div className="relative mt-1.5 h-3 bg-line">
                  <span className={`absolute inset-y-0 left-0 ${low ? "bg-risk" : "bg-accent"}`} style={{ width: `${(b.actual / 130) * 100}%` }} />
                  <span className="absolute inset-y-[-3px] w-0.5 bg-ink" style={{ left: `${(b.target / 130) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-line bg-canvas p-4 sm:p-6 lg:border-l lg:border-t-0">
        <h3 className="font-display font-semibold">Branch B is behind. Why?</h3>
        <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
          {findings.map(([k, v]) => <div key={k} className="grid grid-cols-[5.2rem_1fr] gap-3 py-3"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="mt-4 text-sm leading-relaxed"><span className="font-medium">Drafted action:</span> assign the 14 leads today, and raise the verification delay with the vendor.</p>
        <div role="status" className="mt-4 text-sm font-medium">
          {state === "open" ? <span className="text-warn">Waiting for the branch manager</span> : state === "approved" ? "Approved by the branch manager. Two tasks would be created." : "Returned for changes. Nothing would happen."}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {state === "open" ? (
            <>
              <button type="button" onClick={() => setState("approved")} className="min-h-11 rounded-lg bg-accent px-4 text-sm font-medium text-on-accent hover:bg-accent-hover">Approve</button>
              <button type="button" onClick={() => setState("returned")} className="min-h-11 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium hover:border-accent hover:text-accent">Return</button>
            </>
          ) : (
            <button type="button" onClick={() => setState("open")} className="min-h-11 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium hover:border-accent hover:text-accent">Start again</button>
          )}
        </div>
      </div>
    </div>
  );
}
