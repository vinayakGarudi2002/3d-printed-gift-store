import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
test("private story journey", async ({ page: p }) => {
  test.skip(
    !process.env.KISSA_TEST_MOBILE,
    "Requires a reserved test number and a configured Supabase project",
  );
  test.setTimeout(140000);
  const phone = process.env.KISSA_TEST_MOBILE,
    password = randomUUID();
  await p.goto("/#circle");
  const dialog = p.locator("dialog");
  p.on("pageerror", (e) => console.log(e.message));
  p.on("response", async (r) => {
    if (r.url().includes("/api/"))
      console.log(
        r.url(),
        r.status(),
        r.status() >= 400 ? (await r.text()).slice(0, 120) : "",
      );
  });
  async function credentials() {
    await p.getByLabel("Indian mobile number").fill(phone);
    await p.locator("input[name=password]").fill(password);
    await dialog.locator("form .primary").click();
  }
  await p.getByText("Upload here").click();
  await p.locator("[type=file]").setInputFiles("public/world.webp");
  await p.locator("select").selectOption("Mumbai");
  await p.getByText("Submit for a quote").click();
  await credentials();
  await expect(dialog).toContainText("Your creation is with us", {
    timeout: 25000,
  });
  await expect(p.getByText("Quick Chat")).toHaveAttribute(
    "href",
    /wa.me\/918097015765.*K-/,
  );
  await expect(p.locator(".preview")).toHaveJSProperty("complete", true);
  await p.reload();
  await p.getByText("My Creations").first().click();
  await p.getByText("Edit name").click();
  await p.getByLabel("Display name").fill("Kissa Test");
  await p.getByText("Save name").click();
  await expect(p.locator("dialog h2")).toContainText("Kissa Test");
  await p.getByText("Log out").click();
  await expect(dialog).not.toBeVisible();
  await p.getByText("My Creations").first().click();
  await p.getByText("New here? Create account").click();
  await credentials();
  await expect(dialog).toContainText("An account already exists");
  await p.getByText("Already registered? Log in").click();
  await credentials();
  await expect(dialog.locator(".entry")).toHaveCount(1, { timeout: 20000 });
  // A returning customer submits another design after a full page reload.
  await p.reload();
  await p.setViewportSize({ width: 390, height: 844 });
  await p.getByText("Upload here").click();
  await p.locator("[type=file]").setInputFiles("public/world.webp");
  await p.locator("select").selectOption("Mumbai");

  // Lose the browser response after the server saves the first attempt.
  await p.evaluate(() => {
    const original = window.fetch.bind(window);
    let dropReply = true;
    window.fetch = async (input, options) => {
      const response = await original(input, options);
      if (dropReply && input === "/api/submit" && response.ok) {
        dropReply = false;
        throw new TypeError("Failed to fetch");
      }
      return response;
    };
  });
  // The request is still confirmed if loading My Creations is interrupted.
  await p.route("**/api/stories", (route) => route.abort("connectionreset"), {
    times: 1,
  });
  await p.getByText("Submit for a quote").click();
  await expect(dialog).toContainText("Your creation is with us", {
    timeout: 20000,
  });
  await p.getByText("Load request details").click();
  await p.getByText("Wait for an update").click();
  await expect(dialog.locator(".entry")).toHaveCount(2);
});

test("signed-out mobile upload keeps artwork through sign-in", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const uploads = [];
  await page.route("**/api/submit", async (route) => {
    uploads.push(route.request().postData());
    await route.fulfill({ json: { id: "test-story" } });
  });
  await page.route("**/api/login", (route) =>
    route.fulfill({ json: { ok: true } }),
  );
  await page.route("**/api/stories", (route) =>
    route.fulfill({ json: { name: "Kissa Test", stories: [], images: {} } }),
  );
  await page.goto("/#circle");
  await page.getByText("Upload here").click();
  await page.locator("input[type=file]").setInputFiles("public/world.webp");
  await page.locator("select").selectOption("Amravati");
  await page.getByText("Submit for a quote").click();
  await expect(
    page.getByRole("heading", { name: "Create your account" }),
  ).toBeVisible();
  await expect(page.locator("dialog")).toContainText(
    "Your Story Circle artwork is ready.",
  );
  expect(uploads).toHaveLength(0);
  await page.getByText("Already registered? Log in").click();
  await page.getByLabel("Indian mobile number").fill("9000000000");
  await page.locator("input[name=password]").fill("test-only-password");
  await page.getByRole("button", { name: "Log in & submit" }).click();
  await expect(page.getByText("Your creation is with us!")).toBeVisible();
  expect(uploads).toHaveLength(1);
  expect(uploads[0]).toContain('filename="world.webp"');
  expect(uploads[0]).toContain("Amravati");
});
