"use client";

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="min-h-11 rounded-lg bg-accent px-5 font-medium text-on-accent hover:bg-accent-hover">Print or save as PDF</button>;
}
