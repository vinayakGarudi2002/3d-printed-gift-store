import { test, expect } from "@playwright/test";
import { basePrompt, storyPrompt, themes, freestyle } from "../src/story.js";
test("copy each example and freestyle in one tap", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#circle");
  const dialog = page.locator("dialog");
  for (const [i, theme] of [...themes, freestyle].entries()) {
    if (i === 1) await page.getByLabel("Next example").click();
    if (i === 2) await page.getByLabel("Show The People I Love").click();
    await page
      .getByText(i === 3 ? "Create from scratch" : "Create your Story Circle", {
        exact: true,
      })
      .click();
    await expect(dialog).toContainText("Your prompt is ready!");
    const read = () => page.evaluate(() => navigator.clipboard.readText());
    expect(await read()).toEqual(basePrompt + "\n\n" + theme.direction);
    expect(await read()).not.toMatch(/Aarav|Maggi|scooter|Partners in Crime/i);
    await expect(dialog.getByRole("link")).toHaveAttribute(
      "href",
      "https://chatgpt.com/",
    );
    await expect(dialog.getByRole("link")).toHaveAttribute("target", "_blank");
    await dialog.getByText("Copy again").click();
    await expect(dialog).toContainText("Copied again");
    await dialog.getByLabel("Close").click();
  }
  await page.reload();
  await expect(page.getByText("Upload here")).toHaveClass(/outline/);
});
test("failed copy provides selectable text and retry", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw Error("denied");
        },
      },
    });
    document.execCommand = () => false;
  });
  await page.goto("/#circle");
  await page.getByText("Create your Story Circle").click();
  const dialog = page.locator("dialog");
  await expect(dialog.getByRole("textbox")).toHaveValue(storyPrompt(themes[0]));
  await expect(dialog).not.toContainText("ready!");
  await dialog.getByText("Select all").click();
  expect(
    await dialog
      .getByRole("textbox")
      .evaluate((el) => el.selectionEnd - el.selectionStart),
  ).toBe(storyPrompt(themes[0]).length);
  await page.evaluate(() => (document.execCommand = () => true));
  await dialog.getByText("Copy again").click();
  await expect(dialog).toContainText("Your prompt is ready!");
  await dialog.getByText("Upload my design").click();
  await page.locator("input[type=file]").setInputFiles("public/world.webp");
  await expect(page.locator(".preview")).toBeVisible();
  await page.getByText("Remove image").click();
  await expect(page.locator(".preview")).toHaveCount(0);
});
for (const [width, height] of [
  [320, 568],
  [360, 800],
  [390, 844],
  [412, 915],
  [768, 1024],
  [1366, 768],
  [1440, 900],
]) {
  test("showcase " + width, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#circle");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (width === 390) {
      const box = await page
        .getByText("Create your Story Circle")
        .boundingBox();
      expect(box.y + box.height).toBeLessThan(height);
    }
    const slider = page.locator(".showcase");
    await slider.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator("blockquote")).toContainText("Maggi");
    await page.getByLabel("Next example").click();
    await expect(page.locator("blockquote")).toContainText("Dad");
    if (width === 390) {
      const session = await page.context().newCDPSession(page);
      await session.send("Emulation.setTouchEmulationEnabled", {
        enabled: true,
      });
      for (const [type, x] of [
        ["touchStart", 280],
        ["touchMove", 80],
        ["touchEnd", 0],
      ])
        await session.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x ? [{ x, y: 300 }] : [],
        });
      await expect(page.locator("blockquote")).toContainText("Code");
    }
    expect(errors).toEqual([]);
  });
}
