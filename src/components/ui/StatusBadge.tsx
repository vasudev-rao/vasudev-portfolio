import type { ProjectStatus } from "@/lib/content";

const tone: Record<ProjectStatus, string> = {
  Completed: "border-signal-soft text-signal-soft",
  Prototype: "border-white/50 text-white/85",
  "Learning project": "border-white/50 text-white/85",
  "In development": "border-white/50 text-white/85",
  Paused: "border-dashed border-white/40 text-white/70",
  Planned: "border-dashed border-white/40 text-white/70",
};

export function StatusBadge({ status, className = "" }: { status: ProjectStatus; className?: string }) {
  return <span className={`inline-block whitespace-nowrap border px-3 py-1 font-mono text-xs uppercase tracking-wider2 ${tone[status]} ${className}`}>{status}</span>;
}
