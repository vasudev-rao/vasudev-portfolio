# VASUDEVRAO — Data Engineering Portfolio

A responsive personal portfolio built with Next.js App Router, React, TypeScript and CSS. The visual system uses a Fedora-inspired charcoal palette, Fedora-blue interaction accents, Red Hat Display headings and Open Sans body typography.

## Requirements

- Node.js 24 (see `.nvmrc` and `package.json`)
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify before deployment

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the framework preset as **Next.js** and the root directory as `./`.
4. Use `npm run build`; leave the output directory at its default.
5. Add `www.vasudevarao.com` and `vasudevarao.com` under Project Settings → Domains.
6. Follow the DNS instructions shown by Vercel.

## Content structure

- `src/lib/site.ts` — name, role, email, website and social profile URLs.
- `src/data/projects.ts` — project descriptions, scope labels, engineering focus and technologies.
- `src/data/experience.ts` — verified employment history. The Experience section remains hidden until real roles are added.
- `src/data/skills.ts` — skills and headline technologies.
- `public/resume.pdf` — résumé PDF.

## Publishing checklist

- Add a dedicated GitHub repository URL to each project when that repository is public and ready.
- Add verified employment history; do not publish placeholder companies, dates or job titles.
- Replace project concepts and blueprints with implemented work as each repository becomes available.
- Add architecture diagrams, setup instructions, tests and screenshots to each project README.
- Publish performance metrics only when measured and reproducible.
- Confirm the résumé PDF is current and that all contact/social links work.

Project cards are deliberately labelled as concepts, blueprints or analytics work to avoid implying that every item is a completed production deployment. No employment history, project metrics, testimonials or certifications have been invented.

## Included platform features

- Next.js metadata, canonical URL, Open Graph and Twitter metadata
- Sitemap, robots file and Person structured data
- Accessible section navigation and responsive layout
- Vercel Analytics and Speed Insights integrations
- GitHub Actions workflow for lint, typecheck and production build
