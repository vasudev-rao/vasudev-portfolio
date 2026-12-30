import { describe, expect, it } from "vitest";
import { mapRepos } from "@/lib/github";

const repo = (o: Record<string, unknown>) => ({ name: "r", html_url: "https://github.com/vasudev-rao/r", description: "d", language: "Python", topics: ["spark"], pushed_at: "2026-01-01T00:00:00Z", fork: false, archived: false, private: false, homepage: "", ...o });

describe("mapRepos", () => {
  it("keeps public original repos, newest push first", () => {
    const r = mapRepos([repo({ name: "old", pushed_at: "2025-01-01T00:00:00Z" }), repo({ name: "new", pushed_at: "2026-06-01T00:00:00Z" })]);
    expect(r.map((x) => x.name)).toEqual(["new", "old"]);
  });
  it("drops forks, archived, private and non-github URLs", () => {
    expect(mapRepos([repo({ fork: true }), repo({ archived: true }), repo({ private: true }), repo({ html_url: "https://evil.example/x" })])).toEqual([]);
  });
  it("tolerates malformed payloads", () => {
    expect(mapRepos(null)).toEqual([]);
    expect(mapRepos({ message: "rate limited" })).toEqual([]);
    expect(mapRepos([null, 3, {}, { name: "x" }])).toEqual([]);
  });
  it("only keeps https homepages and null for empty descriptions", () => {
    const [a] = mapRepos([repo({ homepage: "javascript:alert(1)", description: "" })]);
    expect(a?.homepage).toBeNull();
    expect(a?.description).toBeNull();
  });
  it("respects the limit", () => {
    expect(mapRepos(Array.from({ length: 20 }, (_, i) => repo({ name: `r${i}`, pushed_at: `2026-01-${String(i + 1).padStart(2, "0")}T00:00:00Z` })), 5)).toHaveLength(5);
  });
});
