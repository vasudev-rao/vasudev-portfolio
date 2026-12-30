"use client";

import { ArrowUpRight } from "lucide-react";

/** Large outlined circular CTA (inspired by the reference). Hover fills the circle from the centre. */
export function CircleButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="group relative flex h-32 w-32 items-center justify-center rounded-full border border-white/60 text-center transition-colors duration-500 hover:border-signal md:h-40 md:w-40" aria-label={label}>
      <span className="absolute inset-0 scale-0 rounded-full bg-signal transition-transform duration-500 ease-out group-hover:scale-100 motion-reduce:transition-none" aria-hidden />
      <span className="relative z-10 flex flex-col items-center gap-2 px-6 text-sm font-medium tracking-wide">
        {label}
        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden />
      </span>
    </a>
  );
}
