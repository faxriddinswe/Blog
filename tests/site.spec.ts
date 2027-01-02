import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const paths = ["", "blog", "blog/fundamentals", "blog/andrew-ng", "about", "projects", "talks", "certificates", "coffee"];
const all = paths.flatMap((p) => [`/${p}`, p ? `/en/${p}` : "/en"]);

for (const url of all)
  test(`page ${url}`, async ({ page }) => {
    // The function runs on Vercel only; the local preview serves static files.
    await page.route("**/api/coffee", (r) => r.fulfill({ json: { ready: false } }));
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => { if (r.status() >= 400 && r.url().includes("localhost")) errors.push(`${r.status()} ${r.url()}`); });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const theme of ["light", "dark"] as const) {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(url);
      expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${theme} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target + " " + n.failureSummary?.slice(0, 160)).join(" | ")}`)).toEqual([]);
    }
    for (const width of [320, 360, 430, 600, 768]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow ${width}`).toBeLessThanOrEqual(0);
    }
    const links = await page.evaluate(() => [...document.links].map((a) => a.href).filter((h) => h.startsWith(location.origin)));
    for (const l of new Set(links)) expect((await page.request.get(l)).status(), l).toBe(200);
    expect(errors).toEqual([]);
  });

test("interactions", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".day")).not.toHaveCount(0);
  await page.locator("a.day.article").last().hover();
  await expect(page.locator("#cap")).toContainText("AI inson tafakkuriga");
  await expect(page.locator(".hero-social a")).toHaveCount(5);
  await page.locator("#theme").click();
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(theme);
  await page.locator("#envelope").click();
  await expect(page.locator("#note")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#note")).toBeHidden();
  await page.locator("#more-btn").click();
  await page.getByRole("link", { name: "Loyihalar" }).click();
  await expect(page).toHaveURL(/projects$/);
  await page.goto("/blog");
  await page.locator(".card").nth(3).focus();
  await expect(page.locator(".detail:visible p").first()).toContainText("Kamroq");
});

test("every article is on this site, in both languages, with an image inside", async ({ page }) => {
  for (const [list, prefix] of [["/blog", "/blog/"], ["/en/blog", "/en/blog/"]]) {
    await page.goto(list);
    const hrefs = await page.locator(".rows a").evaluateAll((a) => a.map((x) => x.getAttribute("href")!));
    expect(hrefs).toHaveLength(7);
    for (const h of hrefs) {
      expect(h.startsWith(prefix), h).toBe(true);
      const html = await (await page.request.get(h)).text();
      const src = html.match(/class="prose"[\s\S]*?<img[^>]*src="([^"]+)"/)?.[1];
      expect(src, h).toBeTruthy();
      expect((await page.request.get(src!)).status(), src).toBe(200);
    }
  }
});

test("language switches in place without a reload", async ({ page }) => {
  await page.goto("/blog/fundamentals");
  await page.evaluate(() => { (window as any).same = true; scrollTo(0, 900); });
  await page.evaluate(() => document.querySelector<HTMLElement>(".lang[hreflang=en]")!.click());
  await expect(page).toHaveURL(/\/en\/blog\/fundamentals$/);
  await expect(page.locator("h1")).toContainText("Why fundamentals matter");
  expect(await page.evaluate(() => (window as any).same)).toBe(true);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await page.locator("#theme").click();
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.evaluate(() => document.querySelector<HTMLElement>(".lang[hreflang=uz]")!.click());
  await expect(page.locator("h1")).toContainText("fundamental bilimlar");
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(theme);
  await page.locator("#more-btn").click();
  await expect(page.locator("#more-btn")).toHaveAttribute("aria-expanded", "true");
});

test("certificate images load and enlarge", async ({ page }) => {
  await page.goto("/certificates");
  await expect(page.locator("main")).not.toContainText("Amaliyot");
  await expect(page.locator(".shot")).toHaveCount(11);
  await page.locator(".shot").first().click();
  await expect(page.locator("#zoom")).toBeVisible();
  await expect.poll(() => page.locator("#zoom img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(400);
  await page.keyboard.press("Escape");
  await expect(page.locator("#zoom")).toBeHidden();
});

test("home has blog and resume buttons and the brand", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator(".brand")).toHaveText("Dasturchi kundaligi");
  await expect(page.locator("#more-menu a").first()).toHaveAttribute("href", "/blog");
  await expect(page.locator(".hero-btns a").first()).toHaveAttribute("href", "/blog");
  await expect(page.locator(".roles")).toHaveText("Forward Deployed Engineer");
  const color = (sel: string) => page.locator(sel).evaluate((e) => getComputedStyle(e).color);
  expect(await color(".role-text")).toBe(await color(".about-line"));
  const resume = page.getByRole("link", { name: "Resume" });
  await expect(resume).toHaveAttribute("target", "_blank");
  const pdf = await request.get((await resume.getAttribute("href"))!);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});

