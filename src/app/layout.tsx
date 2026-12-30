import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { ld } from "@/lib/seo";

const inter = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", variable: "--font-inter", display: "swap", weight: "100 900" });
const mono = localFont({ src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", variable: "--font-mono", display: "swap", weight: "100 800" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | VASUDEVRAO" },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: ["data engineer", "distributed systems", "Apache Spark", "Apache Kafka", "Delta Lake", "lakehouse", "data platform", "AI infrastructure", "cloud data engineering", "Bengaluru"],
  alternates: { canonical: "/", types: { "application/rss+xml": "/blog/feed.xml" } },
  formatDetection: { telephone: false, email: false, address: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: { type: "website", url: site.url, siteName: site.name, title: site.title, description: site.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sameAs = [site.github, site.linkedin].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": `${site.url}/#person` } },
      { "@type": "Person", "@id": `${site.url}/#person`, name: site.fullName, url: site.url, jobTitle: "Senior Data Engineer", address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" }, knowsAbout: ["Data engineering", "Distributed systems", "Apache Spark", "Apache Kafka", "Delta Lake", "Cloud data platforms", "AI infrastructure"], ...(sameAs.length ? { sameAs } : {}) },
    ],
  };
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
