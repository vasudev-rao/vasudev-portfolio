import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.vasudevarao.com";
const title = "Vasudev Rao | Data Platform Engineer";
const description =
  "Portfolio of Vasudev Rao, a Data Platform Engineer focused on data engineering, distributed systems, cloud data platforms, Apache Spark, Databricks and AWS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Vasudev Rao"
  },
  description,
  applicationName: "VASUDEVRAO",
  authors: [{ name: "Vasudev Rao", url: siteUrl }],
  creator: "Vasudev Rao",
  publisher: "Vasudev Rao",
  keywords: [
    "Vasudev Rao", "Data Platform Engineer", "Data Engineer",
    "Data Engineering Portfolio", "Apache Spark", "PySpark",
    "Databricks", "AWS", "Delta Lake", "Apache Kafka",
    "Apache Airflow", "Distributed Systems", "Data Lakehouse"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "VASUDEVRAO",
    title,
    description,
    locale: "en_IN"
  },
  twitter: {
    card: "summary",
    title,
    description
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  category: "technology",
  icons: {
    icon: "/icon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
