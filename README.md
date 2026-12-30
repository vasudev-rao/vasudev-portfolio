# VASUDEVRAO — 3D Data Engineering Portfolio

Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS · React Three Fiber / Three.js · Framer Motion · MDX blog.

## Run
```bash
npm install
cp .env.example .env.local      # fill in the channels you want shown
npm run dev                      # http://localhost:3000
npm run build && npm start       # production
npm run typecheck && npm run lint && npm test
PW_CHROMIUM_PATH=/path/to/chrome npm run test:e2e   # omit the variable if `npx playwright install chromium` was run
```

## What is configured, and what is deliberately not shown
The site never ships invented facts or links. Optional items render only when real:

| Item | How to enable |
|---|---|
| Email, GitHub, LinkedIn, contact link | `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_CONTACT_URL` |
| Download Resume button | put `public/resume.pdf` in place (button appears automatically) |
| Employment timeline | add entries to `employment` in `src/lib/content.ts` |
| Project repository / live demo links | set `repo` / `demo` on a project in `src/lib/content.ts` |
| Blog posts | add `.mdx` files to `src/content/blog/` with `title`, `description`, `date`, `category`, `tags` front matter |

All factual claims live in `src/lib/content.ts` and are covered by tests.

## Structure
`src/components/hero` 3D scene and hero · `src/components/viz` pipeline, cluster-failover and AI network · `src/components/sections` page sections · `src/lib` content, scene layout, cluster model, blog loader · `tests/unit` Vitest · `tests/e2e` Playwright.

See `docs/DEPLOYMENT.md` and `docs/TEST_REPORT.md`.
