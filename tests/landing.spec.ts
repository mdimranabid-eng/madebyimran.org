import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("refined landing presents the requested text and accessible paths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(
    "Filmmaker, media creator and developer",
  );
  const paths = [
    ["Film", "Documentary & Digital Media", "/film"],
    ["Website", "Development", "/digital"],
    ["Mobile App", "Android & iOS", "/mobile-apps"],
  ];
  for (const [title, description, href] of paths) {
    const link = page.getByRole("link", { name: title, exact: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link.locator("small")).toHaveText(description);
  }
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("landing paths fit small phones through 4K without overlapping the header or footer", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [700, 900],
    [881, 782],
    [1440, 900],
    [3840, 2160],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const layout = await page.evaluate(() => {
      const header = document
        .querySelector(".site-header")!
        .getBoundingClientRect();
      const content = document
        .querySelector(".choice-composition")!
        .getBoundingClientRect();
      const footer = document
        .querySelector(".choice-note")!
        .getBoundingClientRect();
      return {
        header: header.bottom <= content.top,
        footer: content.bottom <= footer.top,
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    expect(layout, `${width}x${height}`).toEqual({
      header: true,
      footer: true,
      overflow: false,
    });
    if (width === 1440)
      await page.screenshot({ path: "reports/landing-refined-desktop.png" });
    if (width === 390)
      await page.screenshot({
        path: "reports/landing-refined-mobile.png",
        fullPage: true,
      });
  }
  await page.getByRole("link", { name: "Mobile App", exact: true }).click();
  await expect(page).toHaveURL(/\/mobile-apps$/);
});
