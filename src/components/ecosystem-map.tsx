"use client";

import Link from "next/link";
import { useState } from "react";
import { Glyph } from "./glyph";
import { Arrow } from "./ui";
import { financeProducts, type ProductId } from "@/lib/products";

/**
 * How the three finance products sit between an institution's systems and its
 * people. Solid lines are built and demonstrated in simulation. Dashed lines
 * are pilot scope or planned. Change `edges` when a connection is confirmed.
 */
type FinanceId = Exclude<ProductId, "oppuna">;
type Edge = { to: number; built: boolean };

const systems = ["Telephony", "CRM", "Loan systems", "Accounting"];
const outcomes = ["Human review", "Follow-up", "Reports", "Audit record"];
const order: FinanceId[] = ["saakshi", "vaani", "nexus"];

const edges: Record<FinanceId, { in: Edge[]; out: Edge[]; caption: string }> = {
  saakshi: {
    in: [{ to: 0, built: false }],
    out: [{ to: 0, built: false }, { to: 2, built: false }, { to: 3, built: false }],
    caption: "Recorded calls in. Reviewed findings out, with the evidence attached.",
  },
  vaani: {
    in: [{ to: 0, built: false }, { to: 1, built: false }],
    out: [{ to: 0, built: true }, { to: 1, built: true }, { to: 2, built: true }, { to: 3, built: true }],
    caption: "Loan conversations in five languages. Every call ends in a report, an audit record and a next step for a person.",
  },
  nexus: {
    in: [{ to: 0, built: false }, { to: 1, built: false }, { to: 2, built: false }, { to: 3, built: false }],
    out: [{ to: 0, built: false }, { to: 1, built: false }, { to: 2, built: false }, { to: 3, built: false }],
    caption: "A planned layer over your current systems, for work that crosses departments.",
  },
};

const y4 = (i: number) => ((i + 0.5) / 4) * 100;
const y3 = (i: number) => ((i + 0.5) / 3) * 100;

function Lines({ active, side }: { active: FinanceId; side: "in" | "out" }) {
  const py = y3(order.indexOf(active));
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full">
      <g key={active} className="draw-line" fill="none" stroke="var(--color-accent-on-navy)">
        {edges[active][side].map((e) => {
          const [a, b] = side === "in" ? [y4(e.to), py] : [py, y4(e.to)];
          return (
            <path key={e.to} d={`M0 ${a}C50 ${a} 50 ${b} 100 ${b}`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray={e.built ? undefined : "4 4"} />
          );
        })}
      </g>
    </svg>
  );
}

function Nodes({ labels, on, title }: { labels: string[]; on: number[]; title: string }) {
  return (
    <ul aria-label={title} className="grid grid-rows-4">
      {labels.map((l, i) => (
        <li key={l} className="flex items-center">
          <span className={`flex min-h-11 w-full items-center border px-2 py-1.5 text-[0.78rem] leading-tight transition-colors sm:px-3.5 sm:text-sm ${on.includes(i) ? "border-accent-on-navy text-white" : "border-navy-line text-on-navy"}`}>
            {l}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function EcosystemMap() {
  const [active, setActive] = useState<FinanceId>("vaani");
  const product = financeProducts.find((p) => p.id === active)!;
  const e = edges[active];
  return (
    <figure className="border border-navy-line bg-navy-2" aria-label="How Winfin products connect systems and people">
      <div className="grid grid-cols-[1fr_1.7rem_1.12fr_1.7rem_1fr] px-3 pt-4 text-xs text-on-navy sm:grid-cols-[1fr_4rem_1.12fr_4rem_1fr] sm:px-6 sm:pt-5 sm:text-sm">
        <span>Your systems</span><span /><span>Winfin</span><span /><span>Your people</span>
      </div>
      <div className="grid h-[17rem] grid-cols-[1fr_1.7rem_1.12fr_1.7rem_1fr] px-3 sm:h-[19rem] sm:grid-cols-[1fr_4rem_1.12fr_4rem_1fr] sm:px-6">
        <Nodes title="Your systems" labels={systems} on={e.in.map((x) => x.to)} />
        <Lines active={active} side="in" />
        <div role="group" aria-label="Choose a product" className="grid grid-rows-3">
          {order.map((id) => {
            const p = financeProducts.find((x) => x.id === id)!;
            const on = id === active;
            return (
              <div key={id} className="flex items-center">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(id)}
                  className={`flex min-h-14 w-full items-center gap-2 border px-2 text-left font-display text-[0.85rem] font-semibold transition-colors sm:gap-3 sm:px-4 sm:text-base ${on ? "border-white bg-white text-[#101828]" : "border-[#5d7296] bg-navy text-white hover:border-white"}`}
                >
                  <span className={on ? "[&_svg]:text-[#2463eb]" : ""}><Glyph id={id} onDark className="h-5 w-5" /></span>
                  {p.name.replace("Winfin ", "")}
                </button>
              </div>
            );
          })}
        </div>
        <Lines active={active} side="out" />
        <Nodes title="Your people and records" labels={outcomes} on={e.out.map((x) => x.to)} />
      </div>
      <figcaption className="mt-4 border-t border-navy-line px-4 py-4 sm:px-6">
        <div aria-live="polite" className="min-h-[7.5rem] sm:min-h-[5.6rem]">
          <p className="leading-relaxed text-white">{e.caption}</p>
          <Link href={product.href} className="group mt-1 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-on-navy underline-offset-4 hover:underline">
            About {product.name} <Arrow />
          </Link>
        </div>
        <p className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-on-navy sm:text-[0.8rem]">
          <span className="inline-flex items-center gap-2"><svg aria-hidden="true" width="24" height="2"><path d="M0 1h24" stroke="var(--color-accent-on-navy)" strokeWidth="2" /></svg>Built, shown in simulation</span>
          <span className="inline-flex items-center gap-2"><svg aria-hidden="true" width="24" height="2"><path d="M0 1h24" stroke="var(--color-accent-on-navy)" strokeWidth="2" strokeDasharray="4 4" /></svg>Not live yet: untested, pilot scope or planned</span>
        </p>
      </figcaption>
    </figure>
  );
}
