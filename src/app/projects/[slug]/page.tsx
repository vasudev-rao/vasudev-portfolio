import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects, statusMeaning } from "@/lib/content";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { breadcrumbLd, ld, pageMeta } from "@/lib/seo";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FlowDiagram } from "@/components/ui/FlowDiagram";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.summary, path: `/projects/${p.slug}`, type: "article" });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="border-t border-grid py-10"><h2 className="font-mono text-xs uppercase tracking-wider2 text-white/70">{title}</h2><div className="mt-4 text-lg text-white/85">{children}</div></section>;
}
const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-3 pl-6">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length]!;
  const posts = getAllPosts().filter((x) => p.related.includes(x.slug));
  const ldProject = { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.summary, creator: { "@type": "Person", name: site.fullName }, url: `${site.url}/projects/${p.slug}` };
  return (
    <main id="main" className="mx-auto max-w-4xl px-6 pb-24 pt-32 md:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(ldProject) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbLd([["Home", "/"], ["Projects", "/#projects"], [p.title, `/projects/${p.slug}`]])) }} />
      <Link href="/#projects" className="font-mono text-xs uppercase tracking-wider2 text-white/70 hover:text-white">← All projects</Link>
      <header className="mt-8">
        <StatusBadge status={p.status} />
        <h1 className="mt-5 text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight tracking-tight">{p.title}</h1>
        <p className="mt-3 text-sm text-white/65">{statusMeaning[p.status]}</p>
        <p className="mt-6 max-w-3xl text-xl font-light text-white/90">{p.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="border border-grid px-3 py-1 text-sm text-white/85">{s}</li>)}</ul>
        {(p.repo || p.demo) && (
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal-soft">GitHub repository <ArrowUpRight className="h-4 w-4" aria-hidden /></a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal-soft">Live demo <ArrowUpRight className="h-4 w-4" aria-hidden /></a>}
          </div>
        )}
      </header>
      <div className="mt-12">
        <Block title="Problem">{p.problem}</Block>
        <Block title="Engineering challenges"><List items={p.challenges} /></Block>
        <Block title="Architecture"><FlowDiagram steps={p.diagram} /></Block>
        <Block title="Engineering decisions"><List items={p.decisions} /></Block>
        <Block title="Implementation"><List items={p.implementation} /></Block>
        <Block title="Verified results">
          {p.verified.length > 0 ? <List items={p.verified} /> : <p className="text-white/70">No measured results are published for this project, so none are claimed.</p>}
        </Block>
        <Block title="Limits and what is not claimed"><List items={p.limits} /></Block>
        {posts.length > 0 && (
          <Block title="Related reading"><ul className="space-y-3">{posts.map((x) => <li key={x.slug}><Link href={`/blog/${x.slug}`} className="underline decoration-grid underline-offset-4 hover:text-signal-soft">{x.title}</Link></li>)}</ul></Block>
        )}
      </div>
      <nav aria-label="Project navigation" className="mt-4 border-t border-grid pt-8">
        <Link href={`/projects/${next.slug}`} className="group block"><span className="font-mono text-xs uppercase tracking-wider2 text-white/70">Next project →</span><span className="mt-1 block text-2xl font-light group-hover:text-signal-soft">{next.title}</span></Link>
      </nav>
    </main>
  );
}
