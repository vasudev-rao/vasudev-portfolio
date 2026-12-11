# VASUDEVRAO — Premium Data Platform Engineering Portfolio

A responsive personal portfolio built with Next.js App Router, React, TypeScript and CSS. The visual system retains the deep navy background, soft-white typography, rose accent (`#CB7087`) and royal-blue cursor spotlight.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production verification

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

The production build is served at http://localhost:3000.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js**.
4. Use the default build command (`npm run build`) and output settings.
5. Deploy, then add `vasudevarao.com` and `www.vasudevarao.com` under **Project → Settings → Domains**.
6. Set the preferred canonical domain and configure the DNS records Vercel displays.
7. Redeploy after connecting the domain.

No environment variables are required by this starter. The `@/*` TypeScript alias maps to `src/`.

## SEO included

- Page title, description, keywords, canonical URL and robots directives
- Open Graph and Twitter metadata
- Generated Open Graph social-sharing image
- `sitemap.xml` and `robots.txt`
- Person structured data (JSON-LD)
- Semantic page sections, navigation labels and accessible link names
- Custom SVG site icon

## Where to edit content

- `src/lib/site.ts` — name, email, verified GitHub and LinkedIn URLs, and site URL (single source of truth)
- `src/data/projects.ts` — projects (add an `href` per project once its repo URL is ready)
- `src/data/experience.ts` — add verified roles; while empty, the Experience section and nav link are hidden
- `src/data/skills.ts` — toolbox and headline technologies

## Before publishing

- Project entries are presented as reference projects until individual repository URLs are available. Add verified repository links when ready.
- Add your verified employment history to `src/data/experience.ts` when ready; the section remains hidden until then.
- Confirm `public/resume.pdf` is the latest résumé.
- Add real project outcomes and metrics only when you can substantiate them.
- In Vercel: add `vasudevarao.com` and `www.vasudevarao.com`; `www` is canonical and the apex redirects to it (also enforced in `next.config.mjs`).
- Vercel Analytics and Speed Insights are included; enable them in the project dashboard.

## Notes

This project does not include fabricated employment details, project metrics, testimonials or certifications. Search engines may take time to crawl and index a newly deployed site; metadata and structured data improve discoverability but do not guarantee rankings.
