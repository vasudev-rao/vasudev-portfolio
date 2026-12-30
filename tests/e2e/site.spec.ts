import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SECTIONS = ["home", "about", "expertise", "projects", "architecture", "distributed", "ai", "experience", "open-source", "blog", "contact"];
const NOISE = /GL Driver Message|THREE\.Clock|preloaded using link preload|GPU stall/;

function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !NOISE.test(m.text())) problems.push(`${m.type()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`); });
  return problems;
}

test.describe("home page", () => {
  test("renders every section, the headline, and no console/network problems", async ({ page }) => {
    const problems = watch(page);
    await page.goto("/");
    await expect(page).toHaveTitle(/VASUDEVRAO/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("DISTRIBUTED SYSTEMS ENGINEER");
    for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(1);
    await page.waitForTimeout(1500);
    expect(problems).toEqual([]);
  });

  test("3D hero mounts a WebGL canvas on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.getByTestId("hero-scene")).toHaveAttribute("data-gl", "ok");
    await expect(page.locator("canvas")).toHaveCount(1, { timeout: 10_000 });
  });

  test("falls back to a CSS grid when WebGL is unavailable", async ({ browser }) => {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, type: string, ...rest: unknown[]) => unknown;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) { return /webgl/.test(type) ? null : orig.call(this, type, ...rest); } as typeof HTMLCanvasElement.prototype.getContext;
    });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.getByTestId("hero-scene")).toHaveAttribute("data-gl", "none");
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await ctx.close();
  });

  test("desktop navigation links reach their sections and 'Let's Connect' reaches contact", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const [label, id] of [["About", "about"], ["Expertise", "expertise"], ["Projects", "projects"], ["Architecture", "architecture"], ["Open Source", "open-source"], ["Writing", "blog"]] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport({ timeout: 5000 });
    }
    await page.getByRole("link", { name: /Let's Connect/ }).click();
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("hero CTA scrolls to projects", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore Projects" }).click();
    await expect(page.locator("#projects")).toBeInViewport({ timeout: 5000 });
  });

  test("no empty, placeholder or broken links anywhere", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const h of hrefs) {
      expect(h).not.toBe("#");
      expect(h).not.toMatch(/example\.(com|org)|lorem|todo|your-/i);
      if (h.startsWith("#")) expect(await page.locator(h).count(), `anchor ${h}`).toBe(1);
    }

    // The resume is optional: validate the link only when the PDF is shipped.
    const resumeResponse = await request.get("/resume.pdf");
    const resumeLinks = page.locator('a[href="/resume.pdf"]');
    if (resumeResponse.ok()) {
      expect(await resumeLinks.count()).toBeGreaterThan(0);
    } else {
      expect(resumeResponse.status()).toBe(404);
      await expect(resumeLinks).toHaveCount(0);
    }
  });
});

