import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FlowDiagram } from "@/components/ui/FlowDiagram";

export function Projects() {
  return (
    <Section id="projects" index="04" label="Projects" heading="Engineering Real-World Data Systems.">
      <ul className="border-t border-grid" data-testid="project-list">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-grid py-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[3rem_1.2fr_1fr] lg:gap-12">
              <span className="font-mono text-sm text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl font-light leading-tight md:text-4xl"><Link href={`/projects/${p.slug}`} className="transition-colors hover:text-signal-soft focus-visible:text-signal-soft">{p.title}</Link></h3>
                <p className="mt-4"><StatusBadge status={p.status} /></p>
                <p className="mt-5 max-w-xl text-lg font-light text-white/80">{p.summary}</p>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65">{p.stack.join(" · ")}</p>
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 text-white hover:text-signal-soft">Case study <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
                  {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal-soft">GitHub <ArrowUpRight className="h-4 w-4" aria-hidden /></a>}
                </p>
              </div>
              <div className="lg:pt-2"><FlowDiagram steps={p.diagram} /></div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
