import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("studio presents six real websites and working section navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/digital");
  await expect(page.locator(".ds-gallery-item")).toHaveCount(6);
  await expect(page.locator(".ds-project")).toHaveCount(6);
  await expect(
    page.locator("iframe,.studio-faq,.glass-hero-section"),
  ).toHaveCount(0);
  const destinations = [
    "https://polymarph.com/",
    "https://utilitiesonline.online/",
    "https://audioforge.utilitiesonline.online/",
    "https://speedtest.utilitiesonline.online/",
    "https://abridgeconsulting.in/",
    "https://thekingdomalliances.com/",
  ];
  for (const [index, url] of destinations.entries()) {
    await expect(
      page.locator(".ds-gallery-item").nth(index),
    ).not.toHaveAttribute("href");
    await expect(page.locator(".ds-project-image").nth(index)).toHaveAttribute(
      "href",
      url,
    );
    await expect(page.locator(".ds-project-image").nth(index)).toHaveAttribute(
      "target",
      "_blank",
    );
  }
  await page
    .getByRole("navigation", { name: "Digital navigation" })
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL(/#selected-work$/);
  await expect(page.locator(".ds-contact-button")).toHaveAttribute(
    "href",
    "/digital/lets-talk",
  );
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(a11y.violations).toEqual([]);
  expect(errors).toEqual([]);
});

