import { createClient } from "npm:@supabase/supabase-js@2.120.1";
import { pictureFor, readOptions, rulesFor } from "../_shared/catalogue.js";
const options = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
};
const url = Deno.env.get("SUPABASE_URL")!;
const db = createClient(
  url,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  options,
);
const bucket = db.storage.from("designs");
const uuid =
  /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const hash = async (s: string) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)),
    ),
    (x) => x.toString(16).padStart(2, "0"),
  ).join("");
function fail(error: string, status = 400): never {
  throw Response.json({ error }, { status });
}
function check<T>({ data, error }: { data: T; error: unknown }): T {
  if (error) throw error;
  return data;
}
async function limit(key: string, capacity: number) {
  if (
    !check(
      await db.rpc("consume_attempt", {
        bucket_key: await hash(key),
        capacity,
        seconds: 900,
      }),
    )
  )
    fail("Too many attempts. Please try again in 15 minutes.", 429);
}
const duplicate =
  "An account already exists with this mobile number. Please log in to continue.";
async function authenticate(
  action: string,
  phone: string,
  password: string,
  ip: string,
) {
  if (
    typeof phone !== "string" ||
    !/^([6-9][0-9]{9})$/.test(phone) ||
    typeof password !== "string" ||
    password.length < 8 ||
    new TextEncoder().encode(password).length > 72
  )
    fail("Enter a valid Indian mobile and a password of 8 to 72 bytes.");
  await limit(action + ip, 30);
  await limit(action + ":mobile:" + phone, 7);
  const profile = check(
    await db.from("profiles").select("id").eq("phone", phone).maybeSingle(),
  );
  let id = profile?.id;
  if (action === "register") {
    if (id) fail(duplicate, 409);
    // A random internal Auth identifier, never used as proof of phone ownership.
    const { data, error } = await db.auth.admin.createUser({
      email: crypto.randomUUID() + "@accounts.kissa.invalid",
      email_confirm: true,
      password,
    });
    if (error || !data.user)
      fail(
        "Could not create your account. Try a stronger password or try again later.",
      );
    id = data.user.id;
    const saved = await db
      .from("profiles")
      .insert({ id, phone, name: "Storyteller " + phone.slice(-3) });
    if (saved.error) {
      await db.auth.admin.deleteUser(id);
      if (saved.error.code === "23505") fail(duplicate, 409);
      throw saved.error;
    }
  } else {
    const email = id
      ? check(await db.auth.admin.getUserById(id)).user?.email
      : null;
    const auth = createClient(
      url,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      options,
    ).auth;
    const login = await auth.signInWithPassword({
      email: email || "unknown@accounts.kissa.invalid",
      password,
    });
    if (!id || login.error || login.data.user?.id !== id)
      fail("Check your mobile number and password and try again.", 401);
    await auth.signOut({ scope: "local" });
  }
  const token = crypto.randomUUID() + crypto.randomUUID();
  check(
    await db.from("sessions").insert({ key: await hash(token), user_id: id }),
  );
  return Response.json({ ok: true }, { headers: { "x-kissa-session": token } });
}
async function store(file: File, path: string) {
  if (file.size > 4194304 || file.size < 24)
    fail("Choose an image up to 4 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const starts = (...n: number[]) => n.every((v, i) => bytes[i] === v);
  const type = starts(137, 80, 78, 71, 13, 10, 26, 10)
    ? "image/png"
    : starts(255, 216, 255)
      ? "image/jpeg"
      : starts(82, 73, 70, 70) &&
          new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP"
        ? "image/webp"
        : "";
  if (!type || file.type !== type)
    fail("Please use a valid PNG, JPEG or WebP.");
  const upload = await bucket.upload(path, bytes, {
    contentType: type,
    upsert: false,
  });
  if (upload.error && Number(upload.error.statusCode) !== 409)
    throw upload.error;
}
async function submit(req: Request, user_id: string) {
  await limit("submit:" + user_id, 20);
  const form = await req.formData();
  // The district is agreed on WhatsApp. Older open pages may still send one.
  const city = String(form.get("city") || "") || null,
    theme = String(form.get("theme") || "") || null,
    client_id = String(form.get("key")),
    revision = String(form.get("revision") || "");
  if (!uuid.test(client_id) || (revision && !uuid.test(revision)))
    fail("Please refresh the page and try again.");
  const lookup = async () =>
    check(
      await db
        .from("requests")
        .select(
          "id,review,versions,cancelled,product_type,product_options,artwork,submission",
        )
        .eq("user_id", user_id)
        .eq(revision ? "id" : "client_id", revision || client_id)
        .maybeSingle(),
    );
  const alreadySaved = (r: Awaited<ReturnType<typeof lookup>>) =>
    r?.submission === client_id ||
    r?.versions.some((v: { id: string }) => v.id === client_id);
  const story = await lookup();
  if (story && alreadySaved(story)) return { id: story.id };
  if (
    revision &&
    (!story || story.cancelled || story.review !== "Revision Required")
  )
    fail("Please refresh My Creations to see the latest review.", 409);
  const product_type = String(
    story?.product_type || form.get("product") || "STORY_CIRCLE",
  );
  const rules = rulesFor(product_type);
  if (!rules) fail("Choose a valid product.");
  // Pages opened before this release send revisions without the form answers.
  const answered = !revision || form.has("answers");
  const { options: product_options, error } = answered
    ? readOptions(product_type, (name: string) => form.get(name))
    : {};
  if (error) fail(error);
  if (!["passion", "together", "world", null].includes(theme))
    fail("Choose a valid theme.");
  const sent = form.get("file");
  const file = sent instanceof File && sent.size > 0 ? sent : null;
  const picture = pictureFor(
    rules,
    product_options?.selected ?? story?.product_options?.selected,
  );
  if (file && picture === "none")
    fail("Choose “My own design” to send your own picture.");
  if (
    !file &&
    picture === "required" &&
    !(story?.artwork && answered && rules.fields.length)
  )
    fail("Choose an image up to 4 MB.");
  if (file) await store(file, user_id + "/" + client_id);
  const saved = await (
    revision
      ? db
          .from("requests")
          .update({
            ...(file ? { artwork: client_id } : {}),
            ...(product_options ? { product_options } : {}),
            submission: client_id,
            reason: null,
            review: "Awaiting Review",
          })
          .eq("id", revision)
          .eq("user_id", user_id)
          .eq("review", "Revision Required")
          .is("cancelled", null)
      : db.from("requests").insert({
          id: crypto.randomUUID(),
          user_id,
          client_id,
          city,
          theme,
          product_type,
          product_options,
          artwork: file ? client_id : null,
        })
  )
    .select("id")
    .maybeSingle();
  if (saved.data) return saved.data;
  const retry = await lookup();
  if (retry && alreadySaved(retry)) return { id: retry.id };
  if (saved.error?.code === "23514")
    fail("Please check your details and try again.");
  fail(
    "We couldn’t save this version. Refresh My Creations and try again.",
    409,
  );
}
Deno.serve(async (req) => {
  try {
    const action = new URL(req.url).pathname.split("/").pop()!;
    if (req.method !== "POST") fail("POST required", 405);
    if (
      Number(req.headers.get("content-length")) >
      (action === "submit" ? 4250000 : 4096)
    )
      fail("Request too large.", 413);
    if (action === "login" || action === "register") {
      const { phone, password } = await req.json();
      return await authenticate(
        action,
        phone,
        password,
        req.headers.get("x-forwarded-for")?.split(",").pop() || "unknown",
      );
    }
    const key = await hash(req.headers.get("x-kissa-session") || "");
    if (action === "logout") {
      check(await db.from("sessions").delete().eq("key", key));
      return Response.json({ ok: true });
    }
    const user = check(
      await db
        .from("sessions")
        .select("user_id")
        .eq("key", key)
        .gt("expires", new Date().toISOString())
        .maybeSingle(),
    );
    if (!user) fail("Please log in to continue.", 401);
    const id = user.user_id;
    if (action === "submit") return Response.json(await submit(req, id));
    if (action === "name") {
      const { name } = await req.json();
      if (typeof name !== "string" || !name.trim() || name.length > 40)
        fail("Enter a name up to 40 characters.");
      check(
        await db.from("profiles").update({ name: name.trim() }).eq("id", id),
      );
    } else if (action !== "stories") fail("Unknown action.", 404);
    const profile = check(
      await db.from("profiles").select("name,phone").eq("id", id).single(),
    );
    const stories = check(
      await db
        .from("requests")
        .select("*")
        .eq("user_id", id)
        .order("created_at", { ascending: false }),
    );
    const paths = stories.flatMap((s) =>
      s.versions.map((v: { id: string }) => id + "/" + v.id),
    );
    const links = paths.length
      ? check(await bucket.createSignedUrls(paths, 1800))
      : [];
    const images = Object.fromEntries(
      links.map((x) => [x.path?.split("/")[1], x.signedUrl]),
    );
    return Response.json({ ...profile, stories, images });
  } catch (e) {
    if (e instanceof Response) return e;
    console.error("stories", e?.code || e?.name || "unexpected");
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
});
