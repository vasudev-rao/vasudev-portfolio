import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card-x project-card h-100">
      <div className="project-body">
        <span className="project-cat">{p.category}</span>
        <h3 className="h5 mt-1">
          <Link href={`/projects/${p.slug}`} className="stretched-title">{p.title}</Link>
        </h3>
        <p className="project-description">{p.tagline}</p>

        <ul className="metric-row list-unstyled" aria-label="Headline metrics">
          {p.results.slice(0, 3).map((m) => (
            <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>
          ))}
        </ul>

        <div className="mb-3">
          {p.tech.slice(0, 5).map((t) => <span className="tag" key={t}>{t}</span>)}
          {p.tech.length > 5 && <span className="tag">+{p.tech.length - 5}</span>}
        </div>

        <div className="project-actions">
          <Link href={`/projects/${p.slug}`} className="btn btn-brand btn-sm-x">Case study</Link>
          <a href={p.github} className="btn btn-outline-navy btn-sm-x" target="_blank" rel="noopener noreferrer" aria-label={`GitHub for ${p.title}`}>
            <i className="bi bi-github me-1" aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
