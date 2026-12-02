import { test, expect } from "@playwright/test";

test("collaboration links open the contact section, including repeated navigation", async ({
  page,
}) => {
  await page.goto("/film");
  await page.getByRole("link", { name: /Let’s find its voice/ }).click();
  await expect(page).toHaveURL("/about#contact");
  await expect(
    page.getByRole("heading", { name: /Good things start/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Letstalk@madebyimran.org", exact: true }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.locator("#contact").evaluate((el) => el.getBoundingClientRect().top),
    )
    .toBeLessThan(140);
  await page.getByRole("link", { name: /Let’s make something/ }).click();
  await expect(page).toHaveURL("/about#contact");
  await expect(
    page.getByRole("button", { name: "Send enquiry" }),
  ).toBeVisible();
});

test("contact endpoint rejects invalid and cross-origin submissions without sending mail", async ({
  request,
  baseURL,
}) => {
  const valid = {
    name: "Contact validation test",
    email: "test@example.com",
    interest: "Film & documentary",
    message: "A validation-only request that must not send email.",
  };
  const rejected = await request.post("/api/contact", {
    data: valid,
    headers: { Origin: "https://untrusted.example" },
  });
  expect(rejected.status()).toBe(403);
  const malformed = await request.post("/api/contact", {
    data: { ...valid, email: "not-an-email" },
    headers: { Origin: new URL(baseURL!).origin },
  });
  expect(malformed.status()).toBe(400);
  const bot = await request.post("/api/contact", {
    data: { ...valid, website: "bot-filled-field" },
    headers: { Origin: new URL(baseURL!).origin },
  });
  expect(bot.status()).toBe(200);
  const oversized = await request.post("/api/contact", {
    data: { ...valid, message: "a".repeat(21000) },
    headers: { Origin: new URL(baseURL!).origin },
  });
  expect(oversized.status()).toBe(413);
});

test("contact failure preserves the message and offers direct email", async ({
  page,
}) => {
  await page.goto("/about#contact");
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 502,
      contentType: "application/json",
      body: JSON.stringify({
        message:
          "Your message could not be sent. Please try again or email Letstalk@madebyimran.org directly.",
      }),
    }),
  );
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page
    .getByLabel("Tell me a little about it")
    .fill("A message that should remain after an SMTP failure.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("could not be sent");
  await expect(page.getByLabel("Tell me a little about it")).toHaveValue(
    "A message that should remain after an SMTP failure.",
  );
  await expect(
    page.getByRole("link", { name: /Prefer email/ }),
  ).toHaveAttribute("href", "mailto:Letstalk@madebyimran.org");
});

test("scroll animation restores cleanly across navigation and motion preferences", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/film");
  await page.locator(".film-grid").scrollIntoViewIfNeeded();
  await expect(page.locator(".reading-progress")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".reading-progress")
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .not.toBe("matrix(0, 0, 0, 1, 0, 0)");
  await page
    .getByRole("link", { name: "Digital experiences", exact: true })
    .click();
  await expect(page).toHaveURL("/digital");
  await page.locator(".capabilities").scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reading-progress")).not.toBeVisible();
  await expect(page.locator(".capabilities h2")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page
    .getByRole("link", { name: "Film & documentary", exact: true })
    .click();
  await expect(page.locator("h1")).toBeVisible();
  expect(errors).toEqual([]);
});
