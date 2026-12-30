/**
 * All factual claims on the site live here so they can be reviewed and tested in one place.
 * Rules: nothing is asserted that the owner has not stated. No metrics, employers, dates or testimonials appear unless added to this file by the owner.
 */

export const profile = {
  headline: ["DATA ENGINEER &", "DISTRIBUTED SYSTEMS ENGINEER"],
  tagline: "Engineering scalable data platforms, distributed systems and intelligent infrastructure.",
  specialising: "Specializing in Data Engineering, Cloud Platforms, Distributed Computing and AI Infrastructure.",
  location: "Bengaluru, India",
  yearsExperience: "7+ years",
  title: "Senior Data Engineer",
};

export const aboutParagraphs = [
  "I am a Senior Data Engineer based in Bengaluru with more than seven years of experience building data platforms. My day-to-day work sits where large-scale batch and streaming processing meets reliable infrastructure.",
  "I care about the unglamorous parts that decide whether a platform survives production: idempotent pipelines, schema evolution, data quality gates, recovery paths and honest observability.",
  "My direction is towards AI infrastructure: the platforms that feature stores, model registries and inference services depend on.",
];

export const aboutAreas = ["Data Engineering", "Distributed Systems", "Cloud Architecture", "Data Platforms", "AI Infrastructure", "Production Engineering"];

export type ExperienceLevel = "hands-on" | "exploring";
export interface ExpertiseItem { name: string; level?: ExperienceLevel }
export interface ExpertiseGroup { id: string; title: string; blurb: string; items: ExpertiseItem[] }
const t = (...names: string[]): ExpertiseItem[] => names.map((name) => ({ name }));

export const expertise: ExpertiseGroup[] = [
  { id: "programming", title: "Programming", blurb: "Languages for pipelines, services and analysis.", items: t("Python", "SQL", "Scala", "Java", "Go") },
  { id: "data", title: "Data Engineering", blurb: "Batch and streaming processing, table formats, orchestration and quality.", items: t("Apache Spark", "PySpark", "Databricks", "Kafka", "Delta Lake", "Apache Iceberg", "Apache Airflow", "dbt", "Snowflake", "Great Expectations") },
  { id: "cloud", title: "Cloud Platforms", blurb: "Managed storage, compute and analytics on AWS and GCP.", items: t("AWS", "GCP", "S3", "EC2", "Glue", "EMR", "BigQuery", "Redshift", "Athena", "Kinesis", "MSK", "Lambda") },
  { id: "infra", title: "Infrastructure Engineering", blurb: "Packaging, orchestration and delivery of data platforms.", items: t("Docker", "Kubernetes", "Terraform", "Linux", "CI/CD", "GitHub Actions") },
  { id: "distributed", title: "Distributed Systems", blurb: "The ideas underneath the tools.", items: t("Partitioning", "Replication", "Fault tolerance", "Event-driven architecture", "Stream processing") },
  { id: "ai", title: "AI Infrastructure", blurb: "Platforms that models depend on. Items marked exploring are being learned, not claimed as hands-on experience.", items: [
    { name: "Feast", level: "hands-on" }, { name: "MLflow", level: "hands-on" }, { name: "FastAPI", level: "hands-on" }, { name: "MLOps", level: "hands-on" },
    { name: "Model deployment", level: "exploring" }, { name: "Inference", level: "exploring" }, { name: "LLM serving", level: "exploring" }, { name: "GPU infrastructure", level: "exploring" },
  ] },
];

/** Used by the AI infrastructure network. `level` separates working experience from what is being explored. */
export interface AiNode { id: string; label: string; short: string; level: ExperienceLevel; detail: string }

