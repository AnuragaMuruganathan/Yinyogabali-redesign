"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies a value (account number, SWIFT…) so nobody has to retype it. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // Clipboard blocked (insecure context or permissions) — the value stays selectable.
        }
      }}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-earth/20 text-earth transition-colors hover:border-earth hover:bg-earth hover:text-cream"
    >
      {copied ? <Check className="size-4" strokeWidth={1.8} /> : <Copy className="size-4" strokeWidth={1.6} />}
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
