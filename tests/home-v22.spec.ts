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
  await expect(page.locator(".hero h2")).toHaveText(
    "让技术文档成为可追溯的问答服务",
  );
  await page.locator(".tabs button").first().press("ArrowRight");
  await expect(page.locator("#caption")).toContainText("文档列表");
  await page.locator("#language").click();
  await expect(page.locator("#caption")).toContainText("Document list");
  await expect(page.locator(".hero .links a").last()).toHaveAttribute(
    "href",
    /KiwiRAG\/blob\/main\/README\.md$/,
  );
});