test.describe("interactions", () => {
  test("expertise tabs switch content", async ({ page }) => {
    await page.goto("/#expertise");
    await page.getByRole("tab", { name: "Cloud Platforms" }).click();
    await expect(page.getByRole("tabpanel")).toContainText("Glue");
    await page.getByRole("tab", { name: "Programming" }).click();
    await expect(page.getByRole("tabpanel")).toContainText("Scala");
  });

  test("projects list shows four honest statuses and links to case studies", async ({ page }) => {
    await page.goto("/#projects");
    const list = page.getByTestId("project-list");
    await expect(list.getByRole("heading", { level: 3 })).toHaveCount(4);
    await expect(list.getByText("Planned", { exact: true })).toBeVisible();
    await list.getByRole("link", { name: "Global Retail Data Platform" }).click();
    await expect(page).toHaveURL(/\/projects\/global-retail-data-platform$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Global Retail Data Platform");
    await expect(page.getByText("Content-addressed Bronze registry")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Limits and what is not claimed" })).toBeVisible();
  });

  test("project detail pages: every project renders, planned one claims no results", async ({ page }) => {
    for (const slug of ["fintech-data-platform", "global-retail-data-platform", "data-engineering-debugging-lab", "enterprise-data-quality-platform"]) {
      const res = await page.goto(`/projects/${slug}`);
      expect(res?.status(), slug).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
    await expect(page.getByText("No measured results are published for this project, so none are claimed.")).toBeVisible();
    expect((await page.goto("/projects/nope"))?.status()).toBe(404);
  });

  test("pipeline technical details expand and collapse", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#architecture");
    const btn = page.getByTestId("stage-details").getByRole("button").first();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("partition health reflects quorum: RF3 tolerates one failure, loses write quorum at two", async ({ page }) => {
    await page.goto("/#distributed");
    const summary = page.getByTestId("health-summary");
    await page.getByRole("button", { name: "3", exact: true }).click();
    await expect(summary).toContainText("12 healthy");
    await page.getByRole("button", { name: /Node 1,/ }).click();
    await expect(summary).toContainText("6 degraded");
    await expect(summary).toContainText("0 read-only");           // one node down: every affected partition keeps a write quorum
    await page.getByRole("button", { name: /Node 2,/ }).click();
    await expect(summary).not.toContainText("0 read-only");        // two nodes down: some partitions have lost their majority
  });

  test("pipeline stage selection updates the details", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#architecture");
    await page.getByRole("button", { name: "Apache Spark", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Apache Spark" })).toBeVisible();
    await expect(page.getByText("Watch shuffles, skew")).toBeVisible();
  });

  test("cluster failover model: availability reacts to node failure and replication", async ({ page }) => {
    await page.goto("/#distributed");
    const avail = page.getByTestId("availability");
    await expect(avail).toHaveText("100%");
    await page.getByRole("button", { name: "1", exact: true }).click();
    await page.getByRole("button", { name: /Node 1,/ }).click();
    await expect(avail).toHaveText("83%");                                    // 2 of 12 partitions live only on node 1
    await page.getByRole("button", { name: "2", exact: true }).click();
    await expect(avail).toHaveText("100%");                                   // replica takes over
    await page.getByRole("button", { name: /Node 2,/ }).click();
    await expect(avail).toHaveText("83%");                                    // nodes 1 and 2 down: 2 partitions lose both copies (RF 2, 12 partitions)
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(avail).toHaveText("100%");
    await page.getByLabel("Route a key").fill("abc");
    await expect(page.getByTestId("route")).toContainText("partition");
  });

  test("AI network node selection shows hands-on vs exploring", async ({ page }) => {
    await page.goto("/#ai");
    await page.getByRole("button", { name: /LLM serving, currently exploring/ }).click();
    await expect(page.getByText("Exploring", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /MLflow\)?, hands-on|Model tracking \(MLflow\), hands-on/ }).click();
    await expect(page.getByText("Hands-on", { exact: true })).toBeVisible();
  });

  test("keyboard: pipeline node is focusable and activates with Enter", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#architecture");
    await page.getByRole("button", { name: "Data Lakehouse", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Data Lakehouse" })).toBeVisible();
  });
});

test.describe("responsive", () => {
  for (const [name, w, h] of [["desktop", 1440, 900], ["laptop", 1280, 720], ["tablet", 820, 1180], ["mobile", 390, 844], ["small mobile", 320, 640]] as const) {
    test(`${name} ${w}px: no horizontal overflow and hero is usable`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");
      await page.waitForTimeout(800);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(w);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const id of ["expertise", "projects", "architecture", "distributed", "ai", "contact"]) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at #${id}`).toBeLessThanOrEqual(w);
      }
    });
  }

  test("mobile menu opens, navigates, closes on selection and on Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Projects" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
    await expect(page.locator("#projects")).toBeInViewport({ timeout: 5000 });
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
  });

  test("reduced motion: content visible, no animated pipeline particles", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/#architecture");
    await expect(page.getByRole("heading", { name: "Inside the Data Infrastructure." })).toBeVisible();
    await expect.poll(() => page.locator("animateMotion").count()).toBe(0);
    await ctx.close();
  });
});

test.describe("blog", () => {
  test("index lists posts; search and category filter work", async ({ page }) => {
    const problems = watch(page);
    await page.goto("/blog");
    const count = page.getByTestId("result-count");
    await expect(count).toHaveText("3 articles");
    await page.getByLabel("Search articles").fill("kafka");
    await expect(count).toHaveText("1 article");
    await page.getByLabel("Search articles").fill("");
    await page.getByRole("button", { name: "Production Engineering" }).click();
    await expect(count).toHaveText("1 article");
    await page.getByLabel("Search articles").fill("zzzz-no-match");
    await expect(page.getByText("No articles match.")).toBeVisible();
    expect(problems).toEqual([]);
  });

  test("article page renders MDX, code and metadata", async ({ page }) => {
    const problems = watch(page);
    await page.goto("/blog/append-only-ledger-postgres");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("append-only ledger");
    await expect(page.locator("pre code").first()).toContainText("CREATE DOMAIN");
    await expect(page.locator("article").getByText(/min read/)).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Article navigation" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Related reading" })).toBeVisible();
    expect(await page.locator('script[type="application/ld+json"]').count()).toBeGreaterThanOrEqual(1);
    expect(problems).toEqual([]);
  });

  test("unknown article returns 404 page", async ({ page }) => {
    const res = await page.goto("/blog/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This node is not on the grid.")).toBeVisible();
  });
});

test.describe("SEO", () => {
  test("sitemap, robots, open graph image and metadata", async ({ page, request }) => {
    const sm = await request.get("/sitemap.xml"); expect(sm.status()).toBe(200);
    const body = await sm.text(); expect(body).toContain("/blog/kafka-delivery-semantics");
    const rb = await request.get("/robots.txt"); expect(rb.status()).toBe(200); expect(await rb.text()).toMatch(/Sitemap:/);
    const og = await request.get("/opengraph-image"); expect(og.status()).toBe(200); expect(og.headers()["content-type"]).toContain("image/png");
    await page.goto("/");
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });
});

