import { site } from "./site";

export interface RepoInfo { name: string; url: string; description: string | null; language: string | null; topics: string[]; pushedAt: string; homepage: string | null }
export type RepoResult = { ok: true; repos: RepoInfo[] } | { ok: false; reason: string };

interface ApiRepo { name?: unknown; html_url?: unknown; description?: unknown; language?: unknown; topics?: unknown; pushed_at?: unknown; homepage?: unknown; fork?: unknown; archived?: unknown; private?: unknown }

const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);

/** Validates the GitHub API payload and keeps only public, non-fork, non-archived repositories on github.com. Newest push first. Pure, so it is unit-tested. */
export function mapRepos(payload: unknown, limit = 8): RepoInfo[] {
  if (!Array.isArray(payload)) return [];
  const out: RepoInfo[] = [];
  for (const r of payload as ApiRepo[]) {
    if (!r || typeof r !== "object" || r.fork === true || r.archived === true || r.private === true) continue;
    const name = str(r.name), url = str(r.html_url), pushed = str(r.pushed_at);
    if (!name || !url || !pushed || !/^https:\/\/github\.com\//.test(url)) continue;
    const homepage = str(r.homepage);
    out.push({ name, url, description: str(r.description), language: str(r.language), topics: Array.isArray(r.topics) ? r.topics.filter((t): t is string => typeof t === "string").slice(0, 5) : [], pushedAt: pushed, homepage: homepage && /^https:\/\//.test(homepage) ? homepage : null });
  }
  return out.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt)).slice(0, limit);
}

/** Fetched at build time and revalidated hourly. Never throws: a failure returns a reason and the page renders a fallback. */
export async function fetchRepos(): Promise<RepoResult> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "vasudevarao-portfolio" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;   // optional, server-side only, raises the rate limit
    const res = await fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100&type=owner&sort=pushed`, { headers, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ok: false, reason: `GitHub API responded ${res.status}` };
    return { ok: true, repos: mapRepos(await res.json()) };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "request failed" };
  }
}
