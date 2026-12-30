"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";

export function BlogExplorer({ posts, categories }: { posts: PostMeta[]; categories: readonly string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "All" || p.category === cat) && (!needle || [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(needle)));
  }, [posts, q, cat]);
  return (
    <div>
      <label htmlFor="blog-search" className="sr-only">Search articles</label>
      <input id="blog-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="w-full border-b border-grid bg-transparent py-3 text-xl font-light outline-none placeholder:text-mute focus:border-signal" />
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`border px-3 py-1 font-mono text-xs uppercase tracking-wider2 transition-colors ${cat === c ? "border-signal text-signal-soft" : "border-grid text-mute hover:text-white"}`}>{c}</button>
        ))}
      </div>
      <p className="mt-8 font-mono text-xs uppercase tracking-wider2 text-mute" aria-live="polite" data-testid="result-count">{shown.length} article{shown.length === 1 ? "" : "s"}</p>
      <ul className="mt-2 border-t border-grid">
        {shown.map((p) => (
          <li key={p.slug} className="border-b border-grid">
            <Link href={`/blog/${p.slug}`} className="group block py-8">
              <p className="font-mono text-xs uppercase tracking-wider2 text-mute">{p.date} · {p.category} · {p.minutes} min read</p>
              <h2 className="mt-2 text-2xl font-light transition-colors group-hover:text-signal-soft md:text-4xl">{p.title}</h2>
              <p className="mt-2 max-w-2xl text-white/75">{p.description}</p>
              <p className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="text-xs text-mute">#{t}</span>)}</p>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-10 text-white/70">No articles match.</p>}
    </div>
  );
}