test.describe("accessibility (axe, WCAG 2 A/AA rules)", () => {
  for (const path of ["/", "/blog", "/blog/kafka-delivery-semantics"]) {
    test(`no serious or critical violations on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(path);
      await page.waitForTimeout(1500);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const bad = r.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    });
  }
});

test.describe("official channels", () => {
  const LINKEDIN = "https://www.linkedin.com/in/vasudeva-rao-15b44a392/";
  const GITHUB = "https://github.com/vasudev-rao/vasudev-rao";

  test("LinkedIn and GitHub use the exact official URLs, open in a new tab, and are not duplicated in the header", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    for (const [name, url] of [["LinkedIn", LINKEDIN], ["GitHub", GITHUB]] as const) {
      const links = page.locator(`a[href="${url}"]`);
      expect(await links.count(), `${name} link count`).toBeGreaterThanOrEqual(2);   // contact and footer (GitHub also in open source)
      for (const el of await links.all()) {
        await expect(el).toHaveAttribute("target", "_blank");
        await expect(el).toHaveAttribute("rel", /noopener/);
        await expect(el).toHaveAttribute("rel", /noreferrer/);
      }
      await expect(page.locator("header").locator(`a[href="${url}"]`)).toHaveCount(0);   // header stays minimal
      await expect(page.locator("footer").locator(`a[href="${url}"]`)).toHaveCount(1);
      await expect(page.locator("#contact").locator(`a[href="${url}"]`)).toHaveCount(1);
    }
  });

  test("open source section lists live repositories or degrades to a readable fallback", async ({ page }) => {
    await page.goto("/#open-source");
    const list = page.getByTestId("repo-list"), fb = page.getByTestId("repo-fallback");
    expect((await list.count()) + (await fb.count())).toBe(1);
    await expect(page.locator("#open-source")).not.toContainText(/environment variable|configured/i);
  });

  test("email: mailto and copy button exist when an address is configured", async ({ page }) => {
    test.skip(!process.env.NEXT_PUBLIC_CONTACT_EMAIL, "NEXT_PUBLIC_CONTACT_EMAIL is not set for this run");
    await page.goto("/");
    const mail = process.env.NEXT_PUBLIC_CONTACT_EMAIL!;
    expect(await page.locator(`a[href="mailto:${mail}"]`).count()).toBeGreaterThanOrEqual(2);   // contact and footer
    await expect(page.getByRole("button", { name: "Copy email address" })).toBeVisible();
  });

  test("section order follows the brief: experience sits before projects", async ({ page }) => {
    await page.goto("/");
    const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id));
    expect(ids).toEqual(["home", "about", "expertise", "experience", "projects", "architecture", "distributed", "ai", "open-source", "blog", "contact"]);
  });
});

test.describe("SEO details", () => {
  const meta = async (page: import("@playwright/test").Page, sel: string) => page.locator(sel).first().getAttribute("content");
  for (const path of ["/", "/blog", "/blog/kafka-delivery-semantics", "/projects/fintech-data-platform"]) {
    test(`${path}: canonical, title, OG and Twitter tags are page-specific and complete`, async ({ page }) => {
      await page.goto(path);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title.length).toBeLessThanOrEqual(80);
      const desc = await meta(page, 'meta[name="description"]');
      expect(desc && desc.length).toBeGreaterThan(50);
      expect(desc!.length).toBeLessThanOrEqual(200);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBe(`https://vasudevarao.com${path === "/" ? "" : path}`);
      expect(await meta(page, 'meta[property="og:url"]')).toBe(canonical);
      expect(await meta(page, 'meta[property="og:image"]')).toMatch(/^https:\/\/vasudevarao\.com\/opengraph-image/);
      expect(await meta(page, 'meta[name="twitter:title"]')).toBe(await meta(page, 'meta[property="og:title"]'));
      expect(await meta(page, 'meta[name="twitter:image"]')).toMatch(/opengraph-image/);
      expect(await page.locator("h1").count()).toBe(1);
    });
  }

  test("JSON-LD blocks parse and carry the expected types", async ({ page }) => {
    await page.goto("/blog/kafka-delivery-semantics");
    const blocks = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => JSON.parse(e.textContent ?? "null")));
    const types = blocks.flatMap((b) => (b["@graph"] ? b["@graph"].map((n: { "@type": string }) => n["@type"]) : [b["@type"]]));
    expect(types).toEqual(expect.arrayContaining(["WebSite", "Person", "BlogPosting", "BreadcrumbList"]));
  });

  test("RSS feed is valid-looking, lists every post with absolute URLs", async ({ request }) => {
    const res = await request.get("/blog/feed.xml");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("rss+xml");
    const xml = await res.text();
    expect((xml.match(/<item>/g) ?? []).length).toBe(3);
    expect(xml).toContain("https://vasudevarao.com/blog/kafka-delivery-semantics");
  });

  test("sitemap lists home, blog, every post and every project", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const u of ["https://vasudevarao.com", "/blog</loc>", "/blog/kafka-delivery-semantics", "/projects/fintech-data-platform", "/projects/enterprise-data-quality-platform"]) expect(xml).toContain(u);
  });

  test("security headers include HSTS", async ({ request }) => {
    expect((await request.get("/")).headers()["strict-transport-security"]).toContain("max-age=");
  });
});

