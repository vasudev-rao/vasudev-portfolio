import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { readingMinutes } from "./reading-time";

export const BLOG_CATEGORIES = [
  "Data Engineering", "Apache Spark", "Distributed Systems", "Cloud Architecture", "AI Infrastructure", "MLOps", "System Design", "Production Engineering",
] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface PostMeta { slug: string; title: string; seoTitle?: string; description: string; date: string; category: BlogCategory; tags: string[]; minutes: number }
export interface Post extends PostMeta { body: string }

const DIR = join(process.cwd(), "src", "content", "blog");

export function parsePost(slug: string, raw: string): Post {
  const { data, content } = matter(raw);
  const category = data.category as BlogCategory;
  if (!BLOG_CATEGORIES.includes(category)) throw new Error(`post '${slug}': unknown category '${String(data.category)}'`);
  for (const k of ["title", "description", "date"] as const) if (typeof data[k] !== "string" && !(data[k] instanceof Date)) throw new Error(`post '${slug}': missing '${k}'`);
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  if (Number.isNaN(Date.parse(date))) throw new Error(`post '${slug}': invalid date '${date}'`);
  return { slug, title: String(data.title), ...(typeof data.seoTitle === "string" ? { seoTitle: data.seoTitle } : {}), description: String(data.description), date, category, tags: Array.isArray(data.tags) ? data.tags.map(String) : [], minutes: readingMinutes(content), body: content };
}

export function getAllPosts(dir: string = DIR): Post[] {
  return readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => parsePost(f.replace(/\.mdx$/, ""), readFileSync(join(dir, f), "utf8"))).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string, dir: string = DIR): Post | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;           // blocks path traversal through the slug
  return getAllPosts(dir).find((p) => p.slug === slug);
}

/** Metadata without the body, safe to pass to client components. */
export function toMeta(p: Post): PostMeta {
  return { slug: p.slug, title: p.title, ...(p.seoTitle ? { seoTitle: p.seoTitle } : {}), description: p.description, date: p.date, category: p.category, tags: p.tags, minutes: p.minutes };
}

/** Related posts: shared tags or category score highest; ties go to the newest. Never includes the post itself. */
export function relatedPosts(slug: string, all: Post[], limit = 2): Post[] {
  const cur = all.find((p) => p.slug === slug);
  if (!cur) return [];
  return all
    .filter((p) => p.slug !== slug)
    .map((p) => ({ p, score: p.tags.filter((t) => cur.tags.includes(t)).length * 2 + (p.category === cur.category ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
    .slice(0, limit)
    .map((x) => x.p);
}

/** Neighbouring posts in newest-first order: `newer` is the previous index, `older` the next. */
export function adjacentPosts(slug: string, all: Post[]): { newer?: Post; older?: Post } {
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return { newer: all[i - 1], older: all[i + 1] };
}
