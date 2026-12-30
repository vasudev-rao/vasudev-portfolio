import type { Metadata } from "next";
import Link from "next/link";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { BLOG_CATEGORIES, getAllPosts, toMeta } from "@/lib/blog";
import { breadcrumbLd, ld, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Engineering Blog", description: "Technical notes on data engineering, distributed systems and production engineering.", path: "/blog" });

export default function BlogIndex() {
  const posts = getAllPosts().map(toMeta);
  return (
    <main id="main" className="mx-auto max-w-5xl px-6 pb-24 pt-32 md:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbLd([["Home", "/"], ["Blog", "/blog"]])) }} />
      <Link href="/" className="font-mono text-xs uppercase tracking-wider2 text-mute hover:text-white">← VASUDEVRAO</Link>
      <h1 className="mt-8 text-4xl font-light md:text-6xl">Engineering Blog</h1>
      <div className="mt-12"><BlogExplorer posts={posts} categories={BLOG_CATEGORIES} /></div>
    </main>
  );
}
