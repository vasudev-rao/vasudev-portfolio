import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import { profile } from "@/data/profile";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroScreen from "@/components/IntroScreen";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "Vasudev Rao | Data Engineer & Data Platform Engineer in Bengaluru",
    template: "%s | Vasudev Rao",
  },
  description:
    "Vasudev Rao is a Data Engineer in Bengaluru, India, focused on Apache Spark, PySpark, Kafka, Databricks, Delta Lake, AWS and scalable batch and streaming data platforms. Explore engineering projects, architecture and experience.",
  applicationName: "Vasudev Rao Portfolio",
  authors: [{ name: "Vasudev Rao", url: profile.siteUrl }],
  creator: "Vasudev Rao",
  publisher: "Vasudev Rao",
  category: "technology",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
  keywords: [
    "Vasudev Rao",
    "Data Engineer",
    "Senior Data Engineer",
    "Data Platform Engineer",
    "Data Engineering Portfolio",
    "Data Engineer Bengaluru",
    "Data Engineer India",
    "Apache Spark",
    "PySpark",
    "Apache Kafka",
    "Databricks",
    "Delta Lake",
    "AWS Data Engineering",
    "Streaming Data Pipelines",
    "Batch Data Pipelines",
    "Lakehouse Architecture",
    "Distributed Systems",
    "ETL",
    "Data Platform Architecture",
  ],
  openGraph: {
    title: "Vasudev Rao | Data Engineer & Data Platform Engineer",
    description:
      "Explore Vasudev Rao's data engineering portfolio: scalable batch and streaming pipelines, distributed systems, lakehouse architecture, Spark, Kafka, Databricks and AWS.",
    url: "/",
    siteName: "Vasudev Rao — Data Engineering Portfolio",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Vasudev Rao | Data Engineer & Data Platform Engineer",
    description:
      "Data Engineering portfolio covering Spark, Kafka, Databricks, Delta Lake, AWS and scalable data platforms.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F2EDE1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <IntroScreen />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${profile.siteUrl}/#vasudev-rao`,
                  name: "Vasudev Rao",
                  url: profile.siteUrl,
                  jobTitle: "Data Engineer",
                  description:
                    "Data Engineer focused on distributed data systems, batch and streaming pipelines, lakehouse architecture and cloud data platforms.",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Bengaluru",
                    addressRegion: "Karnataka",
                    addressCountry: "IN",
                  },
                  sameAs: [
                    "https://github.com/vasudev-rao",
                    "https://linkedin.com/in/vasudeva-rao-15b44a392",
                  ],
                  knowsAbout: [
                    "Data Engineering",
                    "Apache Spark",
                    "PySpark",
                    "Apache Kafka",
                    "Databricks",
                    "Delta Lake",
                    "AWS",
                    "Distributed Systems",
                    "Streaming Data Pipelines",
                    "Lakehouse Architecture",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${profile.siteUrl}/#website`,
                  url: profile.siteUrl,
                  name: "Vasudev Rao — Data Engineering Portfolio",
                  description:
                    "Professional portfolio of Vasudev Rao, Data Engineer and Data Platform Engineer.",
                  inLanguage: "en-IN",
                  publisher: { "@id": `${profile.siteUrl}/#vasudev-rao` },
                },
                {
                  "@type": "ProfilePage",
                  "@id": `${profile.siteUrl}/#profile`,
                  url: profile.siteUrl,
                  name: "Vasudev Rao — Data Engineering Portfolio",
                  mainEntity: { "@id": `${profile.siteUrl}/#vasudev-rao` },
                  isPartOf: { "@id": `${profile.siteUrl}/#website` },
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
