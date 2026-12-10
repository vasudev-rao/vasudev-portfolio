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
npx tsc --noEmit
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

No environment variables are required by this starter.

## SEO included

- Page title, description, keywords, canonical URL and robots directives
- Open Graph and Twitter metadata
- Generated Open Graph social-sharing image
- `sitemap.xml` and `robots.txt`
- Person structured data (JSON-LD)
- Semantic page sections, navigation labels and accessible link names
- Custom SVG site icon

## Before publishing

- Confirm the email address and GitHub URL in `src/app/page.tsx`.
- WhatsApp currently opens WhatsApp with a prefilled message but no fixed recipient. Add your international-format phone number to the `wa.me` URL if you want direct chat.
- Replace the project links that currently point to the GitHub profile with each project's actual repository URL.
- Replace the Experience placeholder with verified employment history and achievements.
- Confirm that `public/resume.pdf` is the latest résumé.
- Add real project outcomes and metrics only when you can substantiate them.

## Notes

This project does not include fabricated employment details, project metrics, testimonials or certifications. Search engines may take time to crawl and index a newly deployed site; metadata and structured data improve discoverability but do not guarantee rankings.
