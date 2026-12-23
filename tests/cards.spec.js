import { test, expect } from "@playwright/test";
import { products } from "../src/products.js";
test("card examples, direct link, history, isolated drafts and quote", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#cards");
  const card = products[1];
  await expect(page.locator(".cost")).toHaveText(card.price);
  await page.reload();
  for (const theme of [...card.examples, card.freestyle]) {
    if (theme.title) await page.getByLabel("Show " + theme.title).click();
    await page
      .getByText(theme.title ? card.cta : "Create from scratch", {
        exact: true,
      })
      .click();
    await expect(page.locator("dialog")).toContainText("Your prompt is ready");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      card.prompt(theme),
    );
    await page.getByLabel("Close", { exact: true }).click();
  }
  const upload = page.getByText("Upload here");
  await upload.click();
  await page
    .locator("input[type=file]")
    .setInputFiles("public/card-forma-small.webp");
  await page.getByLabel("Quantity").fill("12");
  await page.getByLabel("Delivery district").selectOption("Mumbai");
  await page.getByLabel("Preferred base colour").selectOption("Black");
  await page.getByLabel("Additional requirements").fill("Team cards");
  await page.getByLabel("Close", { exact: true }).click();
  await page.getByText("Story Circles", { exact: true }).click();
  await expect(page.locator(".cost")).toContainText("799");
  await upload.click();
  await expect(page.locator(".preview")).toHaveCount(0);
  await page.getByLabel("Close", { exact: true }).click();
  await page.goBack();
  await expect(page.locator(".cost")).toHaveText(card.price);
  await page.goForward();
  await expect(page.locator(".cost")).toContainText("799");
  await page.goBack();
  await upload.click();
  await expect(page.getByLabel("Quantity")).toHaveValue("12");
  const box = await page.locator(".art.card").boundingBox();
  expect(box.width / box.height).toBeCloseTo(85.6 / 54, 1);
  let data;
  const story = {
    reference: "TEST-1",
    id: "one",
    product_type: card.id,
    product_options: { quantity: 12 },
    created_at: new Date().toISOString(),
    review: "Awaiting Review",
    production: "Not started",
    delivery: "Not dispatched",
    history: [],
    versions: [],
    artwork: "img",
    city: "Mumbai",
  };
  await page.route("**/api/session", (r) =>
    r.fulfill({ json: { hasSession: true } }),
  );
  await page.route("**/api/submit", (r) => {
    data = r.request().postData();
    return r.fulfill({ json: { id: story.id } });
  });
  await page.route("**/api/stories", (r) =>
    r.fulfill({
      json: {
        name: "Test",
        stories: [
          story,
          {
            ...story,
            product_type: undefined,
            product_options: undefined,
            id: "old",
            reference: "OLD",
          },
        ],
        images: { img: "/card-forma.webp" },
      },
    }),
  );
  await page.getByText("Submit for a quote").click();
  const link = decodeURIComponent(
    await page.getByText("Quick Chat").getAttribute("href"),
  );
  for (const part of ["Business Cards", "TEST-1", "Quantity: 12"])
    expect(link).toContain(part);
  for (const part of ["BUSINESS_CARD", "Team cards", "Mumbai", "Black"])
    expect(data).toContain(part);
  await page.getByText("Wait for an update").click();
  await expect(page.locator(".entry").last()).toContainText("Story Circle");
});