test("phone: floating buttons step aside while scrolling down", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/blog/fundamentals");
  await expect(page.locator(".mail")).toHaveCSS("opacity", "1");
  await page.mouse.move(180, 400);
  await page.mouse.wheel(0, 900);
  await expect(page.locator(".mail")).toHaveCSS("opacity", "0");
  await page.mouse.wheel(0, -200);
  await expect(page.locator(".mail")).toHaveCSS("opacity", "1");
  await page.locator("#envelope").click();
  await expect(page.locator("#note")).toBeInViewport({ ratio: 1 });
});

test("phone home: photo comes first and nothing covers the introduction", async ({ page }) => {
  for (const [width, height, url] of [[360, 640, "/"], [360, 640, "/en"], [393, 660, "/"], [393, 660, "/en"], [430, 760, "/"], [430, 760, "/en"]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    const box = async (s: string) => (await page.locator(s).boundingBox())!;
    const [photo, name, social, mail] = [await box(".hero > img"), await box(".hero h1"), await box(".hero-social"), await box("#envelope")];
    expect(photo.y + photo.height).toBeLessThanOrEqual(name.y);
    const buttons = await box(".hero-btns");
    expect(social.y - buttons.y - buttons.height, "space above the social icons").toBeGreaterThanOrEqual(20);
    expect(Math.abs(photo.x + photo.width / 2 - width / 2)).toBeLessThan(1);
    expect(social.y + social.height, `${width}x${height} ${url}`).toBeLessThanOrEqual(mail.y);
  }
});

test("header has one language button and the theme button on every page type", async ({ page }) => {
  for (const [url, label, other] of [["/", "UZ", "/en"], ["/en/blog/fundamentals", "EN", "/blog/fundamentals"], ["/about", "UZ", "/en/about"]]) {
    await page.goto(url);
    await expect(page.locator("[data-lang]")).toHaveCount(1);
    await expect(page.locator(".top .lang")).toHaveText(label);
    await expect(page.locator(".top #theme")).toBeVisible();
    await page.locator(".top .lang").click();
    await expect(page).toHaveURL(new RegExp(other + "$"));
    await expect(page.locator(".top .lang")).toHaveText(label === "UZ" ? "EN" : "UZ");
  }
});

test("phone header uses a hamburger that opens the menu on screen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".m-text")).toBeVisible();
  await expect(page.locator(".m-open")).toBeHidden();
  await page.setViewportSize({ width: 320, height: 640 });
  await expect(page.locator(".m-text")).toBeHidden();
  await expect(page.locator(".m-open")).toBeVisible();
  await page.locator("#more-btn").click();
  await expect(page.locator(".m-close")).toBeVisible();
  await expect(page.locator("#more-menu")).toBeInViewport({ ratio: 1 });
  await page.locator("#more-menu a").nth(1).click();
  await expect(page).toHaveURL(/\/about$/);
});

test("back to top appears while scrolling and scrolls up smoothly", async ({ page }) => {
  for (const [width, url] of [[375, "/blog/fundamentals"], [1280, "/en/blog/fundamentals"]] as const) {
    await page.setViewportSize({ width, height: 760 });
    await page.goto(url);
    await expect(page.locator("#up")).toBeHidden();
    await page.mouse.move(180, 400);
    await page.mouse.wheel(0, 1500);
    await expect(page.locator("#up")).toBeVisible();
    await expect(page.locator(".tools")).toHaveCSS("opacity", "1");
    const box = (await page.locator("#up").boundingBox())!;
    expect(box.x + box.width).toBeGreaterThan(width - 60);
    await page.waitForTimeout(200);
    const seen = await page.evaluate(async () => {
      const ys: number[] = [];
      document.getElementById("up")!.click();
      const end = performance.now() + 3000;
      while (scrollY > 0 && performance.now() < end) { ys.push(scrollY); await new Promise(requestAnimationFrame); }
      return new Set(ys).size;
    });
    expect(seen).toBeGreaterThan(5);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator("#up")).toBeHidden();
  }
});

