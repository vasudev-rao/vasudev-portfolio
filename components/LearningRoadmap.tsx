import Link from "next/link";

const tracks = [
  { label: "FOUNDATIONS", tone: "terracotta", steps: ["SQL", "Python", "Linux & Git", "Data modelling"] },
  { label: "PIPELINES", tone: "sky", steps: ["ETL / ELT", "Airflow", "dbt", "APIs"] },
  { label: "PLATFORMS", tone: "ochre", steps: ["Warehouse", "Cloud", "Spark", "Databricks"] },
  { label: "ENGINEERING PRACTICE", tone: "sage", steps: ["Distributed systems", "System design", "Reliability", "Portfolio projects"] },
];

export default function LearningRoadmap() {
  return (
    <section className="section roadmap-section" aria-labelledby="roadmap-title">
      <div className="container">
        <div className="section-head roadmap-heading">
          <div>
            <span className="eyebrow">Learning map</span>
            <h2 id="roadmap-title" className="section-title">A path through<br />data engineering.</h2>
          </div>
          <p className="section-lead">The foundations, pipeline practices, platforms and engineering habits that come together in a dependable data platform.</p>
        </div>
        <div className="editorial-roadmap">
          {tracks.map((track) => (
            <div className={`roadmap-track ${track.tone}`} key={track.label}>
              <span className="roadmap-label">{track.label}</span>
              <div className="roadmap-steps">
                {track.steps.map((step) => (
                  <div className="roadmap-step" key={step}>
                    <span className="roadmap-ring" aria-hidden="true" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Link href="/skills" className="textlink roadmap-more">Explore technical skills ↗</Link>
        </div>
      </div>
    </section>
  );
}
