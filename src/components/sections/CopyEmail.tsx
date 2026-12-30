"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a href={`mailto:${email}`} className="text-2xl font-light underline decoration-grid underline-offset-8 transition-colors hover:text-signal-soft hover:decoration-signal md:text-5xl">{email}</a>
      <button type="button" aria-label="Copy email address" onClick={async () => { try { await navigator.clipboard.writeText(email); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard unavailable: mailto link still works */ } }}
        className="inline-flex items-center gap-2 border border-grid px-4 py-2 text-xs uppercase tracking-wider2 transition-colors hover:border-signal">
        {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}<span aria-live="polite">{done ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
