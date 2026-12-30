# Deploying to Vercel

## What is already prepared
- `engines.node = 22.x` and `.nvmrc` pin Node 22 (Vercel's default for new projects). Locally use Node 22 too (`nvm install 22 && nvm use`); Node 20 runs the site but some dev tools (vitest, axe, camera-controls) warn.
- `vercel.json` sets the framework, `npm ci` and `npm run build`. `package-lock.json` must be committed.
- Preview deployments are automatically `noindex` and publish no sitemap (`VERCEL_ENV`); production is indexable with `sitemap.xml`.
- Fully static output, self-hosted fonts, security headers in `next.config.mjs`, no secrets in the code.
- `.github/workflows/ci.yml` runs typecheck, lint, unit tests, build and the Playwright suite on every push and pull request.

## Steps
1. Create a GitHub repo and push (`.env.local` is git-ignored; never commit secrets).
2. Vercel: **Add New, Project**, import the repo. Leave the detected Next.js settings as they are.
3. **Settings, Environment Variables** (Production and Preview): `NEXT_PUBLIC_SITE_URL=https://vasudevarao.com`, plus whichever of `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_CONTACT_URL` you want shown. These values are public by design (they end up in the page).
4. Optional: add `public/resume.pdf` before deploying to show the Download Resume button.
5. **Settings, Domains**: add `vasudevarao.com` and `www`, then set the DNS records Vercel displays. If this replaces your existing vasudevarao.com site, switch the domain only after checking the preview.
6. Deploy. Then verify on the live URL: `/robots.txt` (Allow, Sitemap), `/sitemap.xml`, `/opengraph-image`, a blog post, and the hero on a phone and a laptop. Run Lighthouse against the live URL.

## CLI alternative
`npm i -g vercel && vercel` (preview) then `vercel --prod`.

## Status
Verified: a clean `npm ci` and `next build` on Node 22 with `VERCEL=1` for both preview and production settings, and the resulting robots output. Not verified: an actual Vercel deployment, the domain, or DNS (they need your account).

## Official channels and the GitHub repository list

- LinkedIn and GitHub default to the official profile URLs in `src/lib/site.ts`; env vars only override them.
- **The email address is set through `NEXT_PUBLIC_CONTACT_EMAIL`** (Vercel, Settings, Environment Variables, Production and Preview, and `.env.local` for local work). Until it is set, the email icon, mailto links and copy button are not rendered.
- The Open Source section calls the public GitHub API (`/users/vasudev-rao/repos`) on the server at build time and revalidates hourly. Forks, archived and private repos are filtered out. If the API fails or is rate limited the section shows a fallback and the build still succeeds. `GITHUB_TOKEN` is optional and server-side only.

## Vercel and SEO checklist

1. Import the repo in Vercel (framework Next.js is detected; `vercel.json` pins `npm ci` and `npm run build`). Node 22.
2. Environment variables (Production and Preview): `NEXT_PUBLIC_SITE_URL=https://vasudevarao.com`, `NEXT_PUBLIC_CONTACT_EMAIL`, optional `GOOGLE_SITE_VERIFICATION`, optional `GITHUB_TOKEN`.
3. Domains: add `vasudevarao.com` and `www.vasudevarao.com`. Redirects live **only** in Vercel Settings, Domains (not in `vercel.json`), so the two cannot loop. Set `vasudevarao.com` to serve Production with no redirect, and set `www.vasudevarao.com` to redirect (308) to `vasudevarao.com`. The site's canonical URLs, sitemap and Open Graph tags all use the apex.
4. Preview deployments are automatically `noindex` and `Disallow: /`; only Production is indexable.
5. After the first production deploy: submit `https://vasudevarao.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and test the home page with the Rich Results Test.
6. RSS: `https://vasudevarao.com/blog/feed.xml` (advertised in the page head).

What the code already provides: unique title, description, canonical, Open Graph and Twitter tags (with the social card) on every page; JSON-LD for WebSite, Person, BlogPosting and BreadcrumbList; sitemap with project and article URLs; robots.txt; HSTS and other security headers; optional `seoTitle` in post front matter to keep titles under about 60 characters.

Not something code can do: rankings, indexing speed and backlinks are outside this repository's control, and no ranking claim is made.
