"use client";

import { useEffect, useState } from "react";
import { pipeline } from "@/lib/content";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";

export function PipelineViz() {
  const [sel, setSel] = useState(pipeline[2]!.id);
  const reduce = usePrefersReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const [openDetail, setOpenDetail] = useState<string | null>(null);
  useEffect(() => setOpenDetail(null), [sel]);
  const stage = pipeline.find((p) => p.id === sel) ?? pipeline[0]!;
  const n = pipeline.length;
  const W = wide ? 1000 : 320, H = wide ? 150 : n * 74 + 20;
  const pos = (i: number) => (wide ? { x: 50 + i * ((W - 100) / (n - 1)), y: 50 } : { x: 40, y: 30 + i * 74 });
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="group" aria-label="Data pipeline. Select a stage to see its details.">
        {pipeline.slice(0, -1).map((p, i) => {
          const a = pos(i), b = pos(i + 1);
          const d = `M${a.x} ${a.y} L${b.x} ${b.y}`;
          return (
            <g key={p.id}>
              <path d={d} stroke="#3a3a3a" strokeWidth={1} fill="none" />
              {!reduce && (
                <circle r={3} fill="#0066FF"><animateMotion dur="2.4s" begin={`${(i * 0.35).toFixed(2)}s`} repeatCount="indefinite" path={d} /></circle>
              )}
            </g>
          );
        })}
        {pipeline.map((p, i) => {
          const { x, y } = pos(i);
          const on = p.id === sel;
          return (
            <g key={p.id} role="button" tabIndex={0} aria-pressed={on} aria-label={p.name} onClick={() => setSel(p.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(p.id); } }} className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-signal">
              <circle cx={x} cy={y} r={20} fill="#050505" stroke={on ? "#0066FF" : "#ffffff"} strokeWidth={on ? 2 : 1} />
              <circle cx={x} cy={y} r={on ? 8 : 4} fill={on ? "#0066FF" : "#ffffff"} />
              <text x={wide ? x : x + 36} y={wide ? y + 44 : y + 4} textAnchor={wide ? "middle" : "start"} fontSize="13" fill={on ? "#ffffff" : "#858585"} className="font-mono uppercase">{p.short}</text>
            </g>
          );
        })}
      </svg>
      <div aria-live="polite" className="mt-10 grid gap-x-12 gap-y-8 border-t border-grid pt-10 md:grid-cols-2">
        <div className="md:col-span-2"><h3 className="text-3xl font-light">{stage.name}</h3><p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-signal-soft">{stage.tech}</p></div>
        {([["Purpose", stage.purpose], ["Data flow", stage.flow], ["Engineering considerations", stage.engineering], ["Scalability", stage.scalability], ["Fault tolerance", stage.faultTolerance]] as const).map(([k, v]) => (
          <div key={k}><h4 className="font-mono text-xs uppercase tracking-wider2 text-mute">{k}</h4><p className="mt-2 text-white/85">{v}</p></div>
        ))}
        <div className="md:col-span-2">
          <h4 className="font-mono text-xs uppercase tracking-wider2 text-white/70">Technical details</h4>
          <ul className="mt-3 border-t border-grid" data-testid="stage-details">
            {stage.details.map((d) => {
              const on = openDetail === d.title;
              const id = `detail-${stage.id}-${d.title.replace(/\W+/g, "-").toLowerCase()}`;
              return (
                <li key={d.title} className="border-b border-grid">
                  <button type="button" aria-expanded={on} aria-controls={id} onClick={() => setOpenDetail(on ? null : d.title)} className="flex w-full items-center justify-between gap-4 py-3 text-left text-lg font-light transition-colors hover:text-signal-soft">
                    {d.title}<span aria-hidden className={`text-xl transition-transform ${on ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <p id={id} hidden={!on} className="pb-4 text-white/80">{d.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
