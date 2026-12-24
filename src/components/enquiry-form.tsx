"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { asText, industryFromParam, labels, limits, options, productFromParam, validate, type Errors, type Field, type Values } from "@/lib/enquiry";
import { mailto, site } from "@/lib/site";

/**
 * The site is static, so submissions go from the browser to a form service.
 * NEXT_PUBLIC_CONTACT_ENDPOINT must accept a JSON POST and answer 2xx, for
 * example a Formspree form URL. Without it the form prepares an email instead
 * and says so. It never reports a submission that did not happen.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";
/** People take longer than this to fill in the form. Most bots don't. */
const MIN_SECONDS = 4;

type Status = "idle" | "sending" | "sent" | "failed" | "email";

const empty: Values = { organisation: "", email: "", name: "", industry: "", product: "", scale: "", deployment: "", requirements: "" };

const inputCls = (bad: boolean) =>
  `block min-h-12 w-full rounded-lg border bg-surface px-3.5 text-ink transition-colors ${bad ? "border-risk" : "border-line-strong hover:border-subtle"}`;

export function EnquiryForm() {
  const params = useSearchParams();
  const [v, setV] = useState<Values>(() => ({ ...empty, product: productFromParam(params.get("product") ?? params.get("topic")), industry: industryFromParam(params.get("industry")) }));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [trap, setTrap] = useState("");
  const opened = useRef(0);
  const alertRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent" || status === "email" || status === "failed") alertRef.current?.focus();
  }, [status]);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const mail = mailto({ subject: `Demo request: ${v.product || "Winfin"}`, body: `${asText(v)}\n` });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }
    if (!ENDPOINT) return setStatus("email");
    // Likely automated. Say it wasn't sent, and leave a person a way through.
    if (trap || Date.now() - opened.current < MIN_SECONDS * 1000) return setStatus("failed");
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `Demo request: ${v.product}`, ...v }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(asText(v));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (status === "sent") {
    return (
      <div ref={alertRef} tabIndex={-1} role="status" className="border border-line-strong border-l-4 border-l-ok bg-surface p-6 outline-none sm:p-8">
        <h2 className="font-display text-xl font-semibold">Your request has been sent.</h2>
        <p className="mt-2 max-w-[56ch] leading-relaxed text-muted">We’ll reply to {v.email}. If you don’t hear from us, write to {site.email}.</p>
      </div>
    );
  }

  if (status === "email") {
    return (
      <div ref={alertRef} tabIndex={-1} role="status" className="border border-line-strong border-l-4 border-l-accent bg-surface p-6 outline-none sm:p-8">
        <h2 className="font-display text-xl font-semibold">One more step: send it by email.</h2>
        <p className="mt-2 max-w-[56ch] leading-relaxed text-muted">Nothing has been sent yet. Open the prepared email and press send, or copy the details and send them to {site.email}.</p>
        <pre className="mt-5 max-h-60 overflow-auto whitespace-pre-wrap border border-line bg-canvas p-4 font-mono text-[0.82rem] leading-relaxed" tabIndex={0}>{asText(v)}</pre>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a href={mail} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 font-medium text-on-accent hover:bg-accent-hover">Open in email app</a>
          <button type="button" onClick={copy} className="min-h-11 rounded-lg border border-line-strong px-5 font-medium hover:border-accent hover:text-accent">{copied ? "Copied" : "Copy details"}</button>
          <button type="button" onClick={() => setStatus("idle")} className="min-h-11 px-3 font-medium text-accent underline-offset-4 hover:underline">Edit</button>
        </div>
      </div>
    );
  }

  const list = (Object.keys(labels) as Field[]).filter((k) => errors[k]);
  const field = (k: Field, required: boolean, control: React.ReactNode, hint?: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="text-[0.95rem] font-medium">
        {labels[k]}{!required && <span className="font-normal text-subtle"> (optional)</span>}
      </label>
      {hint && <p id={`${id}-${k}-hint`} className="mt-0.5 text-sm text-muted">{hint}</p>}
      <div className="mt-1.5">{control}</div>
      {errors[k] && <p id={`${id}-${k}-error`} className="mt-1.5 text-sm font-medium text-risk">{errors[k]}</p>}
    </div>
  );
  const aria = (k: Field, hint = false) => ({
    id: `${id}-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    "aria-invalid": !!errors[k] || undefined,
    "aria-describedby": [hint && `${id}-${k}-hint`, errors[k] && `${id}-${k}-error`].filter(Boolean).join(" ") || undefined,
    className: inputCls(!!errors[k]),
  });
  const select = (k: keyof typeof options) =>
    field(
      k,
      true,
      <select {...aria(k)} required>
        <option value="">Choose one</option>
        {options[k].map((o) => <option key={o}>{o}</option>)}
      </select>,
    );

  return (
    <form noValidate onSubmit={submit} aria-busy={status === "sending"} className="border border-line-strong bg-surface p-5 sm:p-8">
      {list.length > 0 && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="mb-6 border-l-4 border-risk bg-risk-soft p-4 outline-none">
          <p className="font-medium text-risk">Please complete {list.length === 1 ? "one field" : `${list.length} fields`}.</p>
          <ul className="mt-1.5 space-y-1 text-sm">{list.map((k) => <li key={k}><a href={`#${id}-${k}`} className="underline underline-offset-4">{errors[k]}</a></li>)}</ul>
        </div>
      )}
      {status === "failed" && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="mb-6 border-l-4 border-risk bg-risk-soft p-4 outline-none">
          <p className="font-medium text-risk">Your request was not sent.</p>
          <p className="mt-1 text-sm">Try again in a few seconds, or <a href={mail} className="font-medium underline underline-offset-4">send it by email</a>.</p>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("organisation", true, <input {...aria("organisation")} required maxLength={limits.organisation} autoComplete="organization" />)}
        {field("email", true, <input {...aria("email")} required type="email" inputMode="email" maxLength={limits.email} autoComplete="email" />)}
        {select("industry")}
        {select("product")}
        {select("scale")}
        {select("deployment")}
      </div>
      <div className="mt-5 grid gap-5">
        {field("name", false, <input {...aria("name")} maxLength={limits.name} autoComplete="name" />)}
        {field(
          "requirements",
          false,
          <textarea {...aria("requirements", true)} rows={4} maxLength={limits.requirements} className={`${inputCls(false)} min-h-28 py-3`} />,
          "Please don’t include borrower or customer details.",
        )}
      </div>
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden [clip-path:inset(50%)]">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" name="company_website" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        We use these details to answer your enquiry and nothing else. See the <Link href="/privacy/" className="font-medium text-accent underline underline-offset-4">privacy policy</Link>.
        {!ENDPOINT && " The next step prepares an email for you to send."}
      </p>
      <button type="submit" disabled={status === "sending"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-6 font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending" : ENDPOINT ? "Send request" : "Continue"}
      </button>
    </form>
  );
}