export const aiNodes: AiNode[] = [
  { id: "feast", short: "Feast", label: "Feature store (Feast)", level: "hands-on", detail: "Serving consistent features to training and online inference." },
  { id: "mlflow", short: "MLflow", label: "Model tracking (MLflow)", level: "hands-on", detail: "Experiment tracking and model registry." },
  { id: "fastapi", short: "FastAPI", label: "API serving (FastAPI)", level: "hands-on", detail: "HTTP interfaces in front of models and data services." },
  { id: "k8s", short: "Kubernetes", label: "Kubernetes orchestration", level: "hands-on", detail: "Container scheduling, rollout and resource limits." },
  { id: "mlops", short: "MLOps", label: "MLOps pipelines", level: "hands-on", detail: "Automating build, test and release of data and model artefacts with CI/CD." },
  { id: "llm", short: "LLM serving", label: "LLM serving", level: "exploring", detail: "Learning how serving stacks batch, cache and schedule requests." },
  { id: "gpu", short: "GPU infra", label: "GPU infrastructure", level: "exploring", detail: "Learning GPU scheduling, utilisation and cost trade-offs." },
  { id: "inference", short: "Inference", label: "Inference optimisation", level: "exploring", detail: "Latency and throughput trade-offs: batching, quantisation, caching." },
  { id: "monitoring", short: "Monitoring", label: "Model monitoring", level: "exploring", detail: "Drift, quality and cost signals for deployed models." },
];

export type ProjectStatus = "Completed" | "Prototype" | "Learning project" | "In development" | "Paused" | "Planned";
export const statusMeaning: Record<ProjectStatus, string> = {
  Completed: "Finished and verified against its stated scope.",
  Prototype: "A working proof of an idea, not hardened.",
  "Learning project": "Built to learn a technology or technique.",
  "In development": "Under active construction; scope is only partly delivered.",
  Paused: "Work stopped at a stated point and may resume.",
  Planned: "Defined but not yet built.",
};
export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  challenges: string[];
  stack: string[];
  decisions: string[];
  implementation: string[];
  /** Only measurements actually taken and reproducible. Empty means none are claimed. */
  verified: string[];
  /** Honest list of what is NOT done or NOT claimed. */
  limits: string[];
  related: string[];
  repo?: string;
  demo?: string;
  diagram: string[];
}

