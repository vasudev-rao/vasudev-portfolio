import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { employment, productionStack, profile, projects } from "@/lib/content";
import { getAllPosts } from "@/lib/blog";
import { fetchRepos } from "@/lib/github";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { PipelineViz } from "@/components/viz/PipelineViz";
import { ClusterViz } from "@/components/viz/ClusterViz";
import { AiNetwork } from "@/components/viz/AiNetwork";
import { CopyEmail } from "./CopyEmail";

export function Architecture() {
  return <Section id="architecture" index="05" label="Architecture" heading="Inside the Data Infrastructure."><PipelineViz /></Section>;
}

export function Distributed() {
  return <Section id="distributed" index="06" label="Distributed systems" heading="Systems that keep working when parts fail."><ClusterViz /></Section>;
}

export function AiInfra() {
  return <Section id="ai" index="07" label="AI infrastructure" heading="Infrastructure for the AI Era."><AiNetwork /></Section>;
}

export function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" heading="Experience">
      {employment.length > 0 ? (
        <ol className="space-y-14 border-l border-grid pl-8" data-testid="timeline">
          {employment.map((e) => (
            <li key={`${e.company}-${e.period}`} className="group relative">
              <span aria-hidden className="absolute -left-[39px] top-2 h-3 w-3 rounded-full border border-white bg-ink transition-colors group-hover:border-signal group-hover:bg-signal" />
              <p className="font-mono text-xs uppercase tracking-wider2 text-white/70">{e.period}</p>
              <h3 className="mt-1 text-2xl font-light md:text-3xl">{e.role}, {e.company}</h3>
              <h4 className="mt-5 font-mono text-xs uppercase tracking-wider2 text-white/70">Responsibilities</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-white/85">{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              {e.achievements.length > 0 && <><h4 className="mt-5 font-mono text-xs uppercase tracking-wider2 text-white/70">Verified contributions</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-white/85">{e.achievements.map((r) => <li key={r}>{r}</li>)}</ul></>}
            </li>
          ))}
        </ol>
      ) : (
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-wider2 text-white/70">Today</p>
            <p className="mt-2 text-3xl font-light">{profile.title}</p>
            <p className="mt-2 text-white/85">{profile.yearsExperience} building data platforms · {profile.location}</p>
            <p className="mt-6 max-w-md text-white/70">A dated role-by-role history is not published on this page. The resume carries it where available.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-wider2 text-white/70">Production stack</p>
            <ul className="mt-4 flex flex-wrap gap-2">{productionStack.map((t) => <li key={t} className="border border-grid px-3 py-1 text-sm transition-colors hover:border-signal hover:text-signal-soft">{t}</li>)}</ul>
          </Reveal>
        </div>
      )}
    </Section>
  );
}

