import { heroTech, profile, stats, principles, contact } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { skillCategories } from "@/data/skills";
import PipelineIllustration from "@/components/PipelineIllustration";

const disciplines = [
  { label: "FOUNDATIONS", color: "terracotta", hex: "#D77B5A", items: ["SQL", "Python", "Linux & Git", "Data modelling"] },
  { label: "PIPELINES", color: "blue", hex: "#82C2DD", items: ["ETL / ELT", "Apache Spark", "Airflow", "Kafka"] },
  { label: "PLATFORMS", color: "gold", hex: "#E7B84F", items: ["AWS", "Databricks", "Snowflake", "BigQuery"] },
  { label: "ENGINEERING PRACTICE", color: "sage", hex: "#87A580", items: ["Portfolio projects", "GitHub", "System design", "Reliability"] },
];

export default function Home() {
  const featured = projects.slice(0, 4);
  const allSkills = skillCategories.flatMap((group) => group.items.map((item) => item.name));
  return (
    <>
      <section className="hero editorial-hero" id="home">
        <div className="container">
          <div className="hero-kicker"><span className="availability-dot" /> {profile.status}</div>
          <div className="hero-editorial-grid">
            <h1>Data Engineer building reliable <em>data platforms.</em></h1>
            <div className="hero-intro">
              <p>{profile.intro}</p><p className="hero-seo-context">Based in Bengaluru, India, I work across Apache Spark, PySpark, Kafka, Databricks, Delta Lake and cloud data engineering — from reliable batch pipelines to real-time streaming platforms.</p>
              <p className="hero-positioning">{profile.positioning}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-brand">Explore my work <span aria-hidden="true">↗</span></a>
                <a href="#contact" className="text-action">Contact me ↗</a>
              </div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>BASED IN {profile.location.toUpperCase()}</span><span>DATA ENGINEERING · DISTRIBUTED SYSTEMS · CLOUD</span>
          </div>
        </div>
      </section>

      <section className="editorial-section about-section accent-terracotta" id="about">
        <div className="container">
          <div className="section-label"><span>01</span> ABOUT</div>
          <div className="section-split">
            <h2>Turning complex data challenges into dependable systems.</h2>
            <div className="section-copy">
              <p>{profile.intro}</p>
              <p>I focus on building robust batch and streaming pipelines, modern lakehouse platforms, and cloud-native data infrastructure. My approach combines sound architecture, operational reliability, performance engineering and clear technical ownership.</p>
              <div className="stat-line">
                {stats.map((stat) => <div className="stat-item" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section skills-section accent-sky" id="skills">
        <div className="container">
          <div className="section-label"><span>02</span> TECHNICAL FOUNDATIONS</div>
          <div className="section-split skills-heading">
            <h2>The tools and disciplines behind the platform.</h2>
            <p className="section-copy">A practical engineering toolkit spanning data foundations, distributed processing, cloud platforms and production operations.</p>
          </div>
          <div className="roadmap-lines">
            {disciplines.map((row) => <div className={`roadmap-row ${row.color}`} key={row.label}>
              <div className="roadmap-label" style={{ backgroundColor: row.hex, color: row.color === "blue" || row.color === "gold" ? "#26343A" : "#FFFFFF" }}>{row.label}</div>
              <div className="roadmap-track"><span className="roadmap-track-line" style={{ backgroundColor: row.hex }} />{row.items.map((item) => <div className="roadmap-stop" key={item}><span className="stop-dot" /><span>{item}</span></div>)}</div>
            </div>)}
          </div>
          <div className="skill-footnote"><span>CORE TECHNOLOGIES</span><p>{Array.from(new Set([...allSkills, ...heroTech])).join(" · ")}</p></div>
        </div>
      </section>

      <section className="editorial-section projects-section accent-gold" id="projects">
        <div className="container">
          <div className="section-label"><span>03</span> SELECTED PROJECTS</div>
          <div className="section-split"><h2>Engineering work, from ingestion to insight.</h2><p className="section-copy">Selected platform builds and architecture case studies demonstrating scalable, fault-tolerant data engineering.</p></div>
          <div className="project-editorial-list">
            {featured.map((project, index) => <article className="project-editorial" key={project.slug}>
              <div className="project-index">0{index + 1} <span>{project.category}</span></div>
              <div className="project-main"><h3>{project.title}</h3><p>{project.tagline}</p><div className="project-tech">{project.tech.slice(0, 8).map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-actions"><a href={project.github} target="_blank" rel="noreferrer">View GitHub profile ↗</a></div></div>
              <div className="project-outcome">{project.results?.slice(0, 2).map((result) => <div key={result.label}><strong>{result.value}</strong><span>{result.label}</span></div>)}</div>
              <a className="project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`Open GitHub profile for ${project.title}`}>↗</a>
            </article>)}
          </div>
          <p className="content-note">{profile.contentNote}</p>
        </div>
      </section>

      <section className="editorial-section architecture-section accent-sage" id="architecture">
        <div className="container">
          <div className="section-label"><span>04</span> SYSTEM ARCHITECTURE</div>
          <div className="section-split"><h2>Designing systems that stay reliable as they scale.</h2><p className="section-copy">From source ingestion and stream processing to governed lakehouse storage and downstream consumption.</p></div>
          <div className="architecture-visual"><PipelineIllustration /></div>
          <div className="principle-line">{principles.map((principle, index) => <div key={principle.title}><span>0{index + 1}</span><h3>{principle.title}</h3><p>{principle.description}</p></div>)}</div>
        </div>
      </section>

      <section className="editorial-section experience-section accent-terracotta" id="experience">
        <div className="container">
          <div className="section-label"><span>05</span> EXPERIENCE</div>
          <div className="section-split"><h2>Experience across data-intensive environments.</h2><p className="section-copy">Selected roles and programmes across fintech, enterprise data platforms and cloud migration.</p></div>
          <div className="experience-timeline">
            {experience.map((item, index) => <article className="experience-row" key={`${item.role}-${item.dates}`}>
              <div className="experience-date"><span>0{index + 1}</span>{item.dates}</div>
              <div className="experience-detail"><h3>{item.role}</h3><p className="experience-company">{item.company} · {item.location}</p><ul>{item.highlights.slice(0, 3).map((line) => <li key={line}>{line}</li>)}</ul><div className="project-tech">{item.technologies.slice(0, 7).map((tech) => <span key={tech}>{tech}</span>)}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="editorial-section contact-section accent-sky" id="contact">
        <div className="container">
          <div className="section-label"><span>06</span> CONTACT</div>
          <div className="contact-editorial">
            <h2>Have a data challenge?<br/><em>Let&apos;s talk.</em></h2>
            <div className="contact-details"><p>{contact.intro}</p><a className="contact-email" href={`mailto:${contact.email}`}>{contact.email} ↗</a><div className="contact-socials"><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div>
          </div>
          <footer className="editorial-footer"><span>© {new Date().getFullYear()} VASUDEVARAO</span><span>BUILT WITH CARE · BENGALURU, INDIA</span><a href="#home">BACK TO TOP ↑</a></footer>
        </div>
      </section>
    </>
  );
}
