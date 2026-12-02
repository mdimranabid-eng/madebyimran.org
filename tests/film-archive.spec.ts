import { test, expect } from "@playwright/test";

test("film sphere stays centered on desktop and phone and opens its archive", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/film");
    const frame = page.frameLocator('iframe[title="Wildlife archive — interactive photo sphere"]');
    await expect(frame.locator("body")).toHaveClass(/revealed/, { timeout: 25000 });
    await expect(frame.locator(".card")).toHaveCount(21);
    const center = await frame.locator("#headline .inner").evaluate((element) => {
      const r = element.getBoundingClientRect();
      const stage = document.getElementById("stage")!.getBoundingClientRect();
      return { x: Math.abs(r.x + r.width / 2 - (stage.x + stage.width / 2)), y: Math.abs(r.y + r.height / 2 - innerHeight / 2) };
    });
    expect(center.x).toBeLessThan(2);
    expect(center.y).toBeLessThan(2);
    await expect.poll(() => frame.locator(".card img").evaluateAll((images) => images.filter((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0).length)).toBe(21);
    await page.screenshot({ path: `reports/film-archive-${viewport.width}.png` });
    await frame.getByRole("button", { name: "Open menu" }).click();
    await frame.getByRole("link", { name: "The Archive", exact: true }).click();
    await frame.locator("#grid figure").first().click();
    await expect(frame.getByRole("dialog")).toBeVisible();
    await expect(frame.locator("#litTitle")).toHaveText("Before the Dust Settled");
    await frame.getByRole("button", { name: "Close", exact: true }).click();
    await page.getByRole("link", { name: "Explore film projects" }).click();
    await expect(page).toHaveURL(/#film-projects$/);
  }
  expect(errors).toEqual([]);
});

test("film viewer keeps captions readable and controls reachable across mobile sizes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 320, height: 568 }, { width: 360, height: 640 },
    { width: 390, height: 844 }, { width: 430, height: 932 },
    { width: 768, height: 1024 }, { width: 844, height: 390 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/film");
    const frame = page.frameLocator('iframe[title="Wildlife archive — interactive photo sphere"]');
    await expect(frame.locator("body")).toHaveClass(/revealed/, { timeout: 25000 });
    expect(await page.locator("iframe").evaluate((e) => Math.round(e.getBoundingClientRect().height))).toBe(viewport.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await frame.getByRole("button", { name: "Open menu" }).click();
    await frame.getByRole("link", { name: "The Archive", exact: true }).click();
    await frame.locator("#grid figure").first().click();
    await expect(frame.getByRole("dialog")).toBeVisible();
    await expect.poll(() => frame.locator("#headline").evaluate(e => getComputedStyle(e).visibility)).toBe("hidden");
    expect(await frame.locator("#grid").evaluate(e => (e as HTMLElement).inert)).toBe(true);
    // Long descriptions must remain in the viewer's own scroll flow, without
    // overlapping the title or becoming covered by the underlying archive.
    await frame.locator("#litNote").evaluate(e => { e.textContent += " Extra field notes for a longer story.".repeat(30); });
    const geometry = await frame.locator(".meta").evaluate(e => {
      const title = e.querySelector("#litTitle")!.getBoundingClientRect();
      const note = e.querySelector("#litNote")!.getBoundingClientRect();
      return { separated: note.top >= title.bottom || note.left >= title.right, fits: note.right <= document.documentElement.clientWidth };
    });
    expect(geometry).toEqual({ separated: true, fits: true });
    await frame.locator("#litNote").scrollIntoViewIfNeeded();
    expect(await frame.locator("#litNote").evaluate(e => {
      const r = e.getBoundingClientRect();
      const y = Math.min(innerHeight - 8, Math.max(8, r.top + 8));
      return e === document.elementFromPoint(r.left + 8, y);
    })).toBe(true);
    await frame.getByRole("button", { name: "Close", exact: true }).click();
    await frame.locator("#grid figure").nth(19).click();
    await expect(frame.locator(".plate")).toHaveClass(/is-tall/);
    await expect(frame.locator("#litTitle")).toHaveText("Left Behind");
    await page.screenshot({ path: `reports/film-mobile-fixed-${viewport.width}.png` });
    await frame.getByRole("button", { name: "Close", exact: true }).click();
    await page.getByRole("link", { name: "Explore film projects" }).click();
    await expect(page.locator(".film-grid")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("film interface type grows on wide screens without overflowing", async ({ page }) => {
  for (const viewport of [
    { width: 390, height: 844, minimum: 14 },
    { width: 1440, height: 900, minimum: 16 },
    { width: 2560, height: 1440, minimum: 20 },
    { width: 3840, height: 2160, minimum: 24 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/film");
    const frame = page.frameLocator('iframe[title="Wildlife archive — interactive photo sphere"]');
    const type = await frame.locator(".bio").evaluate(e => {
      const p = e.querySelector("p")!;
      return { body: parseFloat(getComputedStyle(p).fontSize), right: e.getBoundingClientRect().right, width: innerWidth };
    });
    expect(type.body).toBeGreaterThanOrEqual(viewport.minimum);
    expect(type.right).toBeLessThanOrEqual(type.width);
    expect(await page.locator(".film-card p").first().evaluate(e => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(16);
  }
});
