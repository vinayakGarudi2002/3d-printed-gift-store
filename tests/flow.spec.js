import { test, expect } from "@playwright/test";
import { randomInt, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

function phone() {
  return "9" + randomInt(100000000, 999999999);
}
test("customer journey on mobile and desktop", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  for (const width of [1440, 320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  const button = (name) => page.getByRole("button", { name, exact: true });
  await button("Create your prompt").click();
  await page.getByLabel("Name on the circle").fill("Anya");
  await button("Copy prompt").click();
  await expect(button("Prompt copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Anya",
  );
  await button("Upload my design").click();
  const input = page.getByLabel("Choose design");
  await input.setInputFiles({
    name: "bad.png",
    mimeType: "image/png",
    buffer: Buffer.from("bad"),
  });
  await expect(page.getByRole("alert")).toBeVisible();
  await input.setInputFiles("public/vinayak.jpg");
  await expect(page.getByAltText("Your design preview")).toBeVisible();
  await expect(button("Request a quote")).toBeDisabled();
  await page.getByRole("combobox").selectOption("Mumbai");
  await button("Request a quote").click();
  await page.getByLabel(/WhatsApp number/).fill(phone());
  await button("Send WhatsApp code").click();
  const otp = (await page.locator(".notice").innerText()).slice(-6);
  await page.getByLabel("Verification code").fill(otp);
  await button("Verify and submit").click();
  await expect(page.getByText("Request received")).toBeVisible();
  const id = await page.locator("code").innerText();
  const link = page.getByRole("link", { name: "Contact on WhatsApp" });
  await expect(link).toHaveAttribute(
    "href",
    new RegExp("^https://wa.me/.*" + id),
  );
  await page.getByText(/Wait for an update/).click();
  await page.getByLabel("Display name").fill("Anya");
  await button("Save name").click();
  await expect(page.getByText(/Saved ✓/)).toBeVisible();
  const db = new DatabaseSync(".local/test.sqlite");
  db.prepare(
    "update requests set payment='Verified',production='Printing',amount=950 where id=?",
  ).run(id);
  db.close();
  await page.reload();
  await button("My orders").click();
  await expect(page.getByLabel("Display name")).toHaveValue("Anya");
  await expect(page.getByText("Verified", { exact: true })).toBeVisible();
  await page.getByText("Status history").click();
  await expect(
    page.locator("details p").filter({ hasText: /950.*Printing/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("ownership, validation, OTP controls and safe retries", async ({
  request,
  playwright,
  baseURL,
}) => {
  const second = await playwright.request.newContext({ baseURL });
  const me = async (ctx) => (await ctx.get("/api/me")).json();
  expect((await me(request)).dev).toBe(true);
  async function login(ctx, number) {
    const data = { phone: number };
    const { code } = await (await ctx.post("/api/otp", { data })).json();
    expect(code).toMatch(/^\d{6}$/);
    expect((await ctx.post("/api/otp", { data })).status()).toBe(429);
    const verify = (value) =>
      ctx.post("/api/verify", { data: { ...data, code: value } });
    expect((await verify("000000")).status()).toBe(401);
    expect((await me(ctx)).profile).toBeNull();
    expect((await verify(code)).ok()).toBeTruthy();
    expect((await verify(code)).status()).toBe(401);
  }
  const data = {
    image:
      "data:image/jpeg;base64," +
      readFileSync("public/vinayak.jpg").toString("base64"),
    city: "Pune",
    clientId: randomUUID(),
    payment: "Verified",
  };
  const submit = (patch) =>
    request.post("/api/requests", { data: { ...data, ...patch } });
  expect((await submit()).status()).toBe(401);
  const first = phone();
  await login(request, first);
  for (const patch of [
    { city: "Delhi" },
    { clientId: "bad" },
    { image: "data:image/png;base64,AAAA" },
  ])
    expect((await submit(patch)).status()).toBe(400);
  const results = await Promise.all([submit(), submit()]);
  const ids = await Promise.all(results.map(async (r) => (await r.json()).id));
  expect(ids[0]).toBeTruthy();
  expect(ids[0]).toBe(ids[1]);
  const { requests } = await me(request);
  expect(requests).toHaveLength(1);
  expect(requests[0].payment).toBe("Awaiting quote");
  const url = requests[0].image;
  expect((await request.get(url)).ok()).toBeTruthy();
  await login(second, phone());
  expect((await me(second)).requests).toHaveLength(0);
  expect((await second.get(url)).status()).toBe(404);
  await request.post("/api/logout", { data: {} });
  expect((await request.get(url)).status()).toBe(401);
  await second.dispose();
  await new Promise((resolve) => setTimeout(resolve, 1100));
  const retry = await request.post("/api/otp", { data: { phone: first } });
  const { code } = await retry.json();
  expect(
    (await request.post("/api/verify", { data: { phone: first, code } })).ok(),
  ).toBeTruthy();
  expect((await me(request)).requests[0].id).toBe(ids[0]);
});
