import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, index, label, heading, children, className = "" }: { id: string; index: string; label: string; heading: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`relative scroll-mt-20 border-t border-grid py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider2 text-white/70"><span className="text-signal-soft">{index}</span><span aria-hidden className="h-px w-8 bg-grid" />{label}</p>
          <h2 id={`${id}-h`} className="mt-5 max-w-4xl text-[clamp(1.9rem,4vw,3.25rem)] font-light leading-[1.1] tracking-tight">{heading}</h2>
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`underline decoration-grid underline-offset-4 transition-colors hover:text-signal-soft hover:decoration-signal ${className}`}>{children}</a>;
}
