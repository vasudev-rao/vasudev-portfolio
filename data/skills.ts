import { heroTech } from "./profile";
import { projects } from "./projects";
import { experience } from "./experience";

// Years and levels are exactly as listed on the original stack page.
// Items with no years/level (Flink, Trino, architecture topics) are not rated on the original.
// Everything is editable: change categories, add or remove items freely.

export type Level = "Expert" | "Advanced" | "Intermediate";

export interface SkillItem {
  name: string;
  years?: number;
  level?: Level;
}

export interface SkillCategory {
  title: string;
  icon: string;
  accent: "purple" | "teal" | "coral" | "blue" | "magenta" | "navy";
  description: string;
  items: SkillItem[];
  derived?: boolean; // true = not on the original stack page (architecture patterns drawn from projects/articles)
}

export const levelLegend: Record<Level, string> = {
  Expert: "Production deployment & architecture decisions",
  Advanced: "Complex implementations & optimizations",
  Intermediate: "Working knowledge & active learning",
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Data Processing",
    icon: "bi-cpu",
    accent: "coral",
    description: "Batch and streaming engines, orchestration and transformation.",
    items: [
      { name: "Apache Spark", years: 6, level: "Expert" },
      { name: "PySpark", years: 6, level: "Expert" },
      { name: "Apache Kafka", years: 3, level: "Advanced" },
      { name: "Apache Airflow", years: 5, level: "Expert" },
      { name: "dbt", years: 2, level: "Advanced" },
      { name: "Apache Flink" },
    ],
  },
  {
    title: "Programming",
    icon: "bi-code-slash",
    accent: "purple",
    description: "Languages used to build pipelines, services and analysis.",
    items: [
      { name: "Python", years: 7, level: "Expert" },
      { name: "Scala", years: 4, level: "Advanced" },
      { name: "SQL", years: 7, level: "Expert" },
    ],
  },
  {
    title: "Data Platforms",
    icon: "bi-layers",
    accent: "blue",
    description: "Lakehouse platforms, managed compute and query engines.",
    items: [
      { name: "Databricks", years: 4, level: "Expert" },
      { name: "Delta Lake", years: 4, level: "Expert" },
      { name: "AWS EMR", years: 5, level: "Advanced" },
      { name: "AWS Glue", years: 4, level: "Advanced" },
      { name: "Trino" },
    ],
  },
  {
    title: "Databases & Storage",
    icon: "bi-database",
    accent: "teal",
    description: "Relational, NoSQL, cache and warehouse systems.",
    items: [
      { name: "PostgreSQL", years: 7, level: "Expert" },
      { name: "Snowflake", years: 4, level: "Advanced" },
      { name: "Redshift", years: 5, level: "Advanced" },
      { name: "MongoDB", years: 3, level: "Intermediate" },
      { name: "Redis", years: 3, level: "Advanced" },
      { name: "Cassandra", years: 2, level: "Intermediate" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "bi-cloud",
    accent: "navy",
    description: "Cloud platforms, containers, infrastructure-as-code and CI/CD.",
    items: [
      { name: "AWS (S3, EC2, Lambda, etc.)", years: 6, level: "Expert" },
      { name: "Azure", years: 2, level: "Intermediate" },
      { name: "GCP", years: 1, level: "Intermediate" },
      { name: "Terraform", years: 3, level: "Advanced" },
      { name: "CI/CD (Jenkins, GitHub Actions)", years: 4, level: "Advanced" },
      { name: "Docker", years: 4, level: "Advanced" },
      { name: "Kubernetes", years: 2, level: "Intermediate" },
      { name: "Git", years: 7, level: "Expert" },
    ],
  },
  {
    title: "Data Quality & Governance",
    icon: "bi-patch-check",
    accent: "magenta",
    description: "Contracts, quality gates, catalogs and lineage.",
    items: [
      { name: "Great Expectations", years: 3, level: "Advanced" },
      { name: "Unity Catalog", years: 2, level: "Advanced" },
      { name: "Apache Atlas", years: 2, level: "Intermediate" },
      { name: "Data Build Tool (dbt)", years: 2, level: "Advanced" },
    ],
  },
  {
    title: "Machine Learning & Analytics",
    icon: "bi-graph-up-arrow",
    accent: "purple",
    description: "ML platform tooling, analysis and BI.",
    items: [
      { name: "MLflow", years: 3, level: "Advanced" },
      { name: "Feast (Feature Store)", years: 2, level: "Advanced" },
      { name: "Pandas", years: 6, level: "Expert" },
      { name: "Tableau", years: 5, level: "Advanced" },
      { name: "Power BI", years: 3, level: "Intermediate" },
    ],
  },
  {
    title: "Distributed Systems",
    derived: true,
    icon: "bi-diagram-3",
    accent: "navy",
    description:
      "Core principles for designing reliable, fault-tolerant and scalable systems across multiple nodes.",
    items: [
      { name: "Distributed system fundamentals" },
      { name: "Replication & consistency models" },
      { name: "Partitioning & sharding" },
      { name: "Fault tolerance & failure handling" },
      { name: "Consensus & leader election" },
      { name: "CAP theorem & trade-offs" },
      { name: "Distributed messaging & event-driven systems" },
      { name: "Idempotency & delivery semantics" },
      { name: "Concurrency & coordination" },
      { name: "Distributed transactions" },
    ],
  },
  {
    title: "Data Architecture",
    derived: true,
    icon: "bi-diagram-3",
    accent: "teal",
    description:
      "Architecture patterns covered in the projects, tutorials and articles on the original site (not rated there).",
    items: [
      { name: "Medallion (Bronze/Silver/Gold)" },
      { name: "Lakehouse design" },
      { name: "Real-time streaming" },
      { name: "Batch & ELT pipelines" },
      { name: "Dimensional modeling & Data Vault" },
      { name: "Warehouse migration" },
      { name: "Feature stores" },
      { name: "Cost / FinOps architecture" },
    ],
  },
];

// Technologies named in the projects, experience entries and homepage tech row
// that are not on the stack page. Computed, so it never adds anything that is
// not already mentioned elsewhere in the content.
const norm = (s: string) => s.toLowerCase().replace(/^apache\s+/, "").replace(/\(.*?\)/g, "").trim();
const stackNames = skillCategories.flatMap((c) => c.items.map((i) => norm(i.name)));
const inStack = (t: string) => stackNames.some((s) => s.includes(norm(t)) || norm(t).includes(s));

export const alsoMentioned: string[] = Array.from(
  new Set([...heroTech, ...projects.flatMap((p) => p.tech), ...experience.flatMap((e) => e.technologies)])
)
  .filter((t) => !inStack(t))
  .sort((a, b) => a.localeCompare(b));
