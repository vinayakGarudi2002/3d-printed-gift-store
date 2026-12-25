import { test, expect } from "@playwright/test";
import { products, listed } from "../src/products.js";
import {
  catalogue,
  readOptions,
} from "../supabase/functions/_shared/catalogue.js";

const lamp = {
  selected: "wave",
  size: "Small",
  colour: "Black",
  quantity: "2",
};
const read = (id, answers) => readOptions(id, (name) => answers[name]);

test("every product has words, pictures and form rules", () => {
  expect(products.map((p) => p.id).sort()).toEqual(
    Object.keys(catalogue).sort(),
  );
  expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  for (const p of listed) {
    for (const part of ["name", "short", "from", "cta", "price", "chat"])
      expect(p[part], p.id + " " + part).toBeTruthy();
    expect(p.tile.image).toBeTruthy();
    if (p.rules.designs.length)
      for (const example of p.examples)
        expect(p.rules.designs).toContain(example.id);
  }
});
test("answers are checked against the product rules", () => {
  expect(read("SHOJI_LAMP", lamp).options).toEqual({
    ...lamp,
    quantity: 2,
    notes: "",
  });
  for (const wrong of [
    { selected: "" },
    { selected: "other" },
    { size: "" },
    { size: "Huge" },
    { colour: "Red" },
    { quantity: "0" },
    { quantity: "1.5" },
    { notes: "x".repeat(601) },
  ])
    expect(read("SHOJI_LAMP", { ...lamp, ...wrong }).error).toBeTruthy();
  for (const id of ["NOPE", "constructor", "__proto__"])
    expect(read(id, lamp).error).toBeTruthy();
  expect(read("CUSTOM", { quantity: "1" }).error).toContain("make");
});
test("the catalogue lists every product and opens its page", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".tiles li")).toHaveCount(listed.length);
  for (const p of listed) {
    await page.locator(`.tiles a[href="#${p.slug}"]`).click();
    await expect(page.locator("h1")).toHaveText(p.name);
    await expect(page).toHaveTitle(p.name + " · Aayam");
    await page.getByText("All products").click();
    await expect(page.locator("h1")).toContainText("new dimension");
  }
  await page.getByText("Request your own design").click();
  await expect(page.locator("h1")).toContainText("something else");
});
for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1440, 900],
])
  test("no sideways scroll at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const hash of ["", ...products.map((p) => "#" + p.slug)]) {
      await page.goto("/" + hash);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        hash,
      ).toBeLessThanOrEqual(width);
    }
  });
for (const p of products.filter((p) => p.flow !== "design"))
  test("make your own with a prompt: " + p.name, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const example = p.examples[1];
    await page.goto("/#" + p.slug);
    if (example) await page.getByLabel("Next example").click();
    await page.getByText(p.make || p.cta, { exact: true }).click();
    const dialog = page.locator("dialog");
    await expect(dialog).toContainText("Your prompt is ready");
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe(p.prompt(example || p.freestyle));
    expect(copied).toContain("/#" + p.slug);
    await dialog.getByText("Upload my design").click();
    await dialog.locator("input[type=file]").setInputFiles("public/world.webp");
    await expect(dialog.locator(".preview")).toBeVisible();
    if (p.own) await expect(dialog.getByLabel(p.own.title)).toBeChecked();
    await expect(dialog.getByText("district")).toHaveCount(0);
  });
test("lamp needs no picture, custom idea keeps one optional", async ({
  page,
}) => {
  const sent = [];
  const saved = [];
  await page.route("**/api/session", (r) =>
    r.fulfill({ json: { hasSession: true } }),
  );
  await page.route("**/api/submit", (r) => {
    sent.push(r.request().postData());
    return r.fulfill({ json: { id: "r" + sent.length } });
  });
  await page.route("**/api/stories", (r) =>
    r.fulfill({ json: { name: "Test", stories: saved, images: {} } }),
  );
  const request = (id, product_type, product_options, more) =>
    saved.unshift({
      id,
      reference: "TEST-" + id,
      product_type,
      product_options,
      created_at: new Date().toISOString(),
      review: "Awaiting Review",
      production: "Not started",
      delivery: "Not dispatched",
      history: [],
      versions: [],
      artwork: null,
      city: "Pune",
      ...more,
    });
  await page.goto("/#lamps");
  await page.getByLabel("Next example").click();
  await page.getByText("Order this design as it is").click();
  const dialog = page.locator("dialog");
  await expect(dialog.getByLabel("Blossom Branch")).toBeChecked();
  await expect(dialog.locator("input[type=file]")).toHaveCount(0);
  const submit = dialog.getByText("Submit for a quote");
  await expect(submit).toBeDisabled();
  await expect(dialog).toContainText("Please fill in: Size");
  await dialog.getByLabel(/^Size/).selectOption("Standard");
  await dialog.getByLabel("Frame colour").selectOption("White");
  request("r1", "SHOJI_LAMP", { selected: "blossom", size: "Standard" });
  await submit.click();
  await expect(dialog.locator(".answers")).toContainText("Blossom Branch");
  for (const part of ["SHOJI_LAMP", "blossom", "Standard", "White"])
    expect(sent[0]).toContain(part);
  await dialog.getByLabel("Close", { exact: true }).click();

  await page.goto("/#custom");
  await page.getByText("Describe your idea").click();
  await expect(dialog.locator("input[type=file]")).toHaveCount(1);
  await dialog.getByLabel("What would you like").fill("A door name plate");
  request(
    "r2",
    "CUSTOM",
    { selected: "", idea: "A door name plate", quantity: 1 },
    { review: "Declined", reason: "Too thin to print well." },
  );
  await dialog.getByText("Send my request").click();
  await expect(dialog.locator("h2").first()).toHaveText("Not possible");
  await expect(dialog).toContainText("Too thin to print well.");
  expect(sent[1]).toContain("A door name plate");
});