export const projects: Project[] = [
  {
    slug: "fintech-data-platform",
    title: "Global FinTech Data & AI Platform",
    status: "In development",
    summary: "A phase-gated payments data platform built on synthetic data: generator, PostgreSQL ledger, then streaming, lakehouse, reconciliation and fraud and AML analytics.",
    problem: "Payments data needs a ledger that provably balances, reconciliation across processor, bank and internal records, and test data where every defect is known in advance.",
    challenges: [
      "Keeping the journal provably balanced while still allowing fast bulk loads.",
      "Injecting realistic defects (missing entries, duplicates, late events) that remain fully recoverable, so reconciliation can be scored against ground truth.",
      "Making a multi-million-row generator deterministic: the same seed must give byte-identical output.",
    ],
    stack: ["Python", "PostgreSQL 16", "Parquet", "pytest", "Planned: Kafka, Debezium, Spark, Delta Lake, Airflow, Kubernetes"],
    decisions: [
      "Money is stored as integer minor units; no floating point anywhere in the ledger path.",
      "PostgreSQL is the transactional reference; lakehouse tables are not presented as the operational ledger.",
      "Ground-truth labels are written to a separate folder so detection and reconciliation can be scored against known answers.",
      "The loader commits schema, data and verification in one transaction: all or nothing.",
    ],
    implementation: [
      "Deterministic synthetic generator covering customers, merchants, FX, the authorisation, capture, refund and chargeback lifecycle, settlements and a double-entry journal.",
      "Append-only journal with a commit-time balance check and currency check, enforced inside PostgreSQL.",
      "Least-privilege roles: read-only, application, and an insert-only ledger poster.",
    ],
    verified: [
      "Phases 1 to 3 of 24 are complete (generator and PostgreSQL source system). 58 automated tests pass on Python 3.11 and 3.12.",
      "A 2.04M-transaction synthetic dataset was generated in 18.8 s and loaded into PostgreSQL in 212 s on a 2 vCPU sandbox. Indicative only, not a benchmark.",
    ],
    limits: ["Streaming, CDC, lakehouse, reconciliation, fraud and AML analytics, Kubernetes and cloud phases are not built yet.", "No production deployment and no real customer data: everything is synthetic."],
    related: ["append-only-ledger-postgres", "kafka-delivery-semantics"],
    diagram: ["Synthetic generator", "Parquet", "PostgreSQL ledger", "Reconciliation (planned)", "Fraud and AML (planned)"],
  },
  {
    slug: "global-retail-data-platform",
    title: "Global Retail Data Platform",
    status: "Paused",
    summary: "A US and EU retail medallion lakehouse with privacy handling, slowly changing dimensions and a hardened pipeline engine.",
    problem: "Retail data from two regions must land, deduplicate and model correctly, with erasure support and safe, idempotent reruns.",
    challenges: [
      "Re-delivered or modified source files must not double-load or silently overwrite history.",
      "Concurrent pipeline runs must not corrupt state.",
      "Slowly changing dimensions must stay correct when the same key changes more than once in a day.",
      "Erasure requests have to reach every layer, not just the first.",
    ],
    stack: ["Python", "Parquet", "SCD2 modelling", "dbt models", "Terraform (authored, not applied)", "AWS and Iceberg (design)"],
    decisions: [
      "A content-addressed Bronze registry means a re-delivered file is recognised by its hash rather than its name.",
      "A run lock prevents two pipeline runs from writing at once.",
      "Gold tables are rebuilt incrementally with a look-back window so late-arriving data is picked up.",
    ],
    implementation: ["Production-hardening work completed through its second phase: registry, locking, SCD2 deduplication fix, SQL-safety helpers, broader erasure handling and strict typing."],
    verified: ["137 automated tests pass on Python 3.11 and 3.12, with 96% line coverage, at the end of the second hardening phase."],
    limits: ["Spark parity and all later phases are not started.", "Terraform and AWS definitions are authored but have not been applied to a cloud account."],
    related: ["delta-lake-transaction-log"],
    diagram: ["Sources", "Bronze", "Silver", "Gold", "Analytics"],
  },
  {
    slug: "data-engineering-debugging-lab",
    title: "Data Engineering Debugging Lab",
    status: "In development",
    summary: "A repository of production-style data engineering debugging exercises with reproducible failures, root-cause notes and regression tests.",
    problem: "Engineers learn most from failures that behave like production ones, but most training material hides or simplifies them.",
    challenges: ["Each failure must reproduce the same way every time.", "Each exercise needs a diagnosis path, not just a fix, and a regression test that would have caught it."],
    stack: ["Python", "SQL", "PostgreSQL", "PySpark", "Apache Airflow", "Docker", "pytest"],
    decisions: ["Every exercise carries a broken implementation, diagnostic steps, a root cause, a corrected implementation and a regression test."],
    implementation: ["An exercise repository maintained on GitHub."],
    verified: [],
    limits: ["Verified test results are not published on this site yet."],
    related: ["kafka-delivery-semantics"],
    diagram: ["Broken pipeline", "Diagnose", "Root cause", "Fix", "Regression test"],
  },
  {
    slug: "enterprise-data-quality-platform",
    title: "Enterprise Data Quality Platform",
    status: "Planned",
    summary: "A data quality platform for batch and streaming datasets: declarative rules, validation, reporting and alerting.",
    problem: "Bad data usually reaches consumers silently. Quality has to be checked at the boundaries between layers and reported with the same rigour as pipeline failures.",
    challenges: ["Defining rules that are strict enough to catch real defects without paging people for noise.", "Checking streaming data, where completeness is only meaningful relative to a watermark."],
    stack: ["Great Expectations", "Apache Spark", "Apache Airflow", "Python"],
    decisions: ["Quality gates sit between medallion layers, and a failed gate blocks promotion rather than only logging."],
    implementation: ["Not built yet."],
    verified: [],
    limits: ["This project is planned: nothing here is implemented, and no results are claimed."],
    related: [],
    diagram: ["Source data", "Validation rules", "Quality gate", "Report and alert"],
  },
];

export interface PipelineDetail { title: string; body: string }
export interface PipelineStage { details: PipelineDetail[]; id: string; name: string; short: string; tech: string; purpose: string; flow: string; engineering: string; scalability: string; faultTolerance: string }

