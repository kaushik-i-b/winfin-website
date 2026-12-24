"use client";

import { useState } from "react";
import { demoCalls, type DemoCall } from "@/lib/demo/saakshi";
import { Glyph } from "../glyph";
import { Illustrative } from "../ui";

type Decision = "confirmed" | "dismissed";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const bars = Array.from({ length: 72 }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.37) * 0.4) * 70));
const primary = "min-h-11 rounded-lg bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover";
const secondary = "min-h-11 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent";

export function SaakshiWorkbench() {
  const [index, setIndex] = useState(0);
  const [line, setLine] = useState(demoCalls[0].finding.line);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [report, setReport] = useState(false);
  const call = demoCalls[index];
  const decision = decisions[call.id];
  const reviewed = Object.keys(decisions).length;

  const open = (i: number) => {
    setIndex(i);
    setLine(demoCalls[i].finding.line);
    setReport(false);
  };
  const decide = (d: Decision) => setDecisions((all) => ({ ...all, [call.id]: d }));

  return (
    <div role="group" aria-label="Saakshi walkthrough" className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-5">
        <p className="flex items-center gap-2.5 font-display font-semibold"><Glyph id="saakshi" className="h-5 w-5" />Saakshi call review</p>
        <Illustrative>Illustrative, with fictional calls</Illustrative>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[13.5rem_minmax(0,1fr)]">
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <p className="px-4 pt-4 text-sm font-medium text-muted">Calls with a flag</p>
          <ul className="flex gap-2 overflow-x-auto p-4 pt-2.5 lg:block lg:space-y-1.5 lg:overflow-visible">
            {demoCalls.map((c, i) => {
              const on = i === index && !report;
              return (
                <li key={c.id} className="min-w-[10rem] lg:min-w-0">
                  <button type="button" aria-pressed={on} onClick={() => open(i)} className={`w-full border-l-2 px-3 py-2.5 text-left transition-colors ${on ? "border-accent bg-accent-soft" : "border-line hover:bg-canvas"}`}>
                    <span className="block font-mono text-[0.82rem]">{c.id}</span>
                    <span className="mt-0.5 block text-xs text-muted">{c.agent}, {c.placed}</span>
                    <span className={`mt-1 block text-xs font-medium ${decisions[c.id] ? "text-muted" : "text-warn"}`}>
                      {decisions[c.id] === "confirmed" ? "Confirmed" : decisions[c.id] === "dismissed" ? "Dismissed" : "Needs review"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="px-4 pb-4">
            <button type="button" aria-pressed={report} onClick={() => setReport(true)} className={`${secondary} w-full`}>Sample report ({reviewed} of {demoCalls.length})</button>
          </div>
        </div>

        {report ? (
          <Report decisions={decisions} onReset={() => { setDecisions({}); open(0); }} />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="min-w-0 p-4 sm:p-6">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
                {[["Call", call.id], ["Loan reference", call.loan], ["Language", call.languages], ["Placed", `${call.placed} local`]].map(([k, v]) => (
                  <div key={k}><dt className="text-xs text-subtle">{k}</dt><dd className="mt-0.5">{v}</dd></div>
                ))}
              </dl>
              <Waveform call={call} sec={call.lines[line].sec} />
              <h3 className="mt-5 font-sans text-sm font-medium text-muted">Transcript. Select a line to move the audio position.</h3>
              <ol className="mt-2 space-y-1">
                {call.lines.map((l, i) => {
                  const flagged = i === call.finding.line;
                  return (
                    <li key={l.sec}>
                      <button
                        type="button"
                        aria-pressed={i === line}
                        onClick={() => setLine(i)}
                        className={`grid w-full grid-cols-[2.9rem_1fr] gap-2 border-l-2 px-3 py-2.5 text-left text-[0.92rem] leading-snug transition-colors ${flagged ? "border-risk bg-risk-soft" : i === line ? "border-accent bg-accent-soft" : "border-transparent hover:bg-canvas"}`}
                      >
                        <span className={`font-mono text-xs leading-5 ${flagged ? "text-risk" : "text-subtle"}`}>{fmt(l.sec)}</span>
                        <span>
                          <span className="font-medium">{l.who}: </span>
                          <span lang={l.en ? "hi-Latn" : undefined}>{l.text}</span>
                          {l.en && <span className="mt-1 block text-[0.85rem] text-muted">{l.en}</span>}
                          {flagged && <span className="mt-1.5 block text-xs font-medium text-risk">Flag: {call.finding.title}</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <aside aria-label="Reviewer decision" className="border-t border-line bg-canvas p-4 sm:p-6 xl:border-l xl:border-t-0">
              <h3 className="font-display font-semibold">{call.finding.title}</h3>
              <p className="mt-1 font-mono text-xs text-subtle">at {fmt(call.lines[call.finding.line].sec)}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{call.finding.reason}</p>
              {call.outsideHours && <p className="mt-3 border-l-2 border-warn pl-3 text-sm text-warn">Also placed at {call.placed}, outside the example 08:00 to 19:00 window.</p>}
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button type="button" aria-pressed={decision === "confirmed"} onClick={() => decide("confirmed")} className={primary}>Confirm</button>
                <button type="button" aria-pressed={decision === "dismissed"} onClick={() => decide("dismissed")} className={secondary}>Dismiss</button>
              </div>
              <div role="status" className="mt-4 text-sm leading-relaxed">
                {decision ? (
                  <>
                    <p className="font-medium">{decision === "confirmed" ? "Confirmed" : "Dismissed"} by Reviewer A</p>
                    <p className="mt-1 text-muted">{call.hint}</p>
                  </>
                ) : (
                  <p className="font-medium text-warn">Waiting for a reviewer</p>
                )}
              </div>
              {decision && index < demoCalls.length - 1 && <button type="button" onClick={() => open(index + 1)} className={`${secondary} mt-4 w-full`}>Next call</button>}
              {decision && index === demoCalls.length - 1 && <button type="button" onClick={() => setReport(true)} className={`${secondary} mt-4 w-full`}>View sample report</button>}
            </aside>
          </div>
        )}
      </div>
      <p className="border-t border-line px-4 py-3 text-xs text-subtle sm:px-5">A flag is a prompt to check, never a finding of misconduct. There is no real audio here and nothing you do is saved.</p>
    </div>
  );
}

function Waveform({ call, sec }: { call: DemoCall; sec: number }) {
  const at = (s: number) => (s / call.duration) * 100;
  const flag = at(call.lines[call.finding.line].sec);
  return (
    <div className="mt-5 border border-line bg-canvas px-3 py-3" role="img" aria-label={`Audio position ${fmt(sec)} of ${fmt(call.duration)}`}>
      <div className="relative flex h-12 items-center gap-[2px]">
        {bars.map((h, i) => {
          const pos = (i / bars.length) * 100;
          return <span key={i} className={`flex-1 ${Math.abs(pos - flag - 1) < 2.6 ? "bg-risk" : pos < at(sec) ? "bg-accent" : "bg-line-strong"}`} style={{ height: `${h}%` }} />;
        })}
        <span className="absolute inset-y-[-4px] w-0.5 bg-ink transition-[left] duration-300" style={{ left: `${at(sec)}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-xs text-subtle"><span>{fmt(sec)}</span><span>{fmt(call.duration)}</span></div>
    </div>
  );
}

function Report({ decisions, onReset }: { decisions: Record<string, Decision>; onReset: () => void }) {
  const count = (d: Decision) => Object.values(decisions).filter((x) => x === d).length;
  const open = demoCalls.length - Object.keys(decisions).length;
  return (
    <div className="min-w-0 p-4 sm:p-6">
      <h3 className="font-display text-lg font-semibold">Sample findings report</h3>
      <p className="mt-1 text-sm text-muted">Built from the decisions you made in this demonstration.</p>
      <dl className="mt-5 grid grid-cols-3 border border-line text-center">
        {[["Confirmed", count("confirmed")], ["Dismissed", count("dismissed")], ["Open", open]].map(([k, v]) => (
          <div key={k} className="border-r border-line py-4 last:border-r-0"><dd className="font-mono text-2xl">{v}</dd><dt className="text-sm text-muted">{k}</dt></div>
        ))}
      </dl>
      <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Findings table">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="border-b border-line-strong text-muted"><tr>{["Call", "Flag", "Time", "Decision"].map((h) => <th key={h} scope="col" className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {demoCalls.map((c) => (
              <tr key={c.id} className="border-b border-line">
                <td className="py-3 pr-4 font-mono text-[0.82rem]">{c.id}</td>
                <td className="py-3 pr-4">{c.finding.title}</td>
                <td className="py-3 pr-4 font-mono text-[0.82rem]">{fmt(c.lines[c.finding.line].sec)}</td>
                <td className="py-3">{decisions[c.id] === "confirmed" ? "Confirmed, Reviewer A" : decisions[c.id] === "dismissed" ? "Dismissed, Reviewer A" : "Open"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" onClick={onReset} className={`${secondary} mt-5`}>Start again</button>
    </div>
  );
}
