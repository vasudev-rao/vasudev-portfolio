# Vasudevarao — Single-page Portfolio

A Next.js App Router portfolio using a warm editorial visual system.

## Design
- Warm cream canvas: `#F2EDE1`
- Terracotta: `#D77C5C`
- Sky blue: `#83C5DF`
- Mustard: `#E9B94F`
- Sage: `#86A783`
- Playfair Display headings and DM Sans body typography
- Continuous sections, thin dividers, no dashboard/card-grid layout

## Sections
Home, About, Skills, Projects, Architecture, Experience, Contact.

## Blog removal
The Blog page, Blog Admin, admin APIs, blog storage, blog data and Markdown blog content have been removed from this project. The navigation is now anchor-based and scrolls within the homepage.

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js.
4. Build command: `next build` (or the default).
5. Deploy and connect your custom domain.

No database or blog backend is required for this single-page portfolio.

## Before publishing
Review profile details, experience, project metrics, GitHub repository links, résumé URL, email and social links in `data/` and `public/`. Ensure all claims and project metrics accurately reflect your work.

## Four-colour identity
- Foundations: `#D77B5A`
- Pipelines: `#82C2DD`
- Platforms: `#E7B84F`
- Engineering Practice: `#87A580`

These accents are used across the skills roadmap and section-level editorial markers, with the warm cream canvas retained throughout.

## Version 034 enhanced visual direction
Primary headings use charcoal with terracotta emphasis. The four discipline colours remain concentrated in the skills roadmap and restrained interface accents. The continuous warm-cream single-page layout is retained.

## Global-quality refinements
- Editorial Version 034 visual direction retained.
- Project rows now expose separate case-study and GitHub-profile links.
- Added sitemap.xml and robots.txt routes for search discovery.
- Added visible keyboard focus styling and clearer mobile project actions.
- Kept the Blog and Blog Admin removed as requested.

## Content integrity
Project metrics and experience descriptions are portfolio claims carried over from the supplied/current site content. Verify every metric, role, date and result against evidence before using the site in job applications. GitHub links currently point to the GitHub profile rather than individual project repositories where no repository URL was supplied.

## Architecture illustration refinement
The system architecture section now uses a larger, responsive reference diagram with clearer ingest, processing, lakehouse storage and consumption stages, plus a governance and quality plane. It uses the four-colour brand palette and reduced-motion support.


## SEO implementation
- Unique descriptive page title and meta description.
- Canonical URL and India-English locale metadata.
- Open Graph and X/Twitter summary metadata.
- Person, WebSite and ProfilePage JSON-LD structured data.
- Search-engine robots metadata, `/robots.txt` and `/sitemap.xml`.
- Search-intent language in the visible homepage H1 and introduction.
- Descriptive technology and location context, without hidden keyword blocks.

## Before launch: SEO checklist
1. Verify ownership of your domain in Google Search Console and Bing Webmaster Tools.
2. Submit `/sitemap.xml`.
3. Confirm the preferred HTTPS hostname redirects consistently to the canonical URL.
4. Add a real 1200 × 630 social preview image if you want a branded large social card.
5. Check all project claims, external links, résumé URL and contact details.
6. Run Lighthouse and validate structured data after deployment.
7. Add individual project pages with unique titles, descriptions and canonical URLs if you later expand beyond the single-page portfolio.

SEO does not guarantee rankings. Search visibility depends on content quality, crawlability, external references, performance and ongoing updates.

## Navigation refresh
Premium compact floating navigation with cream glass surface, charcoal wordmark, terracotta brand accent, rounded active-section pill, dark Connect action and a two-column mobile dropdown. Active links no longer use underline indicators.

## Navbar reference update
The navigation now follows the clean horizontal structure of shivafeb17.com: wordmark on the left, section links aligned to the right, and a distinct Hire Me call to action. Mobile collapses to a simple stacked dropdown. The site's own warm cream and terracotta palette is retained rather than copying the reference site's branding.