test("activity panel shows on desktop only", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 760 });
  await page.goto("/");
  for (const width of [700, 1280]) {
    await page.setViewportSize({ width, height: 760 });
    const [name, photo] = [(await page.locator(".hero h1").boundingBox())!, (await page.locator(".hero > img").boundingBox())!];
    expect(name.height, "name on one line").toBeLessThan(60);
    expect(await page.locator(".hero h1").evaluate((h) => { const r = document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect().right; })).toBeLessThan(photo.x);
  }
  await expect(page.locator(".panel")).toBeVisible();
  await page.setViewportSize({ width: 393, height: 760 });
  await expect(page.locator(".panel")).toBeHidden();
});

test("coffee form opens Telegram with the message ready", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await context.route("https://t.me/**", (r) => r.fulfill({ body: "ok", contentType: "text/html" }));
  await page.goto("/coffee");
  await expect(page.locator("form .hint a")).toHaveAttribute("href", "mailto:faxriddinswe@gmail.com");
  await page.setViewportSize({ width: 393, height: 660 });
  await expect(page.locator(".mail")).toBeHidden();
  await page.fill("#c-name", "Ali & Vali");
  await page.fill("#c-contact", "@ali_dev");
  await page.fill("#c-place", "onlayn");
  await page.fill("#c-topic", "Backend #1 haqida maslahat kerak");
  await expect(page.locator("#count")).toHaveText("32/500");
  await page.fill("#c-contact", "ali vali");
  expect(await page.locator("#c-contact").evaluate((i: HTMLInputElement) => i.validationMessage)).toContain("Telegram username");
  await page.fill("#c-contact", "@ali_dev");
  await page.locator("form .btn").click();
  await expect(page.locator("#when-err")).not.toBeEmpty();
  await page.locator("#cal-next").click();
  await page.locator("#cal-days button").nth(4).click();
  await expect(page.locator("#pick-date")).toBeHidden();
  await page.locator('[data-slot="15:30"]').click();
  await expect(page.locator("#c-when")).toHaveValue(/5-.*15:30/);
  await expect(page.locator("#when-err")).toBeEmpty();

  const popup = page.waitForEvent("popup");
  await page.locator("form .btn").click();
  const url = new URL((await popup).url());
  expect(url.pathname).toBe("/faxriddin_askbot");
  const text = `☕ Qahva ustida suhbat\n\n👤 Ism: Ali & Vali\n📱 Aloqa: @ali_dev\n📅 Vaqt: ${await page.locator("#c-when").inputValue()}\n📍 Joy: onlayn\n\n💬 Mavzu: Backend #1 haqida maslahat kerak`;
  expect(url.searchParams.get("text")).toBe(text);
  await expect(page.locator("#sent")).toBeVisible();
  await page.bringToFront();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
});

test("coffee form sends in one press when the bot is set up", async ({ page }) => {
  let ok = false;
  const posts: Record<string, string>[] = [];
  await page.route("**/api/coffee", (r) => {
    if (r.request().method() === "GET") return r.fulfill({ json: { ready: true } });
    posts.push(r.request().postDataJSON());
    return r.fulfill({ status: ok ? 200 : 502, json: {} });
  });
  await page.goto("/coffee");
  await expect(page.locator("#send")).toHaveText("Taklifni yuborish");
  await page.fill("#c-name", "Ali");
  await page.fill("#c-contact", "@ali_dev");
  await page.fill("#c-place", "onlayn");
  await page.fill("#c-topic", "Backend haqida maslahat kerak");
  await page.locator("#cal-next").click();
  await page.locator("#cal-days button").nth(4).click();
  await page.locator('[data-slot="15:30"]').click();
  await page.locator("form .btn").click();
  await expect(page.locator("#sent a")).toHaveAttribute("href", /t\.me\/faxriddin_askbot\?text=/);
  await expect(page.locator("#c-name")).toHaveValue("Ali");
  ok = true;
  await page.locator("form .btn").click();
  await expect(page.locator("form .btn")).toHaveText("Yuborildi! Tez orada aloqaga chiqaman");
  await expect(page.locator("#sent")).toHaveCSS("width", "1px");
  await expect(page.locator("#c-name")).toHaveValue("");
  expect(page.context().pages()).toHaveLength(1);
  expect(posts).toHaveLength(2);
  expect(posts[1]).toMatchObject({ name: "Ali", contact: "@ali_dev", place: "onlayn", website: "" });
  expect(posts[1].when).toMatch(/^\d{4}-\d{2}-05 15:30$/);
  await page.setViewportSize({ width: 360, height: 700 });
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await page.locator("form .btn").screenshot({ path: "test-results/sent-button.png" });
  await page.fill("#c-name", "Vali");
  await expect(page.locator("form .btn")).toHaveText("Taklifni yuborish");
});

