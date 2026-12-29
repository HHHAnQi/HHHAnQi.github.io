import { test, expect } from "@playwright/test";

test("V2.2 preview stays separate from the original homepage", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.locator("#theme")).toBeVisible();
  await page.goto("/versions/v2.2/index.html");
  await expect(page).toHaveTitle(/V2.2 preview/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "trust and verify",
  );
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Selected work",
    "Research",
    "Creative Lab",
  ]);
  await page.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.screenshot({
    path: testInfo.outputPath("home.png"),
    fullPage: true,
    animations: "disabled",
  });
  await page.locator("summary").click();
  await expect(page.locator("details p")).toBeHidden();
  await page.locator("summary").click();
  await expect(page.locator("details p")).toBeVisible();
  await expect(page.locator("#research article")).toHaveCount(2);
  for (const url of await page
    .locator('main a[href$=".html"]')
    .evaluateAll((links) => links.map((l) => (l as HTMLAnchorElement).href))) {
    expect((await page.request.get(url)).ok(), url).toBeTruthy();
  }
});

test("V2.2 controls and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/versions/v2.2/index.html");
  await page.getByRole("button", { name: "About" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Lab", exact: true }).click();
  await expect(page.locator("canvas")).toBeInViewport();
  await page.locator("#hue").fill("90");
  await expect(page.locator("output[for=hue]")).toHaveText("90°");
  await page.getByRole("button", { name: "Play" }).click();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("link", { name: /Back to top/ }).click();
  await expect(page.locator("header")).toBeInViewport();
});
