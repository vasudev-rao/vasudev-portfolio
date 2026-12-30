"use client";

import { useState } from "react";
import { aiNodes } from "@/lib/content";

const edges: [string, string][] = [["feast", "mlflow"], ["mlflow", "fastapi"], ["fastapi", "k8s"], ["mlflow", "mlops"], ["mlops", "k8s"], ["k8s", "llm"], ["k8s", "gpu"], ["llm", "inference"], ["gpu", "inference"], ["inference", "monitoring"], ["fastapi", "monitoring"]];
const layout: Record<string, [number, number]> = { feast: [70, 70], mlflow: [200, 70], mlops: [200, 175], fastapi: [340, 70], k8s: [340, 175], llm: [490, 115], gpu: [490, 215], inference: [610, 165], monitoring: [610, 55] };

export function AiNetwork() {
  const [sel, setSel] = useState("k8s");
  const node = aiNodes.find((n) => n.id === sel) ?? aiNodes[0]!;
  return (
    <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <svg viewBox="0 0 680 260" className="w-full" role="group" aria-label="AI infrastructure network. Select a node for details.">
          {edges.map(([a, b]) => { const A = layout[a]!, B = layout[b]!; const on = a === sel || b === sel; return <line key={a + b} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={on ? "#0066FF" : "#3a3a3a"} /> ; })}
          {aiNodes.map((n) => {
            const [x, y] = layout[n.id]!; const on = n.id === sel; const hands = n.level === "hands-on";
            return (
              <g key={n.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${n.label}, ${hands ? "hands-on experience" : "currently exploring"}`} onClick={() => setSel(n.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(n.id); } }} className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-signal">
                <circle cx={x} cy={y} r={on ? 15 : 12} fill="#050505" stroke={on ? "#0066FF" : "#ffffff"} strokeDasharray={hands ? undefined : "3 3"} strokeWidth={on ? 2 : 1} />
                {hands && <circle cx={x} cy={y} r={5} fill={on ? "#0066FF" : "#ffffff"} />}
                <text x={x} y={y + 32} textAnchor="middle" fontSize="13" fill={on ? "#ffffff" : "#858585"} className="font-mono">{n.short}</text>
              </g>
            );
          })}
        </svg>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-mute">
          <li className="flex items-center gap-2"><svg width="16" height="16" aria-hidden><circle cx="8" cy="8" r="7" fill="none" stroke="#fff" /><circle cx="8" cy="8" r="3" fill="#fff" /></svg>Hands-on experience</li>
          <li className="flex items-center gap-2"><svg width="16" height="16" aria-hidden><circle cx="8" cy="8" r="7" fill="none" stroke="#fff" strokeDasharray="3 3" /></svg>Learning and exploring</li>
        </ul>
      </div>
      <div aria-live="polite" className="border-l border-grid pl-8">
        <p className="font-mono text-xs uppercase tracking-wider2 text-signal-soft">{node.level === "hands-on" ? "Hands-on" : "Exploring"}</p>
        <h3 className="mt-2 text-2xl font-light">{node.label}</h3>
        <p className="mt-4 text-white/85">{node.detail}</p>
      </div>
    </div>
  );
}