test("site icons and the home screen manifest load", async ({ page, request }) => {
  await page.goto("/");
  const links = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]').evaluateAll((l) => l.map((e) => e.getAttribute("href")!));
  expect(links).toHaveLength(5);
  const { icons } = await (await request.get("/site.webmanifest")).json();
  for (const url of [...links, ...icons.map((i: { src: string }) => i.src)]) expect((await request.get(url)).status(), url).toBe(200);
});

test("blog sections filter the article list in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 });
  for (const [url, sections] of [["/blog", { "Dasturlash": 2, "Shaxsiy rivojlanish": 3, "Fikrlarim": 2, "Barchasi": 7 }], ["/en/blog", { "Programming": 2, "Personal growth": 3, "My thoughts": 2, "All": 7 }]] as const) {
    await page.goto(url);
    await expect(page.locator(".rows li:visible")).toHaveCount(7);
    const [title, date] = await page.locator(".rows li").last().evaluate((li) => ["span", "time"].map((s) => getComputedStyle(li.querySelector(s)!).color));
    expect(title, "title stands out from the date").not.toBe(date);
    for (const [name, count] of Object.entries(sections)) {
      const button = page.getByRole("button", { name, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".rows li:visible"), name).toHaveCount(count);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("articles and blog sections link to the matching Telegram channel, coffee and donations", async ({ page }) => {
  const donate = "https://taps.so/faxriddin_baxtiyorov", code = "https://t.me/faxriddinswe", thoughts = "https://t.me/dasturchi_hikoyasii";
  const links = () => page.locator(".support a:visible").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
  for (const [url, channel] of [["blog/fundamentals", code], ["blog/ai-thinking", thoughts], ["blog/naval", thoughts]]) {
    await page.goto(`/${url}`);
    expect(await links(), url).toEqual([channel, "/coffee", donate]);
    await page.goto(`/en/${url}`);
    expect(await links(), url).toEqual([channel, "/en/coffee", donate]);
  }
  await page.goto("/blog");
  expect(await links()).toEqual([code, thoughts, "/coffee", donate]);
  for (const [name, channel] of [["Fikrlarim", thoughts], ["Dasturlash", code], ["Shaxsiy rivojlanish", thoughts]]) {
    await page.getByRole("button", { name, exact: true }).click();
    expect(await links(), name).toEqual([channel, "/coffee", donate]);
  }
});

test.describe("first visit", () => {
  test.use({ storageState: { cookies: [], origins: [] }, colorScheme: "light" });
  test("opens dark and in English, then remembers the reader's choice", async ({ page }) => {
    const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    expect(await theme()).toBe("dark");
    await page.locator(".top .lang").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "uz");
    await expect(page).toHaveURL(/4328\/$/);
    await page.locator("#theme").click();
    await page.reload();
    await expect(page).toHaveURL(/4328\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "uz");
    expect(await theme()).toBe("light");
  });
  test("a shared Uzbek link stays Uzbek", async ({ page }) => {
    for (const url of ["/?uz", "/blog/fundamentals"]) {
      await page.goto(url);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("html"), url).toHaveAttribute("lang", "uz");
    }
  });
});

test("follow tiles stay on one row and end with coffee", async ({ page }) => {
  for (const width of [320, 375, 1000]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/en/about");
    const tiles = page.locator(".follow .socials a");
    await expect(tiles).toHaveCount(6);
    await expect(tiles.last()).toHaveAttribute("href", "/en/coffee");
    await expect(page.locator(".follow .donate")).toHaveAttribute("href", "https://taps.so/faxriddin_baxtiyorov");
    expect(new Set(await tiles.evaluateAll((a) => a.map((x) => Math.round(x.getBoundingClientRect().top)))).size, String(width)).toBe(1);
    expect((await tiles.first().boundingBox())!.width, String(width)).toBeGreaterThanOrEqual(38);
  }
});

test("pages carry their own styles, so a missing CSS file cannot break them", async ({ page }) => {
  await page.route("**/*.css", (route) => route.abort());
  for (const url of ["/en", "/blog", "/en/about"]) {
    await page.goto(url);
    await expect(page.locator('link[rel="stylesheet"]')).toHaveCount(0);
    await expect(page.locator("body")).toHaveCSS("margin-top", "0px");
  }
});

test("projects show the five live sites and lead to GitHub", async ({ page }) => {
  await page.goto("/en/projects");
  const cards = page.locator(".grid li a");
  await expect(cards).toHaveCount(5);
  await expect(page.locator("[data-filters], .grid .tag")).toHaveCount(0);
  await expect(cards.locator(".view")).toHaveText(["View", "View", "View", "View", "View"]);
  await page.route("https://writoo.pages.dev/**", (route) => route.fulfill({ body: "ok" }));
  expect(await cards.evaluateAll((all) => all.map((a) => new URL((a as HTMLAnchorElement).href).host))).toEqual([
    "sherzod-english.uz", "writoo.pages.dev", "helpernote.vercel.app", "postflow-7mo.pages.dev",
    "karvon-city.swedencentral.cloudapp.azure.com",
  ]);
  for (const img of await cards.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator(".more-work a")).toHaveAttribute("href", "https://github.com/faxriddinswe?tab=repositories");
  await cards.nth(1).locator(".view").click();
  await expect(page).toHaveURL("https://writoo.pages.dev/");
});

test("about page alternates text and pictures and ends with the channel window", async ({ page }) => {
  for (const url of ["/about", "/en/about"]) {
    await page.goto(url);
    const order = await page.locator(".about > *").evaluateAll((all) => all.map((e) => e.matches(".tg-window") ? "window" : e.matches(".follow") ? "follow" : e.localName));
    expect(order, url).toEqual(["h1", "p", "img", "p", "p", "img", "p", "window", "p", "p", "follow"]);
    await expect(page.locator(".tg-join")).toHaveAttribute("href", "https://t.me/faxriddinswe");
    for (const img of await page.locator(".about > img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    }
  }
});

test("shared links carry a picture of the home page", async ({ page, request }) => {
  for (const [url, lang] of [["/", "en"], ["/en", "en"], ["/en/projects", "en"], ["/about", "uz"], ["/blog/naval", "uz"]]) {
    await page.goto(url);
    const image = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
    expect(image.href, url).toBe(`https://www.faxriddinswe.uz/og-${lang}.jpg?v=3`);
    const text = await page.locator('meta[property="og:description"]').getAttribute("content");
    if (url === "/" || url === "/en") expect(text, url).toContain("I build scalable");
    const res = await request.get(image.pathname);
    expect(res.headers()["content-type"]).toBe("image/jpeg");
  }
});

test("sitemap lists every page once and all of them open", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: https://www.faxriddinswe.uz/sitemap.xml");
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  expect(new Set(urls.map(String)).size).toBe(urls.length);
  expect(urls.map((u) => u.pathname)).toEqual(expect.arrayContaining(["/", "/en", "/about", "/en/projects", "/blog/naval", "/en/blog/naval"]));
  for (const u of urls) {
    expect(u.host).toBe("www.faxriddinswe.uz");
    expect((await request.get(u.pathname)).status(), u.pathname).toBe(200);
  }
});

test("talks play on the page, one at a time", async ({ page }) => {
  await page.route(/youtube-nocookie\.com/, (r) => r.fulfill({ contentType: "text/html", body: "player" }));
  await page.goto("/en/talks");
  const cards = page.locator("a[data-video]");
  await expect(cards).toHaveCount(2);
  const [first, second] = await cards.evaluateAll((a) => a.map((c) => (c as HTMLElement).dataset.video!));
  await cards.first().click();
  await expect(page.locator(".thumb iframe")).toHaveAttribute("src", new RegExp(`/embed/${first}\\?autoplay=1`));
  await expect(page).toHaveURL(/\/en\/talks$/);
  await expect(page.locator(".media .tag[href]")).toHaveAttribute("href", `https://www.youtube.com/watch?v=${first}`);
  await cards.first().click();
  await expect(page.locator(".thumb iframe")).toHaveCount(1);
  await expect(page.locator(".thumb iframe")).toHaveAttribute("src", new RegExp(second));
  await expect(cards).toHaveCount(1);
});
