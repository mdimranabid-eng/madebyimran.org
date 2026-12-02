import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/film",
  "/digital",
  "/mobile-apps",
  "/about",
  "/film/where-the-earth-breathes",
  "/film/between-tides",
  "/film/a-finer-rhythm",
  "/film/after-the-sun",
];
test("all production routes, local media, metadata, and accessibility", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await page.waitForLoadState("networkidle");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://madebyimran.org${route === "/" ? "" : route}`,
    );
    const images = await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs
          .filter((i) => i.getAttribute("loading") !== "lazy")
          .every(
            (i) =>
              (i as HTMLImageElement).complete &&
              (i as HTMLImageElement).naturalWidth > 0,
          ),
      );
    expect(images).toBe(true);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations,
      `${route}: ${JSON.stringify(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`,
    ).toEqual([]);
  }
  expect(errors).toEqual([]);
});
test("choose a path, remember choice, switch disciplines, and same-route navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Film", exact: true })
    .click();
  await expect(page).toHaveURL("/film");
  await expect(page.locator("h1")).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("imran:path:v1")))
    .toBe("/film");
  await page
    .getByRole("link", { name: "Film & documentary", exact: true })
    .click();
  await expect(page.locator("h1")).toBeVisible();
  await page
    .getByRole("link", { name: "Digital experiences", exact: true })
    .click();
  await expect(page).toHaveURL("/digital");
  await page.getByRole("link", { name: "Made by Imran. Home" }).click();
  await expect(page).toHaveURL("/");
  await expect(
    page.getByRole("link", { name: "Website", exact: true }),
  ).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL("/digital");
});
test("film filters and accessible reel modal", async ({ page }) => {
  await page.goto("/film");
  await page.getByRole("button", { name: "Documentary", exact: true }).click();
  await expect(page.locator(".film-card")).toHaveCount(1);
  await page.getByRole("button", { name: "All films" }).click();
  await expect(page.locator(".film-card")).toHaveCount(4);
  const play = page.getByRole("button", { name: /Play full reel/ });
  await play.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByText("The reel is on its way.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(play).toBeFocused();
});
test("live project showcase and contact success feedback", async ({ page }) => {
  await page.goto("/digital");
  await expect(page.locator(".ds-project")).toHaveCount(6);
  await expect(page.locator(".ds-project-image").first()).toHaveAttribute(
    "href",
    "https://polymarph.com/",
  );
  await page.goto("/about#contact");
  await page.route("**/api/contact", async (route) => {
    const data = route.request().postDataJSON();
    expect(data.name).toBe("Test Person");
    expect(data.email).toBe("test@example.com");
    expect(data).not.toHaveProperty("to");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        message:
          "Your enquiry has been sent. Thank you — I’ll be in touch soon.",
      }),
    });
  });
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page
    .getByLabel("Tell me a little about it")
    .fill("An accessible documentary portfolio website.");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your enquiry has been sent",
  );
});
test("responsive layouts and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/film",
      "/digital",
      "/about",
      "/film/where-the-earth-breathes",
    ]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${route} at ${width}`,
      ).toBe(true);
      await expect(page.locator("h1")).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({ path: "reports/entry-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "reports/entry-mobile.png", fullPage: true });
  await page.goto("/film");
  await page.screenshot({ path: "reports/film-mobile.png", fullPage: true });
  await page.goto("/digital");
  await page.screenshot({ path: "reports/digital-mobile.png", fullPage: true });
});
test("unknown route, sitemap, robots and social image", async ({
  page,
  request,
}) => {
  expect((await page.goto("/film/nonexistent"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /This scene/ })).toBeVisible();
  for (const route of ["/sitemap.xml", "/robots.txt", "/opengraph-image"])
    expect((await request.get(route)).status()).toBe(200);
});