export const pipeline: PipelineStage[] = [
  { details: [{ title: "What goes wrong", body: "Schemas change without notice, records arrive twice or late, and fields that were never null start arriving null." },{ title: "How to verify", body: "Profile each source, version its schema, and keep a contract test that fails when a column is added, removed or retyped." },{ title: "Trade-off", body: "Strict contracts catch drift early but slow producers down; loose ones keep teams fast and move the failure downstream." }], id: "sources", name: "Data Sources", short: "Sources", tech: "OLTP databases, APIs, files, events", purpose: "Where business facts originate.", flow: "Emit rows, change events and files.", engineering: "Sources are the contract boundary: version their schemas and never assume they are clean.", scalability: "Scale independently of the platform; pull or push with back-pressure.", faultTolerance: "Sources fail and re-send: ingestion must tolerate gaps, duplicates and late data." },
  { details: [{ title: "What goes wrong", body: "Connectors restart and re-read data, so the same row can land twice; a long outage creates a backlog that arrives out of order." },{ title: "How to verify", body: "Replay a window on purpose and check row counts and totals against the source." },{ title: "Trade-off", body: "Log-based capture sees every change including deletes but needs database privileges and careful offset handling; periodic snapshots are simpler and miss intermediate states." }], id: "ingestion", name: "Data Ingestion", short: "Ingestion", tech: "Batch loaders, CDC connectors", purpose: "Capture data without changing the source's behaviour.", flow: "Source to durable landing zone or log.", engineering: "Keep raw data unmodified and record provenance. Separate capture from transformation.", scalability: "Parallelise by table, partition or file.", faultTolerance: "Idempotent retries and resumable offsets." },
  { details: [{ title: "What goes wrong", body: "Hot partitions from a skewed key, consumer lag during rebalances, and duplicate processing after a crash between processing and offset commit." },{ title: "How to verify", body: "Watch consumer lag per partition, and kill a consumer mid-batch to confirm the sink tolerates the replay." },{ title: "Trade-off", body: "More partitions raise parallelism but add rebalance cost and weaken global ordering, which exists only within a partition." }], id: "kafka", name: "Apache Kafka", short: "Kafka", tech: "Partitioned, replicated log", purpose: "Decouple producers from consumers and buffer bursts.", flow: "Producers append to partitions; consumer groups read at their own pace.", engineering: "Key choice sets ordering and skew. Delivery is at-least-once unless the whole path is designed otherwise.", scalability: "More partitions and brokers raise throughput; consumers scale to the partition count.", faultTolerance: "Replication factor and in-sync replicas decide what survives a broker loss." },
  { details: [{ title: "What goes wrong", body: "Skewed joins leave one task running for hours, large shuffles spill to disk, and unbounded streaming state grows until executors fail." },{ title: "How to verify", body: "Read the stage view for skewed task times, set watermarks on stateful operators, and restart from a checkpoint in a test." },{ title: "Trade-off", body: "Bigger executors reduce shuffle but make each failure costlier; many small executors do the opposite." }], id: "spark", name: "Apache Spark", short: "Spark", tech: "Batch and structured streaming", purpose: "Distributed transformation, joins and aggregation.", flow: "Read from the log or lake, transform, write transactionally.", engineering: "Watch shuffles, skew and state size. Checkpoints make restarts safe only with idempotent sinks.", scalability: "Add executors; fix skew before adding hardware.", faultTolerance: "Lineage recomputes lost tasks; checkpoints restore streaming state." },
  { details: [{ title: "What goes wrong", body: "Streaming writes create thousands of tiny files, queries scan far more than they need, and storage grows because old versions are never cleaned up." },{ title: "How to verify", body: "Track file counts and sizes per partition, and compare scanned bytes to returned bytes for common queries." },{ title: "Trade-off", body: "Partitioning finely speeds selective queries and multiplies small files; coarse partitions do the reverse." }], id: "lakehouse", name: "Data Lakehouse", short: "Lakehouse", tech: "Object storage with open table formats", purpose: "Cheap, durable storage with warehouse-like tables.", flow: "Spark commits files and a metadata log in one atomic step.", engineering: "Compact small files, partition for query patterns, retain history deliberately.", scalability: "Storage and compute scale separately.", faultTolerance: "Atomic commits; time travel allows recovery from bad writes." },
  { details: [{ title: "What goes wrong", body: "Two writers change the same files and one fails; a schema change breaks downstream readers; vacuuming removes versions someone still needed." },{ title: "How to verify", body: "Test concurrent writers, a schema evolution step and a restore to a previous version before you rely on them." },{ title: "Trade-off", body: "Delta and Iceberg both give ACID tables; the choice usually comes down to engine support, catalog strategy and operational familiarity." }], id: "tables", name: "Iceberg / Delta Lake", short: "Iceberg / Delta", tech: "Table format and transaction log", purpose: "ACID tables, schema evolution and time travel on files.", flow: "Writers add snapshots; readers see a consistent version.", engineering: "Concurrent writers need conflict handling. Choose a format for engine support and operational fit.", scalability: "Metadata pruning keeps planning fast on large tables.", faultTolerance: "Snapshot isolation; a failed write leaves the previous version intact." },
  { details: [{ title: "What goes wrong", body: "Joins fan out and double-count, late data changes yesterday's totals, and a silent type change shifts a metric nobody notices." },{ title: "How to verify", body: "Reconcile totals to the source after every layer, and test uniqueness and referential integrity as assertions that fail the run." },{ title: "Trade-off", body: "Incremental models are cheap and can drift; full rebuilds are slow and self-correcting." }], id: "transform", name: "Data Transformation", short: "Transformation", tech: "SQL models, tests, orchestration", purpose: "Turn raw records into trusted, modelled datasets.", flow: "Bronze to Silver to Gold, with quality gates between layers.", engineering: "Test uniqueness, referential integrity and reconciliation to the source.", scalability: "Incremental models and partition-aware runs.", faultTolerance: "Rerunnable, idempotent steps with clear failure ownership." },
  { details: [{ title: "What goes wrong", body: "Training and serving compute a feature differently, dashboards read half-loaded data, and stale features go unnoticed." },{ title: "How to verify", body: "Compare online and offline feature values on the same entities, and alert on data freshness rather than only on job success." },{ title: "Trade-off", body: "Serving stale-but-correct data is usually safer than serving fresh-but-wrong data; decide that explicitly." }], id: "apps", name: "Analytics & AI Applications", short: "Analytics & AI", tech: "BI, feature stores, model serving", purpose: "Where data creates value.", flow: "Query models, serve features, feed inference.", engineering: "Online and offline features must agree; track data freshness as an SLO.", scalability: "Cache hot reads, isolate heavy analytical workloads.", faultTolerance: "Degrade to stale-but-correct data rather than serving wrong data." },
];