export async function OpenSource() {
  const gh = await fetchRepos();
  const posts = getAllPosts();
  return (
    <Section id="open-source" index="08" label="Open source" heading="Engineering in the Open.">
      {site.github && (
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-xl font-light transition-colors hover:text-signal-soft"><GitHubIcon className="h-6 w-6" />GitHub profile<ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></a>
      )}
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider2 text-white/70">Public repositories</h3>
          {gh.ok && gh.repos.length > 0 ? (
            <ul className="mt-4 divide-y divide-grid border-y border-grid" data-testid="repo-list">
              {gh.repos.map((r) => (
                <li key={r.url} className="py-5">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-xl font-light underline decoration-grid underline-offset-4 hover:text-signal-soft">{r.name} ↗</a>
                  {r.description && <p className="mt-2 max-w-xl text-white/80">{r.description}</p>}
                  <p className="mt-2 text-sm text-white/65">{[r.language, ...r.topics].filter(Boolean).join(" · ")}</p>
                  <p className="mt-2 flex gap-5 text-sm"><a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-signal-soft">Repository and README ↗</a>{r.homepage && <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="hover:text-signal-soft">Homepage ↗</a>}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4" data-testid="repo-fallback">
              <p className="max-w-xl text-white/80">{gh.ok ? "No public repositories to list yet." : "The live repository list could not be loaded just now."} Everything public is on GitHub.</p>
              <ul className="mt-5 space-y-3">{projects.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`} className="text-lg underline decoration-grid underline-offset-4 hover:text-signal-soft">{p.title}</Link><span className="ml-3 text-sm text-white/65">{p.status}</span></li>)}</ul>
            </div>
          )}
          <p className="mt-4 text-sm text-white/60">Listed straight from the GitHub API for public, non-fork repositories. No contribution statistics are shown.</p>
        </div>
        <div className="space-y-10">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider2 text-white/70">Documentation</h3>
            <p className="mt-4 text-white/80">Design decisions, trade-offs and test evidence are written up in the engineering blog and each project case study.</p>
            <ul className="mt-4 space-y-2">{posts.slice(0, 3).map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="underline decoration-grid underline-offset-4 hover:text-signal-soft">{p.title}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider2 text-white/70">Standards</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-white/80"><li>Tests ship with the code they cover.</li><li>Results are reported only when measured.</li><li>Synthetic data only; no credentials in repositories.</li></ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <Section id="blog" index="09" label="Engineering blog" heading="Notes from building data systems.">
      <ul className="border-t border-grid">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-grid">
            <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-2 py-7 md:flex-row md:items-baseline md:justify-between">
              <span className="text-2xl font-light transition-colors group-hover:text-signal-soft md:text-3xl">{p.title}</span>
              <span className="font-mono text-xs uppercase tracking-wider2 text-white/70">{p.category} · {p.minutes} min read</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/blog" className="mt-8 inline-flex items-center gap-1 text-sm uppercase tracking-wider2 hover:text-signal-soft">All articles <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
    </Section>
  );
}

export function Contact({ hasResume }: { hasResume: boolean }) {
  type L = { label: string; href: string; icon?: React.ReactNode };
  const links: L[] = [];
  if (site.linkedin) links.push({ label: "LinkedIn", href: site.linkedin, icon: <LinkedInIcon className="h-5 w-5" /> });
  if (site.github) links.push({ label: "GitHub", href: site.github, icon: <GitHubIcon className="h-5 w-5" /> });
  if (site.contactUrl) links.push({ label: "Contact form", href: site.contactUrl });
  if (hasResume) links.push({ label: "Resume (PDF)", href: "/resume.pdf" });
  return (
    <Section id="contact" index="10" label="Contact" heading="Let's Build Something That Scales.">
      <div className="max-w-3xl space-y-10">
        <p className="text-xl font-light text-white/85">Open to conversations about data platforms, streaming and lakehouse architecture, distributed systems and AI infrastructure.</p>
        {site.email ? <CopyEmail email={site.email} /> : null}
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-x-10 gap-y-4">{links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-lg font-light underline decoration-grid underline-offset-8 transition-colors hover:text-signal-soft hover:decoration-signal">{l.icon}{l.label}<ArrowUpRight className="h-4 w-4" aria-hidden /></a></li>)}</ul>
        )}
        {!site.email && links.length === 0 && (
          <p className="text-white/75">Direct contact details are being added. In the meantime, the <Link href="/#projects" className="underline decoration-grid underline-offset-4 hover:text-signal-soft">project case studies</Link> and the <Link href="/blog" className="underline decoration-grid underline-offset-4 hover:text-signal-soft">engineering blog</Link> show how I work.</p>
        )}
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-grid py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 text-sm text-white/70 md:px-12 lg:px-20">
        <span>© {new Date().getFullYear()} {site.fullName}</span>
        <SocialLinks labelled size="h-4 w-4" />
        <a href="#home" className="inline-flex items-center gap-1 transition-colors hover:text-white">Back to top <ArrowUpRight className="h-4 w-4 -rotate-45" aria-hidden /></a>
      </div>
    </footer>
  );
}
