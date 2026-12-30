# Test report (premium refinement)

> **Verification note for this ZIP:** the results below are previously recorded project results, not a fresh run performed during this archive review. A clean dependency install could not be completed in the review environment because `npm ci` timed out. Re-run the commands in the README after extracting this ZIP.

Run on Node 22, 2 vCPU sandbox, local production server, software WebGL. Not field data.

| Check | Result |
|---|---|
| `tsc --noEmit` (strict) | pass |
| `eslint src tests --max-warnings 0` | pass |
| Vitest | 53 passed |
| Playwright e2e (Chromium only) | 41 passed (run with a test-only `NEXT_PUBLIC_CONTACT_EMAIL` so the email path executes) |
| `next build` | pass, 16 static pages |

## Lighthouse (performance / accessibility / best practices / SEO)
| Page | Desktop | Mobile |
|---|---|---|
| `/` | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 (TBT 110 ms, CLS 0) |
| `/projects/fintech-data-platform` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

## e2e coverage
Sections, WebGL and no-WebGL fallback, navigation, placeholder-link scan (including optional resume handling), expertise tabs and project case-study pages (all four, 404 for unknown), pipeline stage details expand/collapse, partition health under RF3 quorum, AI node levels, keyboard activation, five viewport widths (320-1440) without horizontal overflow, mobile menu, reduced motion, blog search/filter/navigation/related, SEO, axe WCAG 2 A/AA on `/`, `/blog` and a post.

## Not tested
Firefox, Safari, real devices or GPUs, a real Vercel deployment, GitHub Actions, DNS for vasudevarao.com.
`npm audit`: 0 vulnerabilities (Next's bundled PostCSS is overridden to ^8.5.23; build and all tests re-run on it).

## Channel integration
- LinkedIn and GitHub: exact official URLs asserted in header, hero, about/open source, contact and footer, all with `target=_blank` and `rel=noopener noreferrer`.
- GitHub repository list: payload validation unit-tested with fixtures. **The live API call could not be exercised from the build sandbox (HTTP 403 from its proxy), so only the fallback path was seen running.** Verify on a networked build.
- Email: mailto and copy button verified using a placeholder address; the real address is supplied by environment variable.
- Lighthouse desktop `/` after this change: 100 accessibility (one informational `label-content-name-mismatch` note on cluster nodes); mobile 99/100/100/100.

## SEO pass
Fixed: project and article pages previously had no `og:image` and inherited the home page's Twitter title and description. Added: shared metadata helper, WebSite/Person graph, BlogPosting and BreadcrumbList JSON-LD, RSS feed, sitemap lastModified, HSTS, www-to-apex redirect, optional Search Console verification.
Lighthouse desktop: `/` and an article page both 100/100/100/100. Local server, not field data. Search Console, Rich Results Test and a real Vercel deployment were not run.

## Minimal refinement pass
Run with a test-only `NEXT_PUBLIC_CONTACT_EMAIL`. tsc, lint, build pass; Vitest 53 passed; Playwright 41 passed (Chromium only).
Lighthouse (local server, software WebGL): desktop 100/100/100/100 (TBT 40 ms); mobile 99/100/100/100 (TBT 90 ms).
Tests changed on purpose to match the brief: nav labels (About, Expertise, Projects, Architecture, Open Source, Writing, Let's Connect), hero CTA "Explore Projects", no social icons in the header, project status filter removed.
Not tested: Firefox, Safari, real devices or GPUs, a real Vercel deployment. 3D rendering cost was judged by Lighthouse under software WebGL, not measured on a GPU.


## Archive review follow-up

- Fixed the resume-link E2E assertion so it validates the optional PDF correctly instead of assuming the file is always absent.
- Updated GitHub Actions to set a reserved test-only contact address during the production build and E2E run, so the email interaction test is exercised in CI rather than skipped.
- The resume PDF is not included in this ZIP. Add your actual `public/resume.pdf` only when you want the download links enabled.
