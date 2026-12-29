import { test, expect } from "@playwright/test";
const root = "/versions/v2.2/";
const projects = ["kiwirag", "agentrelay", "career-planning-buddy", "boss-ai"];
for (const [index, slug] of projects.entries()) {
  test("V2.2 bilingual project " + slug, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto(root + (index ? "work" : "index") + ".html?lang=zh");
    await page
      .locator('a[href="./' + slug + '.html?lang=zh"]')
      .first()
      .click();
    await expect(page.locator(".figurepart")).toHaveCount(2);
    const tabs = page.locator(".tabs button");
    await expect(tabs).toHaveCount([3, 3, 4, 2][index]);
    for (const lang of ["zh", "en"]) {
      if (lang === "en") await page.locator("#language").click();
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        lang === "zh" ? "zh-CN" : "en",
      );
      for (const map of await page.locator(".map").all()) {
        await expect(map).toHaveAttribute(
          "src",
          new RegExp("-" + lang + "\\.svg$"),
        );
        await map.evaluate((img: HTMLImageElement) => img.decode());
      }
      await tabs.first().click();
      await page
        .locator(".display img")
        .evaluate((img: HTMLImageElement) => img.decode());
      await page.screenshot({
        path: info.outputPath(slug + "-" + lang + ".png"),
        fullPage: true,
      });
      for (const tab of await tabs.all()) {
        await tab.click();
        await expect(tab).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator("#caption")).toHaveText(
          (await tab.getAttribute(
            lang === "zh" ? "data-zh-caption" : "data-caption",
          ))!,
        );
        await page
          .locator(".display img")
          .evaluate((img: HTMLImageElement) => img.decode());
      }
    }
    if (index) await page.locator("summary").click();
    for (const button of await page.locator(".expand").all()) {
      await button.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page
        .locator("dialog img")
        .evaluate((img: HTMLImageElement) => img.decode());
      const scale = page.locator(".scale");
      const before = await scale.textContent();
      await scale.click();
      await expect(scale).not.toHaveText(before!);
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toBeHidden();
    }
    await page.locator("#language").click();
    if (index)
      await expect(page.locator("details")).toHaveAttribute("open", "");
    await page.locator("footer a").last().click();
    await expect(page).toHaveURL(
      root + projects[(index + 1) % projects.length] + ".html?lang=zh",
    );
    expect(errors).toEqual([]);
  });
}
