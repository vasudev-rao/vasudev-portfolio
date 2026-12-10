// Profile, navigation and contact details.

export const profile = {
  name: "Vasudev Rao",
  brand: "Vasudevarao",
  logo: "VASUDEVARAO",
  role: "Senior Data Engineer",
  seoTitle: "Vasudevarao | Data Engineer & Data Platform Engineer",
  seoDescription:
    "Explore Vasudevarao's Data Engineering portfolio featuring scalable data pipelines, distributed systems, cloud data platforms, PySpark, Apache Spark, AWS and modern data engineering projects.",
  siteUrl: "https://www.vasudevarao.com",
  headline: "I build data systems that scale to billions",
  positioning: "Senior Data Engineer | Real-time Pipelines | Distributed Systems | Lakehouse Architectures",
  intro:
    "Senior Data Engineer with 6+ years of experience building scalable data pipelines and distributed systems. I specialize in real-time pipelines, distributed systems and lakehouse architectures, with deep experience in Spark, Databricks and Kafka.",
  availability: "Available for senior data engineering roles",
  ctaText: "Discuss your architecture and production-grade data systems.",
  location: "Bengaluru, India",
  timezone: "IST (UTC +5:30)",
  responseTime: "Under 24h",
  // Aliases / UI strings used by the page templates.
  title: "Vasudevarao | Data Engineer & Data Platform Engineer",
  url: "https://www.vasudevarao.com",
  yearsLabel: "6+ years",
  status: "Available for senior data engineering roles",
  resume: "",
  // Shown under the projects list and on each case study.
  contentNote:
    "Project descriptions and metrics should be verified against supporting implementation evidence before publication.",
  // The original site leaves some case-study sections empty. false = hide them instead of showing a placeholder.
  showPendingSections: false,
};

export const contact = {
  email: "contact@vasudevarao.com",
  github: "https://github.com/vasudev-rao",
  githubHandle: "vasudev-rao",
  linkedin: "https://linkedin.com/in/vasudeva-rao-15b44a392",
  whatsapp: "https://wa.me/919019942626",
  whatsappDisplay: "+91 90199 42626",
  // The original site links its resume PDF here. Drop a copy in /public and
  // change this to "/Vasudev_Rao_Resume.pdf" if you want to self-host it.
  resume: "",
  headline: "Let's build something scalable",
  intro: "Discuss your architecture and production-grade data systems. I respond within 24 hours.",
  seeking: [
    { title: "Senior / Staff Data Engineering", type: "Full-time roles" },
    { title: "Data Platform Architecture", type: "Consulting" },
    { title: "Mentorship & Speaking", type: "Community" },
  ],
  formFields: ["Name", "Email", "Subject", "Message"],
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#architecture", label: "Architecture" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

// Technologies shown on the original homepage.
export const heroTech = [
  "Snowflake",
  "Apache Kafka",
  "Delta Lake",
  "Apache Spark",
  "Apache Flink",
  "Kubernetes",
  "Terraform",
  "Airflow",
  "Trino",
  "BigQuery",
  "Redshift",
  "FastAPI",
  "Databricks",
];

// Headline numbers. Each one is taken from a project/experience result on the
// original site (the homepage counters did not render their digits when read).
export const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "10M+", label: "Events/day streamed (Kafka → Spark pipeline)" },
  { value: "100TB+", label: "Warehouse data migrated" },
  { value: "99.9%", label: "Uptime / SLA target" },
];

export const principles = [
  {
    title: "Reliability First",
    icon: "bi-shield-check",
    accent: "teal",
    description:
      "Systems designed for a 99.9% SLA, with observability, alerting and documented recovery paths.",
  },
  {
    title: "Scalable by Design",
    icon: "bi-arrows-angle-expand",
    accent: "purple",
    description:
      "Architecture meant to scale from gigabytes to petabytes without rebuilding the foundation.",
  },
  {
    title: "Deep Observability",
    icon: "bi-activity",
    accent: "coral",
    description:
      "Metrics, distributed tracing and cost visibility across every layer of the platform.",
  },
];
