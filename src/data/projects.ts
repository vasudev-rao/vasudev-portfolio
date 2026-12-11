export type Project = {
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Real-Time Fraud Detection Pipeline",
    description:
      "A streaming data platform concept for ingesting transaction events, processing them with distributed compute, and making risk signals available to downstream services.",
    tags: ["Kafka", "Spark", "Python", "AWS"],
  },
  {
    title: "Hive to AWS Data Lake Migration",
    description:
      "A migration project covering source assessment, data transfer, validation, partition strategy and modernization of Hive tables toward an Apache Iceberg lakehouse on AWS.",
    tags: ["Hive", "S3", "AWS Glue", "Iceberg", "Spark"],
  },
  {
    title: "Netflix Movie Data Platform",
    description:
      "An end-to-end analytics project exploring ingestion, transformation, data quality and curated datasets using public movie metadata.",
    tags: ["Python", "SQL", "Spark", "Airflow"],
  },
  {
    title: "Enterprise Lakehouse Platform",
    description:
      "A reference implementation for layered data processing, table reliability, orchestration, governance and analytics-ready data products.",
    tags: ["Databricks", "Delta Lake", "dbt", "AWS"],
  },
  {
    title: "Credit Risk Scoring Platform",
    description:
      "A data engineering foundation for preparing financial features, tracking data quality and serving governed datasets to risk models.",
    tags: ["PySpark", "SQL", "Delta Lake", "MLflow"],
  },
  {
    title: "Cloud Data Cost Optimization",
    description:
      "A platform engineering project focused on workload visibility, storage lifecycle, compute utilization and data pipeline cost controls.",
    tags: ["AWS", "Python", "FinOps", "Monitoring"],
  }
];