export const distributedTopics = [
  "Distributed computing", "Horizontal scalability", "Data partitioning", "Replication", "Fault tolerance", "Event-driven architecture", "Stream processing", "High availability",
] as const;

export const homeGraphNodes = [
  { id: "ingest", label: "Ingestion" },
  { id: "process", label: "Processing" },
  { id: "storage", label: "Storage" },
  { id: "orchestrate", label: "Orchestration" },
  { id: "cloud", label: "Cloud" },
  { id: "ai", label: "AI Infrastructure" },
] as const;

export interface Employment { company: string; role: string; period: string; responsibilities: string[]; achievements: string[] }
/** Employment history is rendered only for entries the owner adds here. Nothing is assumed or invented. */
export const employment: Employment[] = [];

export const productionStack = ["Apache Spark", "PySpark", "Spark SQL", "Scala", "Python", "Delta Lake", "Databricks", "Apache Kafka", "Snowflake", "Apache Airflow", "dbt", "AWS", "Docker", "Kubernetes", "Terraform", "Great Expectations", "GitHub Actions"];

export const distributedExplain: Record<(typeof distributedTopics)[number], string> = {
  "Distributed computing": "Work is split across machines that coordinate over a network; the hard part is that any of them, or the network, can fail independently.",
  "Horizontal scalability": "Capacity grows by adding nodes rather than enlarging one. It only works if the data and the work can be divided.",
  "Data partitioning": "A key is hashed to a partition so data and load spread across nodes. Poor keys create hot partitions and skew.",
  "Replication": "Each partition is copied to several nodes so a node loss does not lose data. Copies must be kept consistent.",
  "Fault tolerance": "The system keeps serving correct results while components fail, by detecting failure and routing around it.",
  "Event-driven architecture": "Components communicate through durable events, which decouples producers from consumers and allows replay.",
  "Stream processing": "Events are processed continuously with state and time semantics: windows, watermarks and late data.",
  "High availability": "Redundancy removes single points of failure. Availability is bought with replication cost and consistency trade-offs.",
};
