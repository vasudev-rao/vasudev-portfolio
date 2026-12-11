// Project case-study content included directly in this portfolio.
// Wording is condensed from the original case studies; numbers are as published there.
// Sections the original did not cover are left empty and are not rendered.

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  overview: string;
  problem: string[];
  implementation: string[];
  architectureFlow: string[];
  dataFlow: string;
  tech: string[];
  challenges: string[];
  designDecisions: string[];
  performance: string[];
  results: Metric[];
  github: string;
  featured: boolean;
  note?: string;
}

// The original site links every "Code" button to the GitHub profile, not a repo.
// Replace with a repository URL per project when you have one.
const GITHUB = "https://github.com/vasudev-rao";

export const projects: Project[] = [
  {
    slug: "kafka-spark-streaming-pipeline",
    title: "10M Events/Day Kafka → Spark Streaming Pipeline",
    category: "Streaming",
    tagline:
      "Kafka to Spark Structured Streaming into Delta Lake with exactly-once delivery, watermark-based late-event handling and a dead-letter queue with automatic replay.",
    overview:
      "A production Kafka → Spark Structured Streaming pipeline that writes to Delta Lake with exactly-once delivery. It handles late events with watermarks, uses idempotent MERGE upserts, and routes failed records to a dead-letter queue with automatic replay.",
    problem: [
      "Batch processing caused roughly 8-minute data delays, which blocked real-time analytics.",
      "Missing exactly-once guarantees produced duplicate records.",
      "Late-arriving events were dropped.",
      "Malformed messages had no fault tolerance.",
    ],
    implementation: [
      "Spark Structured Streaming with a 30-minute watermark for late events.",
      "Exactly-once semantics through idempotent MERGE operations into Delta Lake.",
      "Dead-letter queue for poison messages, with automated replay.",
      "Deployed on AWS EMR with auto-scaling.",
    ],
    architectureFlow: [
      "Kafka (RF=3, 12 partitions)",
      "Spark Structured Streaming (watermarks + micro-batches)",
      "Delta Lake (MERGE upserts)",
      "Looker dashboards",
    ],
    dataFlow:
      "Events land in a replicated, partitioned Kafka topic, are processed in Spark micro-batches with watermarks, merged idempotently into Delta Lake, and consumed by Looker dashboards. Bad records go to a dead-letter queue and are replayed automatically.",
    tech: ["Apache Kafka", "Spark Structured Streaming", "Delta Lake", "PySpark", "AWS EMR", "Python"],
    challenges: [
      "Balancing a 30-minute watermark for late events with exactly-once semantics.",
      "Preventing duplicates during Spark job restarts with idempotent MERGEs.",
      "Managing fault-tolerant state checkpoints on S3.",
      "Auto-scaling EMR based on Kafka consumer lag without dropping events.",
    ],
    designDecisions: [
      "Kafka topics with replication factor 3 and 12 partitions.",
      "Watermark-based late-event handling (30 minutes).",
      "Idempotent MERGE upserts instead of append-only writes.",
      "Dead-letter queue with automated replay for poison messages.",
      "EMR auto-scaling driven by Kafka consumer lag.",
    ],
    performance: [
      "End-to-end latency reduced from 8 minutes to under 5 seconds.",
      "Throughput above 10M events/day.",
      "Zero data loss with exactly-once delivery; 99.9% uptime.",
    ],
    results: [
      { value: "8 min → <5 s", label: "End-to-end latency" },
      { value: "10M+/day", label: "Events processed" },
      { value: "0", label: "Data loss" },
      { value: "99.9%", label: "Uptime" },
    ],
    github: GITHUB,
    featured: true,
  },
  {
    slug: "databricks-medallion-lakehouse",
    title: "Enterprise Lakehouse: Databricks Medallion Architecture",
    category: "Lakehouse",
    tagline:
      "Consolidated 50+ isolated AWS Glue jobs into a Bronze/Silver/Gold Delta Lake architecture with Unity Catalog governance and dbt schema contracts.",
    overview:
      "Consolidated more than 50 isolated AWS Glue jobs into a Bronze/Silver/Gold Delta Lake architecture on Databricks. Governance runs through Unity Catalog, schema contracts through dbt, and the Gold layer uses Photon acceleration.",
    problem: [
      "50+ isolated AWS Glue jobs spread across 8 teams, with no shared catalog.",
      "Frequent schema conflicts.",
      "Full table refreshes causing batch windows of 6+ hours.",
      "No data quality gates, so bad data reached production.",
    ],
    implementation: [
      "Bronze: raw ingestion with change data capture (CDC).",
      "Silver: dbt schema contracts and Great Expectations data quality checks.",
      "Gold: Photon-powered KPI layer for business intelligence.",
      "Governance: Unity Catalog for centralized access control and lineage.",
    ],
    architectureFlow: [
      "Sources: Kafka, S3, APIs, CDC",
      "Bronze (Delta)",
      "Silver (dbt + data quality checks)",
      "Gold (Photon KPIs)",
      "Lineage in Unity Catalog",
    ],
    dataFlow:
      "Kafka, S3, API and CDC sources feed the Bronze Delta layer, which is validated and conformed in Silver by dbt contracts and quality checks, then aggregated into Photon-accelerated Gold KPI tables, with lineage tracked in Unity Catalog.",
    tech: ["Databricks", "Delta Lake", "PySpark", "Unity Catalog", "dbt", "Apache Spark", "Great Expectations", "AWS S3"],
    challenges: [
      "Migrating 50+ legacy Glue jobs without disrupting the business.",
      "Making dbt contract testing scale across 8 teams.",
      "Running automated data quality gates at scale.",
      "Tuning Delta Lake file sizes and partitioning for Photon.",
    ],
    designDecisions: [
      "Medallion (Bronze/Silver/Gold) layering on Delta Lake.",
      "dbt schema contracts enforced at the Silver layer.",
      "Great Expectations quality gates before data is promoted.",
      "Photon-accelerated Gold layer for BI KPIs.",
      "Unity Catalog as the single governance and lineage layer.",
    ],
    performance: [
      "60% reduction in pipeline runtime.",
      "Delta file sizes and partitioning tuned for Photon.",
    ],
    results: [
      { value: "60%", label: "Pipeline runtime reduction" },
      { value: "50+", label: "Sources unified" },
      { value: "0", label: "Schema conflicts (8 teams)" },
      { value: "Full", label: "Lineage via Unity Catalog" },
    ],
    github: GITHUB,
    featured: true,
  },
  {
    slug: "ml-feature-store-dual-mode",
    title: "ML Feature Store: Dual-Mode, p99 < 8ms Online Serving",
    category: "ML Platform",
    tagline:
      "A centralized feature platform on Databricks: an offline Delta Lake store for point-in-time-correct training and a Redis online store for inference.",
    overview:
      "A centralized feature platform on Databricks with two stores: an offline Delta Lake store that is point-in-time correct for training, and a Redis online store for inference. It eliminated training-serving skew across 4 ML teams.",
    problem: [
      "Duplicated feature logic across teams.",
      "No feature versioning, which hurt reproducibility.",
      "Skew between batch and online features.",
      "No central feature discovery.",
    ],
    implementation: [
      "Databricks Feature Store with MLflow for lineage and versioning.",
      "Automated PySpark materialization pipelines.",
      "Delta Lake offline store and Redis online store.",
    ],
    architectureFlow: [
      "Feature pipelines (PySpark)",
      "Offline store (Delta Lake)",
      "Online store (Redis cluster)",
      "ML training and inference",
    ],
    dataFlow:
      "PySpark feature pipelines materialize into the Delta Lake offline store, which is synced to a Redis online store; training reads point-in-time-correct data from Delta while inference reads from Redis.",
    tech: ["Databricks Feature Store", "MLflow", "PySpark", "Redis", "Delta Lake", "Apache Spark"],
    challenges: [
      "Point-in-time correctness for training lookups.",
      "Sub-10ms p99 latency with Redis clustering.",
      "Keeping offline and online features in parity.",
      "Monitoring feature freshness with automated backfills.",
    ],
    designDecisions: [
      "Dual-mode design: Delta Lake offline store plus Redis online store.",
      "MLflow for feature lineage and versioning.",
      "Automated materialization pipelines to keep both stores in parity.",
    ],
    performance: [
      "p99 online latency under 8ms.",
      "Feature development time cut from days to hours.",
    ],
    results: [
      { value: "1,000+", label: "Features centralized" },
      { value: "<8 ms", label: "p99 online latency" },
      { value: "0", label: "Training-serving skew" },
      { value: "4", label: "ML teams served" },
    ],
    github: GITHUB,
    featured: false,
  },
  {
    slug: "cost-optimization-framework",
    title: "Cost Engineering Framework: 40% Platform Spend Reduction",
    category: "FinOps",
    tagline:
      "An automated framework for Spark cluster rightsizing, S3 → Glacier tiering and cross-workspace cost anomaly detection with Isolation Forest.",
    overview:
      "An automated framework for Spark cluster rightsizing, S3 → Glacier storage tiering, and cross-workspace cost anomaly detection using Isolation Forest. It aggregates usage from AWS Cost Explorer, Databricks and Snowflake into central cost analytics.",
    problem: [
      "Cloud data costs rising about 40% year over year.",
      "No visibility into spend drivers.",
      "Idle Databricks clusters running 24/7.",
      "No automated anomaly detection.",
      "No team cost accountability or chargeback.",
    ],
    implementation: [
      "Automated Spark cluster rightsizing recommendations.",
      "S3 lifecycle policies with intelligent tiering.",
      "Isolation Forest ML for cost anomaly detection.",
      "Team-level chargeback reports with Slack alerts.",
    ],
    architectureFlow: [
      "Cost APIs (AWS, Databricks, Snowflake, GCP)",
      "Python ETL pipeline",
      "PostgreSQL cost database",
      "ML anomaly detection",
      "Alerts and dashboards",
    ],
    dataFlow:
      "Cost data is pulled from each platform's cost API by a Python ETL pipeline into a PostgreSQL cost database, scored by an Isolation Forest anomaly detector, and surfaced as alerts, dashboards and per-team chargeback reports.",
    tech: ["Python", "Terraform", "Databricks", "AWS Cost Explorer", "GCP", "Snowflake", "scikit-learn"],
    challenges: [
      "Normalizing cost data across cloud platforms and billing models.",
      "Building anomaly detection with few false positives.",
      "Fairly allocating shared resources across teams.",
      "Making recommendations that do not disrupt data SLAs.",
    ],
    designDecisions: [
      "One central cost database fed from every platform's cost API.",
      "Isolation Forest for unsupervised anomaly detection.",
      "Team-level chargeback with Slack alerts for accountability.",
      "Recommendations constrained by data SLAs.",
    ],
    performance: [
      "Platform spend reduced 40% within 90 days.",
      "Idle resource costs down 90%.",
    ],
    results: [
      { value: "40%", label: "Spend reduction in 90 days" },
      { value: "90%", label: "Idle resource cost reduction" },
      { value: "Per team", label: "Full cost attribution" },
    ],
    github: GITHUB,
    featured: false,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
