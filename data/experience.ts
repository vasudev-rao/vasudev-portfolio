// Company names are shown exactly as they appear on the original site.

export interface ExperienceItem {
  role: string;
  company: string;
  dates: string;
  location: string;
  highlights: string[];
  technologies: string[];
  projectSlug?: string; // related case study
}

export const experience: ExperienceItem[] = [
  {
    role: "Senior Data Engineer",
    company: "Fintech Platform",
    dates: "2023 - Present",
    location: "Remote",
    highlights: [
      "Built Kafka → PySpark real-time credit decisioning pipeline processing 100K+ applications/day",
      "Reduced decisioning latency from 48 hours batch to under 2 minutes streaming",
      "Engineered 200+ credit risk features computed in-flight with 95%+ model accuracy",
      "Implemented exactly-once delivery semantics with watermark-based late-event handling",
      "Designed A/B testing framework for safe model deployment with automatic rollback",
    ],
    technologies: ["Kafka", "PySpark", "Spark Structured Streaming", "PostgreSQL", "AWS", "MLflow", "Redis"],
    projectSlug: "real-time-credit-decisioning",
  },
  {
    role: "Data Platform Engineer",
    company: "Enterprise Data Platform",
    dates: "2022 - 2023",
    location: "Remote",
    highlights: [
      "Unified 50+ isolated AWS Glue jobs into Databricks medallion lakehouse (Bronze/Silver/Gold)",
      "Achieved 60% pipeline runtime reduction with Delta Lake and Photon engine",
      "Implemented Unity Catalog for governance across 8 engineering teams with zero schema conflicts",
      "Built dbt schema contracts and Great Expectations quality gates at Silver layer",
      "Established automated data lineage tracking and cost attribution framework",
    ],
    technologies: ["Databricks", "Delta Lake", "PySpark", "Unity Catalog", "dbt", "AWS Glue", "Great Expectations"],
    projectSlug: "databricks-medallion-lakehouse",
  },
  {
    role: "Data Engineering Lead",
    company: "Cloud Migration Programme",
    dates: "2020 - 2022",
    location: "Hybrid",
    highlights: [
      "Led 100TB migration from on-premise Oracle + AWS Redshift to Snowflake + BigQuery",
      "Achieved 70% query performance improvement (p95: 42s → 11s) and 40% cost reduction",
      "Implemented dual-write validation strategy enabling zero-downtime cutover",
      "Re-modeled physical layer with micro-partition clustering and incremental ELT via dbt",
      "Established automated data validation framework ensuring consistency during migration",
    ],
    technologies: ["Snowflake", "BigQuery", "dbt", "Airflow", "Airbyte", "Python", "Oracle", "Redshift"],
    projectSlug: "100tb-warehouse-migration",
  },
];
