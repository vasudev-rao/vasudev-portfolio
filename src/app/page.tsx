import CursorEffects from "@/components/cursor-effects";
import {
  ArrowUpRight, Github, Linkedin, Mail, ExternalLink
} from "lucide-react";


const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vasudev Rao",
  url: "https://www.vasudevarao.com",
  jobTitle: "Data Platform Engineer",
  email: "vasudevarao.career@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/vasudeva-rao-15b44a392/",
    "https://github.com/vasudev-rao"
  ]
};

const projects = [
  {
    title: "Real-Time Fraud Detection Pipeline",
    description: "A streaming data platform concept for ingesting transaction events, processing them with distributed compute, and making risk signals available to downstream services.",
    tags: ["Kafka", "Spark", "Python", "AWS"],
    href: "https://github.com/vasudev-rao"
  },
  {
    title: "Hive to AWS Data Lake Migration",
    description: "A migration project covering source assessment, data transfer, validation, partition strategy and modernization toward an AWS-based lakehouse.",
    tags: ["Hive", "S3", "AWS Glue", "Spark"],
    href: "https://github.com/vasudev-rao"
  },
  {
    title: "Netflix Movie Data Platform",
    description: "An end-to-end analytics project exploring ingestion, transformation, data quality and curated datasets using public movie metadata.",
    tags: ["Python", "SQL", "Spark", "Airflow"],
    href: "https://github.com/vasudev-rao"
  },
  {
    title: "Enterprise Lakehouse Platform",
    description: "A reference implementation for layered data processing, table reliability, orchestration, governance and analytics-ready data products.",
    tags: ["Databricks", "Delta Lake", "dbt", "AWS"],
    href: "https://github.com/vasudev-rao"
  },
  {
    title: "Credit Risk Scoring Platform",
    description: "A data engineering foundation for preparing financial features, tracking data quality and serving governed datasets to risk models.",
    tags: ["PySpark", "SQL", "Delta Lake", "MLflow"],
    href: "https://github.com/vasudev-rao"
  },
  {
    title: "Cloud Data Cost Optimization",
    description: "A platform engineering project focused on workload visibility, storage lifecycle, compute utilization and data pipeline cost controls.",
    tags: ["AWS", "Python", "FinOps", "Monitoring"],
    href: "https://github.com/vasudev-rao"
  }
];

const skills = [
  ["Data Engineering", "Python, SQL, PySpark, Scala"],
  ["Distributed Systems", "Apache Spark, Kafka, Hadoop"],
  ["Data Platforms", "Databricks, Delta Lake, Apache Iceberg, Apache Hudi"],
  ["Cloud", "AWS S3, Glue, EMR, Redshift, IAM"],
  ["Orchestration", "Apache Airflow, dbt"],
  ["Infrastructure", "Linux, Docker, Kubernetes, Terraform, CI/CD"]
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <CursorEffects />
      <main className="container layout">
      <aside className="sidebar" aria-label="Portfolio introduction and navigation">
        <div className="sidebar-intro">
          <a className="sidebar-name" href="#top">Vasudev Rao</a>
          <h1 className="sidebar-role">Data Platform Engineer</h1>
          <p className="hero-copy">
            I build scalable, reliable data platforms using distributed systems,
            cloud infrastructure and modern data engineering technologies.
          </p>
        </div>

        <nav className="nav reference-nav" aria-label="Section navigation">
          {["About", "Experience", "Projects"].map((label, i) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className={i === 0 ? "active" : undefined}
              aria-current={i === 0 ? "location" : undefined}
            >
              <span />
              {label}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom reference-socials">
          <a href="https://github.com/vasudev-rao" aria-label="GitHub"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/vasudeva-rao-15b44a392/" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a href="mailto:vasudevarao.career@gmail.com" aria-label="Email"><Mail size={20} /></a>
        </div>
      </aside>

      <div className="content">
        <section id="about" className="about-section">
          <div className="section-kicker">01 / About</div>
          <div className="prose">
            <p>
              I am a data engineering professional interested in building reliable,
              scalable data systems. My focus is on the engineering foundations behind
              trustworthy data products: ingestion, distributed processing, storage,
              orchestration and operations.
            </p>
            <p>
              I work across modern data technologies including <a className="inline-link" href="https://spark.apache.org/">Apache Spark</a>,
              {" "}<a className="inline-link" href="https://www.databricks.com/">Databricks</a>,
              {" "}<a className="inline-link" href="https://aws.amazon.com/">AWS</a>,
              {" "}<a className="inline-link" href="https://delta.io/">Delta Lake</a>,
              Kafka and Airflow. I enjoy understanding how these components fit together
              to form robust data platforms.
            </p>
            <p>
              This portfolio highlights practical projects and architecture work.
              Project descriptions are starting-point summaries; replace them with
              implementation details, measured results and repository links as each
              project is completed.
            </p>
          </div>
          <ul className="tech-list">
            {["Apache Spark", "Databricks", "AWS", "Delta Lake", "Apache Kafka", "Apache Airflow"].map(x => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section id="experience">
          <div className="section-kicker">02 / Experience</div>
          <h2 className="section-title">Where I have worked</h2>
          <div className="prose">
            <p>
              Add your verified employment history here. The starter intentionally
              does not invent company names, job titles, dates or performance metrics.
            </p>
          </div>
          <article className="item">
            <div className="date">Add dates</div>
            <div>
              <h3>Role title · Company name <ExternalLink size={13} style={{ display: "inline", marginLeft: 5 }} /></h3>
              <p>Replace this placeholder with your actual responsibilities, systems delivered, engineering decisions and measurable outcomes.</p>
              <div className="tags"><span className="tag">Technology</span><span className="tag">Platform</span></div>
            </div>
          </article>
          <a
            className="resume-link"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label="View Vasudev Rao's resume PDF"
          >
            View Full Résumé <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </section>

        <section id="projects">
          <div className="section-kicker">03 / Selected work</div>
          <h2 className="section-title">Projects</h2>
          <div className="prose"><p>Selected data engineering and platform projects. Replace placeholder repository destinations with the correct project URLs.</p></div>
          {projects.map((project) => (
            <a className="item project" href={project.href} target="_blank" rel="noreferrer" key={project.title}>
              <div className="date">PROJECT <ArrowUpRight size={13} style={{ display: "inline", marginLeft: 4 }} /></div>
              <div>
                <div className="project-title"><h3>{project.title}</h3><ArrowUpRight size={16} /></div>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
            </a>
          ))}
        </section>



        <section id="skills">
          <div className="section-kicker">04 / Toolbox</div>
          <h2 className="section-title">Technologies I work with</h2>
          {skills.map(([name, value]) => (
            <div className="skill-group" key={name}><strong>{name}</strong><span>{value}</span></div>
          ))}
        </section>

        <section id="contact">
          <div className="section-kicker">05 / Contact</div>
          <h2 className="section-title">Let&apos;s build something reliable.</h2>
          <div className="contact-content">
            <p className="prose">I am interested in conversations about data engineering, data platforms, distributed systems and cloud infrastructure.</p>
            <p><a href="mailto:vasudevarao.career@gmail.com">vasudevarao.career@gmail.com</a></p>
            <div className="contact-links">
              <a href="https://github.com/vasudev-rao" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/in/vasudeva-rao-15b44a392/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </section>
        <footer className="prose" style={{ fontSize: 11 }}>
          Designed and built with Next.js, TypeScript and Tailwind CSS. Original VASUDEVRAO identity.
        </footer>
      </div>
      </main>
    </>
  );
}
