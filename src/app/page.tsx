import CursorEffects from "@/components/cursor-effects";
import SectionNav from "@/components/section-nav";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PERSON, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { projects } from "@/data/projects";
import { skills, headlineTech } from "@/data/skills";
import { experience } from "@/data/experience";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  url: SITE_URL,
  jobTitle: PERSON.role,
  email: PERSON.email,
  knowsAbout: [
    "Data Engineering", "Distributed Systems", "Apache Spark", "Databricks",
    "Delta Lake", "Apache Iceberg", "Apache Kafka", "Apache Airflow", "AWS"
  ],
  sameAs: [PERSON.linkedin, PERSON.github]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VASUDEVRAO",
  url: SITE_URL
};

export default function Home() {
  const hasExperience = experience.length > 0;
  const sections = [
    { id: "about", label: "About", nav: true },
    { id: "experience", label: "Experience", nav: hasExperience },
    { id: "projects", label: "Projects", nav: true },
    { id: "skills", label: "Toolbox", nav: true },
    { id: "contact", label: "Contact", nav: true }
  ].filter((s) => s.id !== "experience" || hasExperience);
  const num = (id: string) =>
    String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <a className="skip-link" href="#about">Skip to content</a>
      <CursorEffects />
      <main className="container layout" id="top">
        <aside className="sidebar" aria-label="Portfolio introduction and navigation">
          <div className="sidebar-intro">
            <a className="sidebar-name" href="#top">{PERSON.name}</a>
            <h1 className="sidebar-role">{PERSON.role}</h1>
            <p className="hero-copy">
              Engineering reliable data pipelines and cloud data platforms with
              Python, SQL, Apache Spark, Databricks, Kafka and AWS.
            </p>
            <a className="resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer"
               aria-label="Open Vasudev Rao's resume PDF">
              View Résumé <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <SectionNav items={sections.map(({ id, label }) => ({ id, label }))} />

          <div className="sidebar-bottom reference-socials" aria-label="Social and professional profiles">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} title={link.label}
                 target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                 rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                {link.icon === "github" && <Github size={19} aria-hidden="true" />}
                {link.icon === "linkedin" && <Linkedin size={19} aria-hidden="true" />}
                {link.icon === "email" && <Mail size={19} aria-hidden="true" />}
              </a>
            ))}
          </div>
        </aside>

        <div className="content">
          <section id="about" className="about-section">
            <div className="section-kicker">{num("about")} / About</div>
            <div className="prose">
              <p>
                I focus on the engineering foundations of dependable data products:
                ingestion, distributed processing, storage, orchestration, data quality
                and operational visibility. My goal is to make data workflows reliable,
                maintainable and useful to the teams that depend on them.
              </p>
              <p>
                My technical focus includes{" "}
                <a className="inline-link" href="https://spark.apache.org/" target="_blank" rel="noopener noreferrer">Apache Spark</a>,{" "}
                <a className="inline-link" href="https://www.databricks.com/" target="_blank" rel="noopener noreferrer">Databricks</a>,{" "}
                <a className="inline-link" href="https://aws.amazon.com/" target="_blank" rel="noopener noreferrer">AWS</a>,{" "}
                <a className="inline-link" href="https://delta.io/" target="_blank" rel="noopener noreferrer">Delta Lake</a>,
                Kafka and Airflow. I am particularly interested in how distributed processing,
                cloud infrastructure and data operations come together in production systems.
              </p>
            </div>
            <ul className="tech-list">
              {headlineTech.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <a className="profile-link" href={PERSON.github} target="_blank" rel="noopener noreferrer">
              Explore GitHub profile <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </section>

          {hasExperience && (
            <section id="experience">
              <div className="section-kicker">{num("experience")} / Experience</div>
              <h2 className="section-title">Where I have worked</h2>
              {experience.map((job) => (
                <article className="item" key={`${job.company}-${job.dates}`}>
                  <div className="date">{job.dates}</div>
                  <div>
                    <h3>{job.role} · {job.company}</h3>
                    <p>{job.summary}</p>
                    <div className="tags">{job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  </div>
                </article>
              ))}
            </section>
          )}

          <section id="projects">
            <div className="section-kicker">{num("projects")} / Selected work</div>
            <h2 className="section-title">Selected engineering work</h2>
            <p className="section-intro">
              A selection of project concepts, blueprints and analytics work. Each item is
              labelled by its current scope; implementation details and repository links
              should be added as individual projects are published.
            </p>
            {projects.map((project) => (
              <article className="item project" key={project.title}>
                <div className="date reference-label">{project.status}</div>
                <div>
                  <div className="project-title"><h3>{project.title}</h3></div>
                  <p>{project.description}</p>
                  <p className="project-focus"><strong>Engineering focus:</strong> {project.focus}</p>
                  <div className="tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </section>

          <section id="skills">
            <div className="section-kicker">{num("skills")} / Toolbox</div>
            <h2 className="section-title">Technologies I work with</h2>
            {skills.map(([name, value]) => (
              <div className="skill-group" key={name}><strong>{name}</strong><span>{value}</span></div>
            ))}
          </section>

          <section id="contact">
            <div className="section-kicker">{num("contact")} / Contact</div>
            <h2 className="section-title">Let&apos;s build something reliable.</h2>
            <div className="contact-content">
              <p className="prose">I am interested in conversations about data engineering, data platforms, distributed systems and cloud infrastructure.</p>
              <p><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></p>
              <div className="contact-links">
                {SOCIAL_LINKS.map((link) => (
                  <a key={link.label} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                     rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                    {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </section>

          <footer className="prose" style={{ fontSize: 12 }}>
            © {new Date().getFullYear()} {PERSON.name}. Built with Next.js, TypeScript and Tailwind CSS.
          </footer>
        </div>
      </main>
    </>
  );
}
