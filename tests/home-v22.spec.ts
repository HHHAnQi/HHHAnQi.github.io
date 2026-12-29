import { test, expect } from "@playwright/test";

test("V2.2 preview stays separate from the original homepage", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.locator("#theme")).toBeVisible();
  await page.goto("/versions/v2.2/index.html");
  await expect(page).toHaveTitle(/V2.2 preview/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Hi, I’m Anqi",
  );
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Selected work",
    "Research",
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

test("V2.2 language switch and navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/versions/v2.2/index.html");
  await page.getByRole("button", { name: "About" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator('[href*="lab.html"], #lab')).toHaveCount(0);
  await page.locator("#language").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("你好，我是 Anqi");
  await page.getByRole("link", { name: "项目", exact: true }).click();
  await expect(page.locator("nav [aria-current]")).toHaveText("项目");
  await expect(page.locator(".project .more")).toHaveCount(2);
  await page.locator(".project a").first().click();
  await page.locator(".steps button").first().click();
  await expect(page.locator(".cta")).toHaveText("搜索我的文档");
  await page.locator("#language").click();
  await expect(page.locator(".cta")).toHaveText("Search my documents");
  await expect(page.locator(".repo a").last()).toHaveAttribute(
    "href",
    /KiwiRAG\/blob\/main\/README\.md$/,
  );
});
