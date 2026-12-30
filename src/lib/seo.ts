import type { Metadata } from "next";
import { site } from "./site";

/** The site-wide social card (src/app/opengraph-image.tsx). Pages that set their own openGraph must repeat it, because Next replaces rather than merges that object. */
const IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Data Engineer & Distributed Systems Engineer` };

export function pageMeta(o: { title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string; tags?: string[] }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: { type: o.type ?? "website", url: `${site.url}${o.path}`, siteName: site.name, title: o.title, description: o.description, locale: "en_US", images: [IMAGE], ...(o.publishedTime ? { publishedTime: o.publishedTime, authors: [site.fullName] } : {}), ...(o.tags?.length ? { tags: o.tags } : {}) },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [IMAGE.url] },
  };
}

/** JSON-LD breadcrumb trail. Items are [name, path]. */
export function breadcrumbLd(items: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })) };
}

/** Serialises JSON-LD safely for inline script tags. */
export const ld = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");
