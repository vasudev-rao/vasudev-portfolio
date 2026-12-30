import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BLOG_CATEGORIES, getAllPosts, getPost, parsePost } from "@/lib/blog";
import { readingMinutes } from "@/lib/reading-time";

const fm = (extra = "") => `---\ntitle: T\ndescription: D\ndate: 2026-01-02\ncategory: Data Engineering\ntags: [a, b]\n${extra}---\nbody words here\n`;

describe("reading time", () => {
  it("is at least one minute", () => { expect(readingMinutes("")).toBe(1); expect(readingMinutes("one two")).toBe(1); });
  it("scales at 220 words per minute", () => { expect(readingMinutes("word ".repeat(220))).toBe(1); expect(readingMinutes("word ".repeat(221))).toBe(2); });
  it("ignores fenced code", () => { expect(readingMinutes("```\n" + "x ".repeat(5000) + "\n```\nshort")).toBe(1); });
});

describe("post parsing", () => {
  it("parses valid front matter", () => {
    const p = parsePost("s", fm());
    expect(p).toMatchObject({ slug: "s", title: "T", date: "2026-01-02", category: "Data Engineering", tags: ["a", "b"] });
  });
  it("rejects an unknown category", () => { expect(() => parsePost("s", fm().replace("Data Engineering", "Gossip"))).toThrow(/unknown category/); });
  it("rejects a missing title", () => { expect(() => parsePost("s", fm().replace("title: T\n", ""))).toThrow(/title/); });
  it("rejects an invalid date", () => { expect(() => parsePost("s", fm().replace("2026-01-02", "not-a-date"))).toThrow(/invalid date/); });
});

describe("post loading", () => {
  it("sorts newest first and ignores non-mdx files", () => {
    const d = mkdtempSync(join(tmpdir(), "blog-"));
    writeFileSync(join(d, "old.mdx"), fm().replace("2026-01-02", "2025-01-01"));
    writeFileSync(join(d, "new.mdx"), fm());
    writeFileSync(join(d, "notes.txt"), "ignore me");
    expect(getAllPosts(d).map((p) => p.slug)).toEqual(["new", "old"]);
  });
  it("blocks path traversal through the slug", () => {
    expect(getPost("../../package")).toBeUndefined();
    expect(getPost("a/b")).toBeUndefined();
  });
  it("every shipped post parses, has a unique slug, a known category and tags", () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
    for (const p of posts) { expect(BLOG_CATEGORIES).toContain(p.category); expect(p.tags.length).toBeGreaterThan(0); expect(p.minutes).toBeGreaterThan(0); }
  });
});

import { adjacentPosts, relatedPosts, type Post } from "@/lib/blog";

describe("related and adjacent posts", () => {
  const mk = (slug: string, date: string, tags: string[], category: Post["category"] = "Data Engineering"): Post => ({ slug, title: slug, description: "d", date, category, tags, minutes: 1, body: "" });
  const all = [mk("c", "2026-03-01", ["kafka"]), mk("b", "2026-02-01", ["kafka", "spark"], "Apache Spark"), mk("a", "2026-01-01", ["delta"], "Apache Spark")];
  it("ranks shared tags first and excludes the post itself", () => {
    const r = relatedPosts("c", all, 2);
    expect(r.map((p) => p.slug)).toEqual(["b", "a"]);
    expect(r.some((p) => p.slug === "c")).toBe(false);
  });
  it("returns nothing for an unknown slug", () => { expect(relatedPosts("zzz", all)).toEqual([]); });
  it("finds newer and older neighbours", () => {
    expect(adjacentPosts("b", all).newer?.slug).toBe("c");
    expect(adjacentPosts("b", all).older?.slug).toBe("a");
    expect(adjacentPosts("c", all).newer).toBeUndefined();
    expect(adjacentPosts("a", all).older).toBeUndefined();
  });
});
