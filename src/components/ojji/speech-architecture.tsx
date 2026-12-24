import type { CapabilityStatus } from "@/lib/status";
import { CapabilityTag } from "../ui";

type Node = { title: string; body: string; status?: CapabilityStatus; place: string; tone?: boolean; next?: "right" | "none" };

/**
 * Speech path. From 1180px it reads left to right, and tall boxes keep every
 * arrow straight where the path splits and rejoins. Below that it reads down,
 * with recognition and tone analysis side by side.
 */
const nodes: Node[] = [
  { title: "Customer voice", body: "Phone or browser audio", place: "col-span-2 wide:col-span-1 wide:row-span-2" },
  { title: "Voice activity detection", body: "Finds speech, pauses and interruptions", status: "built", place: "col-span-2 wide:col-span-1 wide:row-span-2" },
  { title: "Streaming speech recognition", body: "Speech to text, as it is spoken", status: "unverified", place: "wide:col-start-3 wide:row-start-1" },
  { title: "Contextual language intelligence", body: "Meaning, intent and banking terms", status: "built", place: "col-start-1 wide:col-start-4 wide:row-start-1" },
  { title: "Acoustic tone analysis", body: "Works on the audio itself, alongside recognition", status: "planned", tone: true, place: "col-start-2 row-start-3 row-span-2 wide:col-start-3 wide:col-span-2 wide:row-start-2 wide:row-span-1" },
  { title: "Conversation engine and banking tools", body: "Rules, calculators, lookups and a policy check", status: "built", place: "col-span-2 wide:col-span-1 wide:col-start-5 wide:row-start-1 wide:row-span-2" },
  { title: "Expressive streaming speech synthesis", body: "Rhythm, emphasis and pauses", status: "planned", place: "col-span-2 wide:col-span-1 wide:col-start-6 wide:row-start-1 wide:row-span-2" },
  { title: "Customer response", body: "Heard in the customer’s language", place: "col-span-2 wide:col-span-1 wide:col-start-7 wide:row-start-1 wide:row-span-2", next: "none" },
];

export function SpeechArchitecture() {
  return (
    <figure aria-labelledby="speech-caption">
      <ol className="grid grid-cols-2 gap-x-3 gap-y-6 wide:grid-cols-[0.8fr_1fr_1.1fr_1.1fr_1.15fr_1.1fr_0.85fr] wide:grid-rows-2 wide:gap-x-6 wide:gap-y-4">
        {nodes.map((n) => (
          <li key={n.title} className={`relative flex flex-col justify-center border-2 bg-surface p-3.5 ${n.tone ? "border-dashed border-teal" : n.status ? "border-ink" : "border-line-strong"} ${n.place}`}>
            <p className="font-display font-semibold leading-snug [overflow-wrap:anywhere] wide:text-[0.95rem]">{n.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{n.body}</p>
            {n.status && <p className="mt-2.5"><CapabilityTag status={n.status} /></p>}
            {n.next !== "none" && (
              <>
                <svg viewBox="0 0 24 10" aria-hidden="true" className="absolute -right-[26px] top-1/2 hidden h-2.5 w-6 -translate-y-1/2 fill-none stroke-subtle wide:block" strokeWidth="1.6"><path d="M2 5h18M16 1.5 20 5l-4 3.5" /></svg>
                <svg viewBox="0 0 10 24" aria-hidden="true" className="absolute -bottom-[26px] left-1/2 h-6 w-2.5 -translate-x-1/2 fill-none stroke-subtle wide:hidden" strokeWidth="1.6"><path d="M5 2v18M1.5 16 5 20l3.5-4" /></svg>
              </>
            )}
          </li>
        ))}
      </ol>
      <figcaption id="speech-caption" className="mt-6 max-w-[80ch] text-sm leading-relaxed text-muted">
        The target architecture. Tone analysis runs in parallel with recognition and feeds the conversation engine, so it adds a cue without holding up the words. Speech recognition and voice use external services today, and have not been tested on live calls.
      </figcaption>
    </figure>
  );
}
