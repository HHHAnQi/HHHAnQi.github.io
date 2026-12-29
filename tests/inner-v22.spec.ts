import { test, expect } from "@playwright/test";
const preview = "/versions/v2.2/";
for (const title of ["Work", "Research", "Lab"]) {
  const slug = title.toLowerCase();
  test(
    "V2.2 " + title + " navigation and layout",
    async ({ page }, testInfo) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(preview + "index.html");
      await page.getByRole("link", { name: title, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(preview + slug + "\\.html$"));
      await expect(page.locator("nav [aria-current]")).toHaveText(title);
      await page
        .locator("img")
        .evaluateAll((imgs) =>
          Promise.all(imgs.map((i) => (i as HTMLImageElement).decode())),
        );
      await page.screenshot({
        path: testInfo.outputPath(slug + ".png"),
        fullPage: true,
      });
      const height = page.viewportSize()!.height;
      for (const width of [320, 390, 700, 701, 820, 1024, 1440]) {
        await page.setViewportSize({ width, height });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          title + " at " + width,
        ).toBeLessThanOrEqual(width);
        if (title === "Lab") {
          const bounds = await page.locator(".toolbar").boundingBox();
          const button = await page.locator("#play").boundingBox();
          expect(button!.y).toBeGreaterThanOrEqual(bounds!.y - 1);
          expect(button!.y + button!.height).toBeLessThanOrEqual(
            bounds!.y + bounds!.height + 1,
          );
        }
      }
      const links = page.locator(
        'main .project, main a[href="./mird.html"], main a[href="./feasibility-aware.html"]',
      );
      await expect(links).toHaveCount(
        title === "Work" ? 4 : title === "Research" ? 2 : 0,
      );
      for (const href of await links.evaluateAll((links) =>
        links.map((a) => (a as HTMLAnchorElement).href),
      )) {
        expect((await page.request.get(href)).ok(), href).toBeTruthy();
      }
      await page.getByRole("button", { name: "About" }).click();
      await expect(page.getByRole("dialog")).toContainText("About Anqi");
      await page.keyboard.press("Escape");
      await page.getByRole("link", { name: "Anqi home" }).click();
      await expect(page).toHaveURL(/versions\/v2.2\/index.html$/);
      expect(errors).toEqual([]);
    },
  );
}
test("V2.2 copy the correct paper or show a selectable citation", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(preview + "research.html");
  for (const [id, text] of [
    ["mird", "10.18653/2026.emnlp-main.1948"],
    ["feasibility", "2603.22966"],
  ]) {
    const b = page.locator('[data-cite="' + id + '"]');
    await b.click();
    await expect(b).toContainText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      text,
    );
  }
  await context.clearPermissions();
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.reload();
  await page.locator("[data-cite=mird]").click();
  await expect(page.locator("#citation textarea")).toHaveValue(
    /hu-etal-2026-mird/,
  );
});
test("V2.2 motion, color, period, fullscreen and reset", async ({ page }) => {
  await page.goto(preview + "lab.html");
  await page.locator("#play").click();
  await expect(page.locator("#status")).toHaveText("Paused");
  await page.locator("#period").fill("12");
  await page.locator("#hue").fill("122");
  await expect(page.locator("output")).toHaveText(["122°", "12s"]);
  await page.locator("#expand").click();
  await expect(page.locator("#expand")).toHaveAttribute("aria-pressed", "true");
  await page.locator("#expand").click();
  await expect(page.locator("#expand")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.locator("#reset").click();
  await expect(page.locator("output")).toHaveText(["263°", "8s"]);
  await expect(page.locator("#status")).toHaveText("Live experiment");
});