test("studio fits mobile and desktop and loads all project images", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/digital?annotate=1");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.locator(".ds-contact").scrollIntoViewIfNeeded();
    for (const image of await page.locator(".ds-page img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (img) =>
              (img as HTMLImageElement).complete &&
              (img as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/digital");
  await page.screenshot({ path: "reports/digital-studio-desktop.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: "reports/digital-studio-mobile.png",
    fullPage: true,
  });
});

test("liquid gallery flows left, pauses for interaction, and supports reduced motion", async ({
  page,
}) => {
  await page.goto("/digital");
  const gallery = page.locator(".ds-liquid-gallery");
  await expect(gallery).toHaveAttribute("data-liquid", "ready");
  const before = Number(await gallery.getAttribute("data-travel"));
  await expect
    .poll(async () => Number(await gallery.getAttribute("data-travel")))
    .toBeGreaterThan(before + 20);
  await gallery.hover();
  const stopped = await gallery.getAttribute("data-travel");
  await page.waitForTimeout(300);
  await expect(gallery).toHaveAttribute("data-travel", stopped!);
  await page.mouse.move(5, 5);
  await page.locator(".ds-gallery-item").last().focus();
  await expect(page.locator(".ds-gallery-item").last()).toBeInViewport();
  await page.locator(".ds-wordmark").focus();
  await page.screenshot({ path: "reports/liquid-gallery-desktop.png" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(gallery).not.toHaveAttribute("data-liquid", "ready");
  await expect(page.locator(".ds-gallery-item")).toHaveCount(6);
});

test("liquid gallery drags without opening a website and keeps bends inside the canvas", async ({
  page,
}) => {
  await page.goto("/digital");
  const gallery = page.locator(".ds-liquid-gallery");
  await expect(gallery).toHaveAttribute("data-liquid", "ready");
  const bounds = await gallery.boundingBox();
  const x = bounds!.x + bounds!.width * 0.6;
  const y = bounds!.y + 280;
  await page.mouse.move(x, y);
  const before = Number(await gallery.getAttribute("data-travel"));
  let popup = false;
  page.on("popup", () => {
    popup = true;
  });
  await page.mouse.down();
  await page.mouse.move(x - 200, y, { steps: 12 });
  await expect(gallery).toHaveAttribute("data-dragging", "true");
  await page.mouse.up();
  await expect(gallery).not.toHaveAttribute("data-dragging", "true");
  expect(
    Number(await gallery.getAttribute("data-travel")) - before,
  ).toBeGreaterThan(150);
  expect(popup).toBe(false);
  await expect(page).toHaveURL(/\/digital$/);
  const room = await gallery.evaluate((el) => ({
    height: el.clientHeight,
    canvas: el.querySelector("canvas")!.clientHeight,
  }));
  expect(room.height).toBeGreaterThanOrEqual(440);
  expect(room.canvas).toBe(room.height);
  await page.mouse.move(5, 5);
  await page.screenshot({ path: "reports/liquid-gallery-edges-drag.png" });
});

test("page scroll compacts navigation and reveals project sections", async ({
  page,
}) => {
  await page.goto("/digital");
  await expect(page.locator(".ds-liquid-gallery")).toHaveAttribute(
    "data-liquid",
    "ready",
  );
  await page.mouse.wheel(0, 400);
  await expect(page.locator(".ds-header")).toHaveClass(/is-scrolled/);
  const project = page.locator(".ds-project").first();
  await project.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      project
        .locator(".ds-project-image")
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.8);
  const header = await page.locator(".ds-header").boundingBox();
  expect(Math.abs(header!.y)).toBeLessThan(2);
  await page.screenshot({ path: "reports/digital-scroll-preview.png" });
});

test("content sheet scrolls over the pinned hero", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/digital");
  await expect(page.locator(".ds-liquid-gallery")).toHaveAttribute(
    "data-liquid",
    "ready",
  );
  await page.evaluate(() => window.scrollTo(0, 650));
  await expect
    .poll(() =>
      page
        .locator(".ds-pinned-hero")
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
    )
    .toBeLessThan(2);
  const overlap = await page.evaluate(() => {
    const hero = document
      .querySelector(".ds-pinned-hero")!
      .getBoundingClientRect();
    const sheet = document.querySelector(".ds-content-sheet")!;
    const box = sheet.getBoundingClientRect();
    return {
      overlaps: box.top < hero.bottom,
      background: getComputedStyle(sheet).backgroundColor,
      front: !!document
        .elementFromPoint(innerWidth / 2, box.top + 80)
        ?.closest(".ds-content-sheet"),
    };
  });
  expect(overlap.overlaps).toBe(true);
  expect(overlap.front).toBe(true);
  expect(overlap.background).toBe("rgb(12, 13, 19)");
  await page.screenshot({ path: "reports/digital-pinned-overlay.png" });
});

test("gallery starts without a static-image flash and labels move with projects", async ({
  page,
}) => {
  let release!: () => void;
  const imagesReady = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/images/work/*.webp", async (route) => {
    await imagesReady;
    await route.continue();
  });
  await page.goto("/digital", { waitUntil: "domcontentloaded" });
  const gallery = page.locator(".ds-liquid-gallery");
  await expect(gallery).toHaveAttribute("data-liquid", "pending");
  await expect(gallery.locator(".ds-gallery-track")).toHaveCSS(
    "visibility",
    "hidden",
  );
  release();
  await expect(gallery).toHaveAttribute("data-liquid", "ready");
  const label = gallery.locator(".ds-gallery-item > span").nth(1);
  await expect(label).toContainText("Free & Easy Convert");
  await expect(label).toHaveCSS("opacity", "1");
  const before = await label.boundingBox();
  await expect
    .poll(async () => (await label.boundingBox())!.x)
    .toBeLessThan(before!.x - 12);
  await page.screenshot({ path: "reports/digital-labelled-gallery.png" });
});

test("ribbon covers phones through 4K with no missing chain segments", async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1440, 900],
    [1920, 1080],
    [2560, 1440],
    [3440, 1440],
    [3840, 2160],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/digital");
    const gallery = page.locator(".ds-liquid-gallery");
    await expect(gallery).toHaveAttribute("data-liquid", "ready");
    await gallery.hover();
    const coverage = await gallery.evaluate((el) => {
      const canvas = el.querySelector("canvas")!;
      const ctx = canvas.getContext("2d")!;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const ratio = canvas.width / el.clientWidth;
      let run = 0,
        maxGap = 0;
      for (let x = 0; x < canvas.width; x += 2) {
        let covered = false;
        for (let y = 0; y < canvas.height; y += 4) {
          if (data[(y * canvas.width + x) * 4 + 3] > 25) {
            covered = true;
            break;
          }
        }
        run = covered ? 0 : run + 2;
        maxGap = Math.max(maxGap, run);
      }
      return {
        maxGap: maxGap / ratio,
        instances: Number(el.getAttribute("data-instances")),
        cardWidth: Number(el.getAttribute("data-card-width")),
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    expect(coverage.maxGap, `${width}x${height}`).toBeLessThan(25);
    expect(coverage.instances).toBeGreaterThan(
      Math.ceil(width / (coverage.cardWidth + 18)),
    );
    expect(coverage.overflow).toBe(false);
    if (width === 3840) {
      await expect(page.locator(".ds-wordmark")).toHaveCSS("opacity", "1");
      await page.screenshot({ path: "reports/digital-gallery-4k.png" });
    }
  }
});

test("ribbon images are draggable previews without website hyperlinks", async ({
  page,
}) => {
  await page.goto("/digital");
  const gallery = page.locator(".ds-liquid-gallery");
  await expect(gallery).toHaveAttribute("data-liquid", "ready");
  await expect(gallery.locator(".ds-gallery-track a")).toHaveCount(0);
  let opened = false;
  page.on("popup", () => {
    opened = true;
  });
  const bounds = await gallery.boundingBox();
  await page.mouse.click(
    bounds!.x + bounds!.width / 2,
    bounds!.y + bounds!.height / 2,
  );
  expect(opened).toBe(false);
  await expect(page).toHaveURL(/\/digital$/);
  await expect(page.locator(".ds-project-image").first()).toHaveAttribute(
    "href",
    "https://polymarph.com/",
  );
});

test("mobile ribbon reserves space for longer copy and enlarged text", async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/digital");
    await expect(page.locator(".ds-liquid-gallery")).toHaveAttribute(
      "data-liquid",
      "ready",
    );
    const verify = async () => {
      const layout = await page.evaluate(() => {
        const header = document
          .querySelector(".ds-header")!
          .getBoundingClientRect();
        const intro = document
          .querySelector(".ds-intro-note")!
          .getBoundingClientRect();
        const ribbon = document
          .querySelector(".ds-liquid-gallery")!
          .getBoundingClientRect();
        const footer = document
          .querySelector(".ds-hero-bottom")!
          .getBoundingClientRect();
        const sheet = document
          .querySelector(".ds-content-sheet")!
          .getBoundingClientRect();
        return {
          header: header.bottom <= intro.top + 1,
          intro: intro.bottom + 20 <= ribbon.top,
          ribbon: ribbon.bottom <= footer.top,
          footer: footer.bottom <= sheet.top + 1,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      expect(layout, `${width}x${height}`).toEqual({
        header: true,
        intro: true,
        ribbon: true,
        footer: true,
        overflow: false,
      });
    };
    await verify();
    if (width === 390) {
      await expect(page.locator(".ds-intro-note")).toHaveCSS("opacity", "1");
      await page.screenshot({
        path: "reports/digital-mobile-safe-layout.png",
        fullPage: false,
      });
    }
    await page.locator(".ds-intro-note").evaluate((el) => {
      el.textContent =
        "Independent design and development. " +
        "I create thoughtful websites and useful experiences for people and businesses. ".repeat(
          12,
        );
      (el as HTMLElement).style.fontSize = "26px";
    });
    await verify();
  }
});
