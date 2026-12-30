import { mulberry32 } from "./rng";

export type Tier = "desktop" | "tablet" | "mobile";
export interface Pt { x: number; z: number }

export const FLOOR_Y = -1.5;
/** Six technical nodes. Positions are on grid intersections so paths follow grid lines. */
export const techNodes: ReadonlyArray<Pt & { id: string; label: string; height: number }> = [
  { id: "ingest", label: "Data ingestion", x: 2, z: -5, height: 1.4 },
  { id: "process", label: "Data processing", x: 4, z: -12, height: 1.3 },
  { id: "storage", label: "Data storage", x: 8, z: -8, height: 1.0 },
  { id: "orchestrate", label: "Orchestration", x: 13, z: -16, height: 1.5 },
  { id: "cloud", label: "Cloud infrastructure", x: 6, z: -22, height: 1.6 },
  { id: "ai", label: "AI infrastructure", x: 1, z: -28, height: 1.5 },
];

/** Right-angle (grid-following) path between two points: along x first, then along z. */
export function manhattan(a: Pt, b: Pt): Pt[] {
  return [a, { x: b.x, z: a.z }, b];
}

/** Decorative floor nodes at grid intersections, deterministic per tier. */
export function floorNodes(tier: Tier): Pt[] {
  const rnd = mulberry32(20240229);
  const n = tier === "mobile" ? 10 : tier === "tablet" ? 18 : 26;
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) pts.push({ x: Math.round((rnd() - 0.5) * 36), z: -Math.round(rnd() * 56) + 2 });
  return pts;
}

/** Decorative geometric paths (pairs of floor nodes joined by grid-following segments). */
export function decorPaths(nodes: Pt[], count: number): Pt[][] {
  const rnd = mulberry32(7);
  const out: Pt[][] = [];
  for (let i = 0; i < count && nodes.length > 1; i++) {
    const a = nodes[Math.floor(rnd() * nodes.length)]!;
    const b = nodes[Math.floor(rnd() * nodes.length)]!;
    if (a !== b) out.push(manhattan(a, b));
  }
  return out;
}

export function tierForWidth(w: number): Tier {
  return w >= 1024 ? "desktop" : w >= 640 ? "tablet" : "mobile";
}
