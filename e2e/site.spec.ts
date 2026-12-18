import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SECTIONS = [
  "about",
  "skills",
  "projects",
  "services",
  "articles",
  "lessons",
  "certificates",
  "testimonials",
  "contact",
];
const isMobile = () => test.info().project.name === "mobile";

/** Navigate and wait for hydration so controlled inputs are not reset mid-test. */
async function gotoHydrated(page: Page, url: string) {
  await page.goto(url);
  await page.waitForLoadState("networkidle");
}

async function mockContact(page: Page, status = 200) {
  const calls: unknown[] = [];
  await page.route("**/api/contact", async (route) => {
    calls.push(route.request().postDataJSON());
    await route.fulfill({ status, json: { ok: status === 200 } });
  });
  return calls;
}

test("home page loads with every section", async ({ page }) => {
  await page.goto("/uz");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("quraman");
  for (const id of SECTIONS) await expect(page.locator(`section#${id}`)).toBeAttached();
  await expect(page.locator("main#main")).toBeVisible();
});

test("root redirects to default locale", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/uz\/?$/);
});

test("theme toggles and persists", async ({ page }) => {
  await page.goto("/uz");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: /Yorug' rejimga/ }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("language switches uz → ru → en", async ({ page }) => {
  await page.goto("/uz");
  const footerSwitch = () => page.getByRole("contentinfo").getByRole("group");
  await footerSwitch().getByRole("link", { name: "ru" }).click();
  await expect(page).toHaveURL(/\/ru$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("создаю");
  await footerSwitch().getByRole("link", { name: "en" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("mobile: photo precedes text; burger menu opens and closes", async ({ page }) => {
  test.skip(!isMobile(), "mobile only");
  await page.goto("/uz");
  const img = page.getByRole("img", { name: /portreti/ });
  await expect(img).toBeVisible();
  const photo = await img.boundingBox();
  const h1 = await page.getByRole("heading", { level: 1 }).boundingBox();
  expect(photo!.y).toBeLessThan(h1!.y);

  await page.getByRole("button", { name: "Menyuni ochish" }).click();
  const menu = page.getByTestId("mobile-menu");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: /Loyihalar/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByTestId("mobile-bar")).toBeVisible();
});

test("desktop: nav links visible, burger hidden", async ({ page }) => {
  test.skip(isMobile(), "desktop only");
  await page.goto("/uz");
  await expect(
    page.getByRole("navigation", { name: "Asosiy navigatsiya" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Menyuni ochish" })).toBeHidden();
});

test("contact form shows validation errors on empty submit", async ({ page }) => {
  const calls = await mockContact(page);
  await gotoHydrated(page, "/uz");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Yuborish" }).click();
  await expect(page.getByText("Ismingizni kiriting")).toBeVisible();
  await expect(page.getByText("Telefon raqamni to'liq kiriting")).toBeVisible();
  expect(calls).toHaveLength(0);
});

test("contact form submits valid data and shows success", async ({ page }) => {
  const calls = (await mockContact(page)) as Array<Record<string, string>>;
  await gotoHydrated(page, "/uz");
  await page.getByLabel(/Ismingiz/).fill("Test User");
  await page.getByLabel(/Telefon raqam/).fill("901234567");
  await page.getByRole("button", { name: "Telegram bot" }).click();
  await page.getByLabel("Batafsil yozing").fill("Salom!");
  await page.getByRole("button", { name: "Yuborish" }).click();
  await expect(page.getByTestId("contact-success")).toBeVisible();
  expect(calls).toHaveLength(1);
  expect(calls[0]).toMatchObject({
    name: "Test User",
    phone: "+998 90 123 45 67",
    need: "bot",
    locale: "uz",
  });
});

test("contact form shows an error state when the API fails", async ({ page }) => {
  await mockContact(page, 500);
  await gotoHydrated(page, "/uz");
  await page.getByLabel(/Ismingiz/).fill("Test User");
  await page.getByLabel(/Telefon raqam/).fill("901234567");
  await page.getByRole("button", { name: "Yuborish" }).click();
  await expect(page.getByTestId("contact-error")).toBeVisible();
});

test("/projects, /certificates and 404 work", async ({ page }) => {
  await page.goto("/uz/projects");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Barcha loyihalar");
  await page.getByRole("button", { name: "AI" }).click();
  await expect(page.getByText("Bu toifada hali loyiha yo'q.")).toBeVisible();

  await page.goto("/uz/certificates");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sertifikatlar");
  await page
    .getByRole("button", { name: /Kattalashtirish/ })
    .first()
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  const res = await page.goto("/uz/yoq-sahifa");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Sahifa topilmadi");
});

for (const theme of ["dark", "light"] as const) {
  test(`a11y: no serious violations (${theme})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    await page.goto("/uz");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const bad = violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      bad.map(
        (v) =>
          `${v.id}: ${v.nodes
            .map((n) => n.target.join(" "))
            .slice(0, 3)
            .join(" | ")}`,
      ),
    ).toEqual([]);
  });
}
