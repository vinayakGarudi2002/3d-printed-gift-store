import { createClient } from "@supabase/supabase-js";
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_PUBLISHABLE_KEY } =
  process.env;
const options = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
};
const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, options);
const bucket = db.storage.from("designs");
const auth = () =>
  createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, options).auth;
async function result(query) {
  const { error, data } = await query;
  if (error) throw error;
  return data;
}
export function allow(key, max, seconds) {
  return result(
    db.rpc("consume_attempt", { bucket_key: key, capacity: max, seconds }),
  );
}
export async function send(phone) {
  const { error } = await auth().signInWithOtp({
    phone,
    options: { channel: "whatsapp" },
  });
  return !error;
}
export async function verify(phone, token) {
  const { data, error } = await auth().verifyOtp({ phone, token, type: "sms" });
  if (error || !data.user?.phone_confirmed_at || !data.session) return null;
  return data.user.id;
}
export async function login(id, phone, key) {
  await result(
    db
      .from("profiles")
      .upsert(
        { id, phone, name: "Kissa " + phone.slice(-4) },
        { ignoreDuplicates: true },
      ),
  );
  await result(db.from("sessions").insert({ key, user_id: id }));
}
export async function session(key) {
  const row = await result(
    db
      .from("sessions")
      .select("user_id")
      .eq("key", key)
      .gt("expires", new Date().toISOString())
      .maybeSingle(),
  );
  return row?.user_id;
}
export function logout(key) {
  return result(db.from("sessions").delete().eq("key", key));
}
export function rename(id, name) {
  return result(db.from("profiles").update({ name }).eq("id", id));
}
export async function me(id) {
  const [profile, requests] = await Promise.all([
    result(db.from("profiles").select("name,phone").eq("id", id).single()),
    result(
      db
        .from("requests")
        .select(
          "id,city,createdAt:created_at,quote,payment,production,delivery,amount,history",
        )
        .eq("user_id", id)
        .order("created_at", { ascending: false }),
    ),
  ]);
  return {
    profile,
    requests: requests.map((r) => ({ ...r, image: "/api/images/" + r.id })),
  };
}
export async function find(uid, client) {
  const row = await result(
    db
      .from("requests")
      .select("id")
      .eq("user_id", uid)
      .eq("client_id", client)
      .maybeSingle(),
  );
  return row?.id;
}
export async function submit(row, bytes) {
  const path = row.user_id + "/" + row.id + ".webp";
  await result(bucket.upload(path, bytes, { contentType: "image/webp" }));
  const { error } = await db.from("requests").insert(row);
  if (!error) return row.id;
  // A timeout may conceal a successful insert. Confirm ownership before cleanup.
  const existing = await find(row.user_id, row.client_id);
  if (existing === row.id) return existing;
  if (existing || error.code?.startsWith("23"))
    await result(bucket.remove([path]));
  if (existing) return existing;
  throw error;
}
export async function image(uid, id) {
  if (!/^[a-f0-9-]{36}$/.test(id)) return;
  const row = await result(
    db
      .from("requests")
      .select("id")
      .eq("user_id", uid)
      .eq("id", id)
      .maybeSingle(),
  );
  if (!row) return;
  const blob = await result(bucket.download(uid + "/" + row.id + ".webp"));
  return Buffer.from(await blob.arrayBuffer());
}
