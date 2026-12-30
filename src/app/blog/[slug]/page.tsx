import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { adjacentPosts, getAllPosts, getPost, relatedPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { breadcrumbLd, ld, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return getAllPosts().map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, type: "article", publishedTime: post.date, tags: post.tags });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const all = getAllPosts();
  const { newer, older } = adjacentPosts(post.slug, all);
  const related = relatedPosts(post.slug, all);
  const ldPost = { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, author: { "@type": "Person", name: site.fullName }, mainEntityOfPage: `${site.url}/blog/${post.slug}`, url: `${site.url}/blog/${post.slug}`, image: `${site.url}/opengraph-image`, dateModified: post.date, keywords: post.tags.join(", "), articleSection: post.category, inLanguage: "en", publisher: { "@type": "Person", name: site.fullName } };
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(ldPost) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbLd([["Home", "/"], ["Blog", "/blog"], [post.title, `/blog/${post.slug}`]])) }} />
      <Link href="/blog" className="font-mono text-xs uppercase tracking-wider2 text-white/70 hover:text-white">← All articles</Link>
      <article className="mt-8">
        <p className="font-mono text-xs uppercase tracking-wider2 text-white/70">{post.date} · {post.category} · {post.minutes} min read</p>
        <h1 className="mt-4 text-3xl font-light leading-tight md:text-5xl">{post.title}</h1>
        <div className="prose-dark mt-8"><MDXRemote source={post.body} /></div>
        <p className="mt-12 flex flex-wrap gap-3 border-t border-grid pt-6">{post.tags.map((t) => <span key={t} className="font-mono text-xs text-white/70">#{t}</span>)}</p>
      </article>
      {(newer || older) && (
        <nav aria-label="Article navigation" className="mt-12 grid gap-4 border-t border-grid pt-8 sm:grid-cols-2">
          {older ? <Link href={`/blog/${older.slug}`} rel="prev" className="group block"><span className="font-mono text-xs uppercase tracking-wider2 text-white/70">← Older</span><span className="mt-1 block text-lg font-light group-hover:text-signal-soft">{older.title}</span></Link> : <span />}
          {newer ? <Link href={`/blog/${newer.slug}`} rel="next" className="group block sm:text-right"><span className="font-mono text-xs uppercase tracking-wider2 text-white/70">Newer →</span><span className="mt-1 block text-lg font-light group-hover:text-signal-soft">{newer.title}</span></Link> : <span />}
        </nav>
      )}
      {related.length > 0 && (
        <aside aria-labelledby="related-h" className="mt-12 border-t border-grid pt-8">
          <h2 id="related-h" className="font-mono text-xs uppercase tracking-wider2 text-white/70">Related reading</h2>
          <ul className="mt-4 space-y-4">{related.map((r) => <li key={r.slug}><Link href={`/blog/${r.slug}`} className="group block"><span className="text-xl font-light group-hover:text-signal-soft">{r.title}</span><span className="mt-1 block text-sm text-white/70">{r.category} · {r.minutes} min read</span></Link></li>)}</ul>
        </aside>
      )}
    </main>
  );
}
