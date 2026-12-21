import { DatabaseSync } from "node:sqlite";
import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
mkdirSync(".local", { recursive: true, mode: 0o700 });
const db = new DatabaseSync(
  process.env.KISSA_TEST === "1" ? ".local/test.sqlite" : ".local/kissa.sqlite",
);
db.exec(`create table if not exists profiles(phone text primary key,name text);
create table if not exists sessions(key text primary key,phone text,expires integer);
create table if not exists requests(id text primary key,phone text,client text,city text,createdAt text,image blob,
quote text default 'Requested', payment text default 'Awaiting quote',production text default 'Not started',delivery text default 'Not dispatched',amount real, history text,unique(phone,client));
create trigger if not exists changes after update of quote,payment,production,delivery,amount on requests begin
 update requests set history=json_insert(old.history,'$[#]',json_object('at',strftime('%Y-%m-%dT%H:%M:%SZ'),'text',new.quote||' · '||coalesce(new.amount,'')||' · '||new.payment||' · '||new.production||' · '||new.delivery)) where id=new.id;
end;`);
const limits = new Map();
const codes = new Map();
export function allow(key, max, seconds) {
  if (process.env.KISSA_TEST === "1" && seconds === 60) seconds = 1;
  const now = Date.now();
  const values = (limits.get(key) || []).filter(
    (t) => t > now - seconds * 1000,
  );
  if (values.length >= max) return false;
  limits.set(key, [...values, now]);
  return true;
}
export function send(phone) {
  const code = String(randomInt(100000, 1000000));
  codes.set(phone, { code, expires: Date.now() + 300000 });
  return { code };
}
export function verify(phone, code) {
  const entry = codes.get(phone);
  if (entry?.code !== code || entry.expires < Date.now()) return;
  codes.delete(phone);
  return phone;
}
export function login(uid, phone, key) {
  db.prepare("insert or ignore into profiles values (?,?)").run(
    phone,
    "Kissa " + phone.slice(-4),
  );
  db.prepare("insert into sessions values (?,?,?)").run(
    key,
    uid,
    Date.now() + 86400000,
  );
}
export function session(key) {
  return db
    .prepare("select phone from sessions where key=? and expires>?")
    .get(key, Date.now())?.phone;
}
export function logout(key) {
  db.prepare("delete from sessions where key=?").run(key);
}
export function rename(uid, name) {
  db.prepare("update profiles set name=? where phone=?").run(name, uid);
}
export function me(uid) {
  const requests = db
    .prepare(
      "select id,city,createdAt,quote,payment,production,delivery,amount,history from requests where phone=? order by createdAt desc",
    )
    .all(uid);
  return {
    profile: db.prepare("select * from profiles where phone=?").get(uid),
    requests: requests.map((row) => ({
      ...row,
      image: "/api/images/" + row.id,
      history: JSON.parse(row.history),
    })),
  };
}
export function find(uid, client) {
  return db
    .prepare("select id from requests where phone=? and client=?")
    .get(uid, client)?.id;
}
export function submit({ id, user_id, city, client_id }, image) {
  const at = new Date().toISOString();
  db.prepare(
    "insert or ignore into requests(id,phone,client,city,createdAt,image,history) values(?,?,?,?,?,?,?)",
  ).run(
    id,
    user_id,
    client_id,
    city,
    at,
    image,
    JSON.stringify([{ at, text: "Quotation requested" }]),
  );
  return find(user_id, client_id);
}
export function image(uid, id) {
  const row = db
    .prepare("select image from requests where phone=? and id=?")
    .get(uid, id);
  return row && Buffer.from(row.image);
}
