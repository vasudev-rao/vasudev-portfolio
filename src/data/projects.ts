export type Project = {
  title: string;
  status: string;
  description: string;
  focus: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Real-Time Fraud Detection Pipeline",
    status: "PROJECT CONCEPT",
    description:
      "A streaming architecture concept for ingesting transaction events, applying event-time processing and producing risk signals for downstream consumers.",
    focus: "Event ingestion · stream processing · reliability · low-latency delivery",
    tags: ["Apache Kafka", "Apache Spark", "Python", "AWS"],
  },
  {
    title: "Hive to AWS Data Lake Migration",
    status: "MIGRATION BLUEPRINT",
    description:
      "A migration blueprint covering source assessment, data transfer, validation, partition strategy and modernization of Hive datasets toward an Apache Iceberg lakehouse on AWS.",
    focus: "Migration planning · data validation · partitioning · lakehouse modernization",
    tags: ["Apache Hive", "Amazon S3", "AWS Glue", "Apache Iceberg", "Spark"],
  },
  {
    title: "Netflix Movie Data Platform",
    status: "ANALYTICS PROJECT",
    description:
      "An end-to-end analytics project using public movie metadata to explore ingestion, transformation, data quality and curated analytical datasets.",
    focus: "Batch ingestion · SQL transformations · data quality · analytics modeling",
    tags: ["Python", "SQL", "Apache Spark", "Airflow"],
  },
  {
    title: "Enterprise Lakehouse Platform",
    status: "REFERENCE ARCHITECTURE",
    description:
      "A reference architecture for layered data processing, reliable lakehouse tables, orchestration, governance and analytics-ready data products.",
    focus: "Medallion architecture · Delta Lake · orchestration · governance",
    tags: ["Databricks", "Delta Lake", "dbt", "AWS"],
  },
  {
    title: "Credit Risk Scoring Platform",
    status: "DATA PLATFORM CONCEPT",
    description:
      "A data engineering foundation for preparing financial features, validating source data and delivering governed datasets to downstream risk models.",
    focus: "Feature preparation · data quality · lineage · governed data products",
    tags: ["PySpark", "SQL", "Delta Lake", "MLflow"],
  },
  {
    title: "Cloud Data Cost Optimization",
    status: "FINOPS CONCEPT",
    description:
      "A platform engineering concept focused on workload visibility, storage lifecycle policies, compute utilization and data pipeline cost controls.",
    focus: "Workload observability · storage lifecycle · compute efficiency · cost governance",
    tags: ["AWS", "Python", "FinOps", "Monitoring"],
  }
];
