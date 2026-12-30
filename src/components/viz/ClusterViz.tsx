"use client";

import { useMemo, useState } from "react";
import { availability, partitionFor, partitionStatus, replicasOf, servingNode } from "@/lib/cluster";
import { distributedExplain, distributedTopics } from "@/lib/content";

const NODES = 6, PARTITIONS = 12;

export function ClusterViz() {
  const [topic, setTopic] = useState<(typeof distributedTopics)[number]>("Replication");
  const [rf, setRf] = useState(2);
  const [failed, setFailed] = useState<ReadonlySet<number>>(new Set());
  const [key, setKey] = useState("order-1001");
  const state = useMemo(() => ({ nodes: NODES, partitions: PARTITIONS, replicationFactor: rf, failed }), [rf, failed]);
  const avail = availability(state);
  const part = partitionFor(key, PARTITIONS);
  const route = servingNode(part, state);
  const toggle = (i: number) => setFailed((f) => { const n = new Set(f); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const pos = (i: number) => ({ x: 160 + 110 * Math.cos((i / NODES) * 2 * Math.PI - Math.PI / 2), y: 150 + 110 * Math.sin((i / NODES) * 2 * Math.PI - Math.PI / 2) });
  const statuses = Array.from({ length: PARTITIONS }, (_, i) => partitionStatus(i, state));
  const counts = { healthy: 0, degraded: 0, "read-only": 0, unavailable: 0 };
  statuses.forEach((x) => { counts[x.health]++; });
  const keyReplicas = replicasOf(part, NODES, rf);
  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
      <ul className="border-t border-grid">
        {distributedTopics.map((t) => (
          <li key={t} className="border-b border-grid">
            <button type="button" aria-expanded={topic === t} onClick={() => setTopic(t)} className={`flex w-full items-center gap-3 py-3 text-left text-lg font-light transition-colors ${topic === t ? "text-white" : "text-mute hover:text-white"}`}>
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full border ${topic === t ? "border-signal bg-signal" : "border-white/50"}`} />{t}
            </button>
            {topic === t && <p className="pb-4 pl-6 text-sm text-white/80">{distributedExplain[t]}</p>}
          </li>
        ))}
      </ul>
      <div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <span className="font-mono text-xs uppercase tracking-wider2 text-mute">Replication factor</span>
          {[1, 2, 3].map((r) => <button key={r} type="button" aria-pressed={rf === r} onClick={() => setRf(r)} className={`h-9 w-9 rounded-full border text-sm ${rf === r ? "border-signal text-signal-soft" : "border-white/40 hover:border-white"}`}>{r}</button>)}
          <button type="button" onClick={() => setFailed(new Set())} className="ml-auto text-xs uppercase tracking-wider2 text-mute underline underline-offset-4 hover:text-white">Reset</button>
        </div>
        <svg viewBox="0 0 320 300" className="mx-auto mt-4 w-full max-w-md" role="group" aria-label="Six-node cluster. Select a node to fail or restore it.">
          {Array.from({ length: NODES }, (_, i) => Array.from({ length: NODES }, (_, j) => (j > i ? <line key={`${i}-${j}`} x1={pos(i).x} y1={pos(i).y} x2={pos(j).x} y2={pos(j).y} stroke="#252525" /> : null)))}
          {keyReplicas.slice(1).map((r) => <line key={`r${r}`} x1={pos(keyReplicas[0]!).x} y1={pos(keyReplicas[0]!).y} x2={pos(r).x} y2={pos(r).y} stroke="#858585" strokeDasharray="3 3" />)}
          {Array.from({ length: NODES }, (_, i) => {
            const { x, y } = pos(i), down = failed.has(i), serving = route === i;
            return (
              <g key={i} role="button" tabIndex={0} aria-pressed={down} aria-label={`Node ${i + 1}, ${down ? "failed" : "healthy"}`} onClick={() => toggle(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }} className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-signal">
                <circle cx={x} cy={y} r={20} fill="#050505" stroke={serving ? "#0066FF" : down ? "#858585" : "#ffffff"} strokeWidth={serving ? 2.5 : 1} strokeDasharray={down ? "3 3" : undefined} />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="13" fill={down ? "#858585" : "#ffffff"} className="font-mono">{down ? "✕" : `N${i + 1}`}</text>
              </g>
            );
          })}
        </svg>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div aria-live="polite">
            <p className="font-mono text-xs uppercase tracking-wider2 text-mute">Partitions available</p>
            <p className="mt-1 text-4xl font-light" data-testid="availability">{Math.round(avail * 100)}%</p>
            <p className="mt-1 text-xs text-mute">{failed.size} of {NODES} nodes down · {PARTITIONS} partitions · each stored on {Math.min(rf, NODES)} node(s)</p>
          </div>
          <div>
            <label htmlFor="route-key" className="font-mono text-xs uppercase tracking-wider2 text-mute">Route a key</label>
            <input id="route-key" value={key} onChange={(e) => setKey(e.target.value)} className="mt-2 w-full border-b border-grid bg-transparent py-1 font-mono text-sm outline-none focus:border-signal" />
            <p className="mt-2 text-sm text-white/85" data-testid="route">partition {part} → {route === null ? "unavailable (all replicas down)" : `served by N${route + 1}`} <span className="text-mute">(replicas {keyReplicas.map((r) => `N${r + 1}`).join(", ")})</span></p>
          </div>
        </div>
        <div className="mt-8" data-testid="partition-grid">
          <p className="font-mono text-xs uppercase tracking-wider2 text-white/70">Partition health (majority-quorum writes)</p>
          <ul className="mt-3 grid grid-cols-6 gap-2" aria-label="Health of each of 12 partitions">
            {statuses.map((x) => (
              <li key={x.partition} data-health={x.health} title={`Partition ${x.partition}: ${x.health}, ${x.live} of ${x.replicas.length} replicas up`}
                className={`flex h-10 items-center justify-center border font-mono text-xs ${x.health === "healthy" ? "border-white/60 text-white" : x.health === "degraded" ? "border-signal-soft text-signal-soft" : x.health === "read-only" ? "border-dashed border-white/60 text-white/80" : "border-dashed border-white/25 text-white/45 line-through"} ${x.partition === part ? "ring-1 ring-signal" : ""}`}>
                <span className="sr-only">Partition </span>{x.partition}<span className="sr-only">: {x.health}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-white/75" data-testid="health-summary">{counts.healthy} healthy · {counts.degraded} degraded (writes continue) · {counts["read-only"]} read-only (no write quorum) · {counts.unavailable} unavailable</p>
        </div>
        <p className="mt-6 text-sm text-white/65">An illustration of placement and failover, not a model of a specific database. It makes no performance claim.</p>
      </div>
    </div>
  );
}
