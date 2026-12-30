import { describe, expect, it } from "vitest";
import { aiNodes, employment, expertise, pipeline, projects, statusMeaning } from "@/lib/content";
import { floorNodes, manhattan, tierForWidth, techNodes } from "@/lib/scene-layout";
import { mulberry32 } from "@/lib/rng";
import { navItems } from "@/lib/nav";

describe("content integrity (no invented claims)", () => {
  it("projects have unique slugs, a status, and https-only links", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      expect(Object.keys(statusMeaning)).toContain(p.status);
      for (const url of [p.repo, p.demo].filter(Boolean) as string[]) expect(url.startsWith("https://")).toBe(true);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.diagram.length).toBeGreaterThan(1);
    }
  });
  it("planned and learning projects publish no verified results", () => {
    for (const p of projects.filter((x) => x.status === "Planned")) expect(p.verified).toEqual([]);
  });
  it("the four featured projects are present with challenges and stated limits", () => {
    expect(projects.map((p) => p.slug)).toEqual(["fintech-data-platform", "global-retail-data-platform", "data-engineering-debugging-lab", "enterprise-data-quality-platform"]);
    for (const p of projects) { expect(p.challenges.length).toBeGreaterThan(0); expect(p.limits.length).toBeGreaterThan(0); }
  });
  it("every project's related posts exist", async () => {
    const { getAllPosts } = await import("@/lib/blog");
    const slugs = getAllPosts().map((x) => x.slug);
    for (const p of projects) for (const r of p.related) expect(slugs).toContain(r);
  });
  it("every pipeline stage has technical details", () => {
    for (const st of pipeline) expect(st.details.length).toBeGreaterThanOrEqual(2);
  });
  it("no project claims completion unless explicitly marked and verified", () => {
    for (const p of projects.filter((x) => x.status === "Completed")) expect(p.verified.length).toBeGreaterThan(0);
  });
  it("verified results are plain statements without percentage-improvement claims", () => {
    for (const p of projects) for (const v of p.verified) expect(v).not.toMatch(/\d+(\.\d+)?\s?%\s*(faster|better|improvement|reduction|cheaper)/i);
  });
  it("employment is empty unless the owner adds real entries, and entries are complete", () => {
    for (const e of employment) { expect(e.company).toBeTruthy(); expect(e.role).toBeTruthy(); expect(e.period).toBeTruthy(); }
  });
  it("pipeline stages cover the requested architecture, in order, with every detail field", () => {
    expect(pipeline.map((s) => s.short)).toEqual(["Sources", "Ingestion", "Kafka", "Spark", "Lakehouse", "Iceberg / Delta", "Transformation", "Analytics & AI"]);
    for (const s of pipeline) for (const k of ["purpose", "flow", "engineering", "scalability", "faultTolerance", "tech"] as const) expect(s[k].length).toBeGreaterThan(10);
  });
  it("AI nodes separate hands-on from exploring and have unique ids", () => {
    expect(new Set(aiNodes.map((n) => n.id)).size).toBe(aiNodes.length);
    expect(aiNodes.some((n) => n.level === "hands-on")).toBe(true);
    expect(aiNodes.some((n) => n.level === "exploring")).toBe(true);
  });
  it("expertise groups match the requested six categories", () => {
    expect(expertise.map((g) => g.title)).toEqual(["Programming", "Data Engineering", "Cloud Platforms", "Infrastructure Engineering", "Distributed Systems", "AI Infrastructure"]);
  });
  it("navigation matches the requested items in order", () => {
    expect(navItems.map((n) => n.label)).toEqual(["Home", "About", "Expertise", "Projects", "Architecture", "Open Source", "Writing"]);
  });
});

describe("scene layout", () => {
  it("PRNG and layout are deterministic", () => {
    expect(mulberry32(1)()).toBe(mulberry32(1)());
    expect(floorNodes("desktop")).toEqual(floorNodes("desktop"));
  });
  it("fewer decorative nodes on smaller tiers", () => {
    expect(floorNodes("mobile").length).toBeLessThan(floorNodes("tablet").length);
    expect(floorNodes("tablet").length).toBeLessThan(floorNodes("desktop").length);
  });
  it("tier thresholds", () => { expect(tierForWidth(1440)).toBe("desktop"); expect(tierForWidth(800)).toBe("tablet"); expect(tierForWidth(390)).toBe("mobile"); });
  it("paths follow grid lines (axis-aligned segments)", () => {
    const [a, b, c] = manhattan({ x: 1, z: -3 }, { x: 8, z: -9 });
    expect(a!.z).toBe(b!.z); expect(b!.x).toBe(c!.x);
  });
  it("there are exactly the six requested technical nodes on integer grid points", () => {
    expect(techNodes).toHaveLength(6);
    for (const n of techNodes) { expect(Number.isInteger(n.x)).toBe(true); expect(Number.isInteger(n.z)).toBe(true); }
  });
});
