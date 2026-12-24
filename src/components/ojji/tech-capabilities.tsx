import { techGroups } from "@/lib/ojji";
import { CapabilityTag, h3Class } from "../ui";
import { Specimen } from "./capability-specimens";

export function TechCapabilities() {
  return (
    <div className="space-y-16 sm:space-y-20">
      {techGroups.map((g) => (
        <div key={g.title}>
          <div className="grid gap-2 border-t-2 border-ink pt-5 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <h3 className="font-display text-[1.375rem] font-medium leading-snug">{g.title}</h3>
            <p className="max-w-[62ch] leading-relaxed text-muted">{g.body}</p>
          </div>
          <ul className={`mt-4 grid gap-x-12 md:grid-cols-2 ${g.items.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {g.items.map((c) => (
              <li key={c.id} className="flex flex-col border-b border-line py-7">
                <Specimen id={c.id} />
                <h4 className={`mt-5 ${h3Class}`}>{c.title}</h4>
                <p className="mt-1.5 max-w-[52ch] leading-relaxed text-muted">{c.body}</p>
                <p className="mt-4"><CapabilityTag status={c.status} /></p>
                <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-muted">{c.today}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
