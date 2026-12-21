import express from "express";
import sharp from "sharp";
import { randomUUID, randomBytes, createHash } from "node:crypto";
import { cities } from "../server/cities.js";
const dev =
  process.env.LOCAL_DEVELOPMENT === "true" &&
  !process.env.VERCEL &&
  process.env.NODE_ENV !== "production";
const store = dev
  ? await import("../server/local.js")
  : await import("../server/cloud.js");
const business = process.env.BUSINESS_WHATSAPP || "";
const cookie = dev ? "kissa" : "__Host-kissa";
const hash = (s) => createHash("sha256").update(s).digest("hex");
const app = express();
export default app;
app.disable("x-powered-by");
function check(ok, msg, status = 400) {
  if (!ok) throw Object.assign(new Error(msg), { safeStatus: status });
}
app.use((req, res, next) => {
  res.set({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (req.method !== "GET") {
    check(req.is("application/json"), "Send JSON.", 415);
    const origin = req.get("origin");
    check(
      !origin || origin === (dev ? "http://" : "https://") + req.get("host"),
      "Invalid origin.",
      403,
    );
  }
  next();
});
app.use(express.json({ limit: "4250kb" }));
app.use(async (req, res, next) => {
  const token = req
    .get("cookie")
    ?.split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(cookie + "="))
    ?.slice(cookie.length + 1);
  if (token) {
    req.key = hash(token);
    req.uid = await store.session(req.key);
  }
  next();
});
async function number(req, action) {
  const phone = req.body?.phone;
  check(
    typeof phone === "string" && /^[6-9]\d{9}$/.test(phone),
    "Enter a 10-digit Indian mobile number.",
  );
  const ip = process.env.VERCEL
    ? req.get("x-vercel-forwarded-for") || req.get("x-forwarded-for")
    : req.socket.remoteAddress;
  const send = action === "send";
  check(
    (await store.allow(hash(action + ip), send ? 20 : 60, 600)) &&
      (await store.allow(hash(action + phone), send ? 1 : 5, send ? 60 : 300)),
    "Please wait before trying again.",
    429,
  );
  return "+91" + phone;
}
app.post("/api/otp", async (req, res) => {
  const result = await store.send(await number(req, "send"));
  check(
    result,
    "Unable to send a code. Check your number or try again later.",
    503,
  );
  res.json(dev ? result : { ok: true });
});
app.post("/api/verify", async (req, res) => {
  const phone = await number(req, "verify");
  const code = req.body.code;
  check(
    typeof code === "string" && /^\d{6}$/.test(code),
    "Enter the six-digit code.",
  );
  const uid = await store.verify(phone, code);
  check(uid, "Incorrect or expired code.", 401);
  const token = randomBytes(32).toString("hex");
  if (req.key) await store.logout(req.key);
  await store.login(uid, phone, hash(token));
  res
    .cookie(cookie, token, {
      httpOnly: true,
      secure: !dev,
      sameSite: "lax",
      path: "/",
      maxAge: 86400000,
    })
    .json({ ok: true });
});
app.post("/api/logout", async (req, res) => {
  if (req.key) await store.logout(req.key);
  res
    .clearCookie(cookie, {
      path: "/",
      secure: !dev,
      httpOnly: true,
      sameSite: "lax",
    })
    .json({ ok: true });
});
app.get("/api/me", async (req, res) => {
  const data = req.uid
    ? await store.me(req.uid)
    : { profile: null, requests: [] };
  res.json({
    ...data,
    dev,
    business: /^[1-9]\d{7,14}$/.test(business) ? business : "",
  });
});
app.use((req, res, next) => {
  check(req.uid, "Sign in to continue.", 401);
  next();
});
app.patch("/api/profile", async (req, res) => {
  const name = typeof req.body?.name === "string" && req.body.name.trim();
  check(
    name && name.length <= 40 && !/\p{Cc}/u.test(name),
    "Enter a name up to 40 characters.",
  );
  await store.rename(req.uid, name);
  res.json({ ok: true });
});
app.post("/api/requests", async (req, res) => {
  const { city, clientId, image } = req.body || {};
  check(cities.includes(city), "Choose a district in Maharashtra.");
  check(
    typeof clientId === "string" &&
      /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(clientId),
    "Invalid request ID.",
  );
  const match =
    typeof image === "string" &&
    /^data:image\/(jpeg|png|webp);base64,([\w+/]+={0,2})$/.exec(image);
  check(match, "Choose a JPEG, PNG or WebP image.");
  const bytes = Buffer.from(match[2], "base64");
  check(bytes.length <= 3145728, "Image exceeds 3 MB.", 413);
  const previous = await store.find(req.uid, clientId);
  if (previous) return res.json({ id: previous });
  check(
    await store.allow(hash("upload" + req.uid), 20, 3600),
    "Too many uploads. Try later.",
    429,
  );
  let clean;
  try {
    const input = sharp(bytes, {
      limitInputPixels: 25000000,
      failOn: "warning",
    });
    const meta = await input.metadata();
    if (meta.format === match[1] && !(meta.pages > 1))
      clean = await input
        .rotate()
        .resize(4096, 4096, { fit: "inside", withoutEnlargement: true })
        .flatten({ background: "white" })
        .webp({ quality: 95 })
        .toBuffer();
  } catch {
    /* Invalid or oversized image */
  }
  check(
    clean && clean.length <= 4194304,
    "Use a still image under 25 megapixels. Try a smaller file.",
  );
  const id = await store.submit(
    { id: randomUUID(), user_id: req.uid, city, client_id: clientId },
    clean,
  );
  res.json({ id });
});
app.get("/api/images/:id", async (req, res) => {
  const data = await store.image(req.uid, req.params.id);
  check(data, "Image unavailable.", 404);
  res.type("image/webp").send(data);
});
app.use((err, req, res, next) => {
  const status =
    err.safeStatus ||
    (err.type === "entity.too.large"
      ? 413
      : err.type === "entity.parse.failed"
        ? 400
        : 503);
  res
    .status(status)
    .json({
      error: err.safeStatus
        ? err.message
        : "Could not complete that action. Try again shortly.",
    });
});
