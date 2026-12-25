import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Upload,
  X,
  Copy,
  Check,
  MapPin,
  Plus,
  ImageUp,
  Lightbulb,
  MessageCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";

import { Circle, Photo, copyText } from "./Circle";
import {
  products,
  listed,
  productOf,
  sharedFaq,
  homeSteps,
} from "./products.js";
import {
  pictureFor,
  readOptions,
} from "../supabase/functions/_shared/catalogue.js";
const businessNumber = (
  import.meta.env.VITE_BUSINESS_WHATSAPP || "918097015765"
)
  .trim()
  .replace(/^\+/, "")
  .replace(/[ ()-]/g, "");
const whatsappUrl = /^[1-9]\d{7,14}$/.test(businessNumber)
  ? `https://wa.me/${businessNumber}`
  : "";

function Logo({ close }) {
  return (
    <a className="logo" aria-label="Aayam" onClick={close} href="#">
      <img width="40" height="40" alt="" src="/aayam.svg" />
      ayam
    </a>
  );
}
function contact(product, s) {
  const options = s?.product_options;
  const title = product.examples.find((t) => t.id === options?.selected)?.title;
  return chat(
    [
      "Hi Aayam! I’m interested in " + product.chat + ".",
      title && "Selected design: " + title,
      options?.quantity && "Quantity: " + options.quantity,
      s?.reference && "Request ID: " + s.reference,
      "Please help me with the quote and next steps.",
    ]
      .filter(Boolean)
      .join("\n"),
  );
}
function Summary({ s }) {
  const q = s.product_options?.quantity;
  return (
    <small>
      {productOf(s).name}
      {q && " × " + q} · {new Date(s.created_at).toLocaleDateString("en-IN")}
    </small>
  );
}
function Header({ open }) {
  return (
    <header id="top">
      <div className="wrap nav">
        <Logo />
        <nav>
          <a href="#">Products</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQs</a>
        </nav>
        <button className="outline" onClick={() => open("portal")}>
          <UserRound size={18} /> My Creations
        </button>
      </div>
    </header>
  );
}
function Footer({ product }) {
  return (
    <footer>
      <div className="wrap nav">
        <Logo />
        <a href={contact(product)}>WhatsApp Aayam ↗</a>
      </div>
    </footer>
  );
}
function Tiles({ items }) {
  return (
    <ul className="tiles">
      {items.map((p, i) => (
        <li key={p.id}>
          <a href={"#" + p.slug}>
            <Photo {...p.tile} priority={i < 4} />
            <h3>{p.name}</h3>
            <p>{p.short}</p>
            <b>{p.from}</b>
          </a>
        </li>
      ))}
    </ul>
  );
}
function How({ steps }) {
  return (
    <section className="wrap process" id="how">
      <h2>
        How it <em>works</em>
      </h2>
      <ol>
        {steps.map(([title, copy], i) => (
          <li key={title}>
            <h3>
              <span>0{i + 1}</span>
              {title}
            </h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Faq({ items }) {
  return (
    <section className="wrap faq" id="faq">
      <h2>
        Good to <em>know</em>
      </h2>
      <div>
        {items.map(([q, a]) => (
          <details key={q} id={q.startsWith("How much") ? "price" : undefined}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function CustomBand() {
  return (
    <section className="ready">
      <h2>
        Have something <em>else</em> in mind?
      </h2>
      <p>
        Tell us your idea. We reply with a price, or tell you why we can’t make
        it.
      </p>
      <a className="primary" href="#custom">
        Request your own design <ArrowRight />
      </a>
    </section>
  );
}
function Home({ open }) {
  return (
    <>
      <Header open={open} />
      <main>
        <section className="wrap shop" id="products">
          <div className="opening">
            <h1>
              Your world. <em>In a new dimension.</em>
            </h1>
            <p>
              Personalised pieces, 3D printed in black and white. Pick one and
              make it yours.
            </p>
          </div>
          <Tiles items={listed} />
          <small>
            <MapPin size={15} />
            Delivery across Maharashtra, including Mumbai
          </small>
        </section>
        <CustomBand />
        <How steps={homeSteps} />
        <Faq items={sharedFaq} />
      </main>
      <Footer product={productOf({ product_type: "CUSTOM" })} />
    </>
  );
}
function ProductPage({
  product,
  open,
  index,
  choose,
  create,
  order,
  returning,
}) {
  const theme = product.examples[index];
  // Products that start with a prompt. The others start with a form.
  const design = ["design", "choose"].includes(product.flow);
  const custom = product.flow === "custom";
  const upload = () => (product.own ? order(product.own) : open("upload"));
  const others = listed.filter((p) => p !== product);
  return (
    <>
      <Header open={open} />
      <main>
        <section className="intro wrap">
          <div className="opening">
            <a className="text back" href="#">
              <ArrowLeft size={18} /> All products
            </a>
            <h1>{custom ? product.headline : product.name}</h1>
            <p>{custom ? product.upload : product.short}</p>
          </div>
          {theme ? (
            <Circle
              themes={product.examples}
              name={product.name}
              index={index}
              choose={choose}
            />
          ) : (
            <div className="showcase ideas">
              <h2>Some ideas</h2>
              <ul>
                {product.ideas.map((idea) => (
                  <li key={idea}>
                    <Lightbulb size={20} /> {idea}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="invitation">
            {theme && (
              <div className="example" aria-live="polite" aria-atomic="true">
                <h2>{theme.title}</h2>
                <blockquote>“{theme.story}”</blockquote>
              </div>
            )}
            <button
              className="primary"
              onClick={() => (design ? create(theme) : upload())}
            >
              {product.cta} {design ? <Copy size={18} /> : <ArrowRight />}
            </button>
            <small>{product.helper}</small>
            {product.asIs && (
              <button className="outline second" onClick={() => order(theme)}>
                {product.asIs}
              </button>
            )}
            {product.make && (
              <button
                className="outline second"
                onClick={() => create(theme || product.freestyle)}
              >
                {product.make} <Copy size={16} />
              </button>
            )}
            <p className="cost">{product.price}</p>
            {design && (
              <div className="have">
                Already have a design?{" "}
                <button
                  className={returning ? "outline" : "text"}
                  onClick={upload}
                >
                  Upload here <Upload size={16} />
                </button>
              </div>
            )}
            <small>
              <MapPin size={15} />
              Delivery across Maharashtra, including Mumbai
            </small>
          </div>
        </section>
        {!custom && (
          <section className="free">
            <div className="wrap pair">
              <Photo {...product.collection} />
              <div>
                <h2>
                  Have a different <em>{product.free}</em> in mind?
                </h2>
                <p>{product.intro}</p>
                {design ? (
                  <button
                    className="outline"
                    onClick={() => create(product.freestyle)}
                  >
                    Create from scratch <Copy size={16} />
                  </button>
                ) : (
                  <a className="outline link" href="#custom">
                    Request your own design <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </section>
        )}
        <How steps={product.steps} />
        {!custom && (
          <>
            <section className="wrap pair product">
              <div>
                <h2>
                  The <em>{product.name}</em>
                </h2>
                <p>{product.description}</p>
                <ul>
                  {product.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                  <li>Delivery across Maharashtra, including Mumbai</li>
                </ul>
                <FinishNote product={product} />
              </div>
              <Photo {...product.detail} />
            </section>
            <section className="ready">
              <h2>
                Ready to bring your <em>{product.name}</em> to life?
              </h2>
              <p>
                {product.ready ||
                  "Upload your favourite design and we'll take it from here."}
              </p>
              <button className="primary" onClick={upload}>
                {design ? <Upload size={18} /> : null}
                {design ? "Upload my design" : product.cta}
              </button>
            </section>
          </>
        )}
        <Faq items={[...product.faq, ...sharedFaq]} />
        <section className="wrap shop more">
          <h2>
            More from <em>Aayam</em>
          </h2>
          <Tiles items={others} />
        </section>
      </main>
      <Footer product={product} />
    </>
  );
}
function FinishNote({ product }) {
  if (product.discuss)
    return (
      <p className="finish">
        <a href={contact(product)} target="_blank" rel="noreferrer">
          {product.discuss}
        </a>
      </p>
    );
  return (
    <p className="finish">
      Available in our signature black &amp; white finish. Looking for another
      colour?{" "}
      <a
        target="_blank"
        rel="noreferrer"
        href={chat(
          `Hi Aayam! Could I check colour availability for a ${product.name}?`,
        )}
      >
        Chat with us on WhatsApp
      </a>{" "}
      to check availability.
    </p>
  );
}
// One question of the order form, drawn from the shared catalogue.
function Field({ field, value, change }) {
  const { id, type, label, hint, options, empty, min, max, rows = 3 } = field;
  const props = {
    value,
    required: field.required,
    onChange: (e) => change({ [id]: e.target.value }),
  };
  return (
    <label>
      {label}
      {type === "range" && ` · ${value}${field.unit || ""}`}
      {type === "select" ? (
        <select {...props}>
          <option value="">{empty || "Please choose"}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea {...props} maxLength={max} rows={rows} placeholder={hint} />
      ) : type === "text" ? (
        <input {...props} maxLength={max} placeholder={hint} />
      ) : (
        <input {...props} type={type} min={min} max={max} />
      )}
    </label>
  );
}
function Designs({ product, value, pick }) {
  return (
    <div className="designs" role="radiogroup" aria-label="Design">
      {product.examples.map((t) => (
        <label key={t.id}>
          <input
            type="radio"
            name="design"
            checked={value === t.id}
            onChange={() => pick(t)}
          />
          <img src={"/" + t.image + "-small.webp"} alt="" />
          {t.title}
        </label>
      ))}
      {product.own && (
        <label>
          <input
            type="radio"
            name="design"
            checked={value === product.own.id}
            onChange={() => pick(product.own)}
          />
          <span className="ownDesign">
            <ImageUp size={30} />
          </span>
          {product.own.title}
        </label>
      )}
    </div>
  );
}
// What the customer asked for, shown inside a saved request.
function Answers({ s }) {
  const product = productOf(s),
    options = s.product_options || {};
  const chosen = product.examples.find((t) => t.id === options.selected);
  const rows = [
    product.flow === "choose" && ["Design", (chosen || product.own).title],
    ...(product.rules?.fields || [])
      .filter((f) => f.type !== "range" && options[f.id])
      .map((f) => [f.label.replace(" (optional)", ""), options[f.id]]),
  ].filter(Boolean);
  if (!rows.length) return null;
  return (
    <dl className="answers">
      {rows.map(([label, text]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
// The customer's picture, unless they ordered one of our designs.
const sentPicture = (s) =>
  s.artwork &&
  !(
    productOf(s).flow === "choose" &&
    productOf(s).examples.some((t) => t.id === s.product_options?.selected)
  );
function Thumb({ s, images }) {
  const product = productOf(s);
  const example =
    product.examples.find((t) => t.id === s.product_options?.selected) ||
    product.tile;
  if (sentPicture(s)) return <img src={images[s.artwork]} alt="" />;
  if (example) return <img src={"/" + example.image + "-small.webp"} alt="" />;
  return (
    <span className="thumb">
      <Lightbulb />
    </span>
  );
}
async function api(path, data, method = "POST") {
  const multipart = data instanceof FormData;
  const signal = AbortSignal.timeout(path === "submit" ? 45000 : 20000);
  const send = async () => {
    const res = await fetch("/api/" + path, {
      method,
      headers: multipart ? {} : { "Content-Type": "application/json" },
      body: multipart ? data : JSON.stringify(data || {}),
      cache: "no-store",
      signal,
    });
    const result = await res.json().catch((error) => {
      if (signal.aborted) throw error;
      return { error: "Service unavailable. Please try again." };
    });
    return { res, result };
  };
  let response;
  try {
    response = await send();
  } catch {
    // Retrying a submission reuses its existing key, even if it already saved.
    if (path === "submit" && !signal.aborted)
      response = await send().catch(() => null);
    if (!response)
      throw new Error(
        path === "submit"
          ? "We couldn’t finish the upload. Your artwork is still selected. Try submitting again."
          : "Couldn’t connect to Aayam. Check your connection and try again.",
      );
  }
  const { res, result } = response;
  if (!res.ok || result.error)
    throw Object.assign(new Error(result.error || "Please try again."), {
      status: res.status,
    });
  return result;
}
function track(step) {
  performance.mark("aayam:" + step);
}
const chat = (text) => whatsappUrl + "?text=" + encodeURIComponent(text);
function status(s) {
  if (s.cancelled) return "Cancelled";
  if (s.delivery !== "Not dispatched") return s.delivery;
  if (s.production !== "Not started") return s.production;
  if (s.advance_at) return "Advance verified";
  if (s.location_at && s.confirmed_at) return "Awaiting advance payment";
  if (s.amount)
    return s.confirmed_at ? "Confirm delivery location" : "Quotation available";
  if (s.review === "Declined") return "Not possible";
  if (s.review === "Accepted")
    return s.artwork ? "Artwork accepted" : "Request accepted";
  return s.review;
}
const money = (n) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
function Story({ s, account, revise, success, back }) {
  const total = Math.round((s.amount + s.shipping) * 100),
    advance = Math.ceil(total / 2);
  const [version, setVersion] = useState(null);
  const product = productOf(s);
  const chosen = product.examples.find(
    (t) => t.id === s.product_options?.selected,
  );
  return (
    <>
      <button className="text" onClick={back}>
        <ArrowLeft /> My Creations
      </button>
      {success && (
        <p role="status" className="note">
          Your creation is with us! We'll review it and get back to you soon.
        </p>
      )}
      <h2>{status(s)}</h2>
      <Summary s={s} />
      <Answers s={s} />
      <small>{[s.reference, s.city].filter(Boolean).join(" · ")}</small>
      <p>
        {s.cancelled ||
          s.reason ||
          (s.delivery === "Delivered"
            ? "Your creation has arrived."
            : s.delivery === "Dispatched"
              ? "Your creation is on its way."
              : s.paid_at
                ? "Payment complete. Follow your creation below."
                : s.advance_at
                  ? "We’ll share UPI details for the balance before dispatch."
                  : s.confirmed_at && s.location_at
                    ? "Pay the advance using the UPI details shared on WhatsApp. We’ll check it before production."
                    : s.amount
                      ? "Please confirm your quote and delivery location on WhatsApp."
                      : s.review === "Accepted"
                        ? "Your request is approved. Your quote will appear here."
                        : "We’ll check the details and update you here.")}
      </p>
      {!s.cancelled && s.review === "Revision Required" && (
        <button className="primary" onClick={revise}>
          {product.rules?.image === "required" && !product.rules.fields.length
            ? "Upload revised artwork"
            : "Update my request"}
        </button>
      )}
      {(sentPicture(s) || chosen) && (
        <img
          className="preview saved"
          style={{ objectFit: "contain" }}
          src={
            sentPicture(s)
              ? account.images[version || s.artwork]
              : "/" + chosen.image + "-small.webp"
          }
          alt={sentPicture(s) ? "Submitted artwork" : chosen.alt}
        />
      )}
      {s.versions.length > 1 && (
        <label>
          Artwork versions
          <select
            value={version || s.artwork}
            onChange={(e) => setVersion(e.target.value)}
          >
            {s.versions.map((v, i) => (
              <option key={v.id} value={v.id}>
                Version {i + 1} · {new Date(v.at).toLocaleDateString("en-IN")}
              </option>
            ))}
          </select>
        </label>
      )}
      <a
        href={contact(product, s)}
        target="_blank"
        rel="noreferrer"
        className="primary"
      >
        <MessageCircle /> Quick Chat
      </a>
      {success && (
        <button className="text" onClick={back}>
          Wait for an update
        </button>
      )}
      {s.amount && (
        <section className="note">
          <h3>Your quote</h3>
          {Object.entries({
            [product.name]: s.amount,
            Delivery: s.shipping,
            Total: total / 100,
            "50% advance": advance / 100,
            "Balance after advance": (total - advance) / 100,
            Outstanding: s.paid_at
              ? 0
              : (total - (s.advance_at ? advance : 0)) / 100,
          }).map(([label, n]) => (
            <div className="row" key={label}>
              {label}
              <b>{money(n)}</b>
            </div>
          ))}
          <p>
            Quote · {s.quote}
            <br />
            Location · {s.location_at ? "Confirmed" : "Pending"}
            <br />
            Payment · {s.payment}
          </p>
        </section>
      )}
      <h3>Progress so far</h3>
      <ol className="timeline">
        {[...s.history].reverse().map((v, i) => (
          <li key={i}>
            {v.text}
            <small>
              {new Date(v.at).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </small>
          </li>
        ))}
      </ol>
    </>
  );
}
function App() {
  const resolveProduct = () =>
    products.find((p) => p.available && location.hash === "#" + p.slug);
  const [current, switchTo] = useState(() => resolveProduct() || null);
  const [drafts, setDrafts] = useState({});
  useEffect(() => {
    function navigate() {
      // No product in the address means the catalogue. Links to a section of
      // the open page, such as #faq, leave the page as it is.
      const next = resolveProduct() || (location.hash ? undefined : null);
      if (next !== undefined) {
        if (!lock.current) {
          go("");
          revise("");
          pending(false);
        }
        switchTo(next);
        window.scrollTo(0, 0);
      }
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title = current
      ? current.name + " · Aayam"
      : "Aayam · Personalised 3D printed gifts, lamps and cards";
  }, [current]);
  const [mode, setMode] = useState(""),
    [error, err] = useState(""),
    [busy, wait] = useState(false);
  const [account, setAccount] = useState(),
    [active, select] = useState(),
    [success, done] = useState(false),
    [edit, setEdit] = useState(false);

  const [returning, remember] = useState(() => {
    try {
      return localStorage.getItem("aayam-copied") === "1";
    } catch {
      return false;
    }
  });
  const [repeat, repeated] = useState(false);
  async function create(theme) {
    if (lock.current) return;
    lock.current = true;
    try {
      // Our example is only a starting point here. The order is for the picture
      // the customer makes and uploads.
      change({
        inspiration: theme,
        selected: product.flow === "design" ? theme : product.own,
      });
      const ok = await copyText(product.prompt(theme));
      repeated(ok && (mode === "ready" || mode === "manual"));
      go(ok ? "ready" : "manual");
      if (ok) {
        track("copied");
        remember(true);
        try {
          localStorage.setItem("aayam-copied", "1");
        } catch {}
      }
    } finally {
      lock.current = false;
    }
  }
  const [revision, revise] = useState(""),
    [resume, pending] = useState(false);
  const [phone, mobile] = useState(""),
    [visible, show] = useState(false);
  const dialog = useRef(),
    lock = useRef(false);
  const story = account?.stories.find((s) => s.id === active);
  const [dialogProduct, setDialogProduct] = useState(current || products[0]);
  const product = revision
    ? productOf(story)
    : mode
      ? dialogProduct
      : current || products[0];
  const key = revision || product.id;
  const draft = drafts[key] || {};
  const { selected, file, inspiration } = draft;
  const rules = product.rules || { image: "optional", fields: [] };
  const before = revision ? story?.product_options : null;
  // The answer typed now, the answer sent before, or the starting value.
  const answer = (id) =>
    id === "selected"
      ? (selected?.id ?? before?.selected ?? "")
      : (draft[id] ??
        before?.[id] ??
        rules.fields.find((f) => f.id === id)?.start ??
        "");
  const picture = pictureFor(rules, answer("selected"));
  const missing =
    readOptions(product.id, answer).error ||
    (picture === "required" &&
      !file &&
      !(revision && story?.artwork && rules.fields.length) &&
      "Please add your picture.") ||
    (revision && !draft.key && "Make your changes, then submit.");
  // Every change gets a new key, so a retry of the same answers is saved once
  // and changed answers are never mistaken for a retry.
  function change(patch) {
    setDrafts((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch, key: crypto.randomUUID() },
    }));
  }
  const pick = (file) => change({ file });
  function go(next) {
    if (!mode && next) setDialogProduct(current || products[0]);
    err("");
    setMode(next);
    show(false);

    setEdit(false);
  }
  async function run(fn) {
    if (lock.current) return;
    lock.current = true;
    wait(true);
    err("");
    try {
      await fn();
    } catch (e) {
      if (e.status === 401 && mode !== "login" && mode !== "register") {
        setAccount(null);
        pending(mode === "upload");
        go(mode === "upload" && !account ? "register" : "login");
      }
      if (e.status !== 401 || mode === "login" || mode === "register")
        err(e.message);
    } finally {
      wait(false);
      lock.current = false;
    }
  }
  async function refresh() {
    const data = await api("stories");
    setAccount(data);
    return data;
  }
  function open(target) {
    if (target === "portal") {
      pending(false);
      setAccount(null);
      go("portal");
      run(refresh);
      return;
    }
    go(target);
  }
  useEffect(() => {
    if (mode) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
      dialog.current.focus();
    } else dialog.current.close();
  }, [mode, active]);
  useEffect(() => {
    if (!["portal", "detail"].includes(mode) || !account) return;
    function sync() {
      if (!document.hidden && !edit) run(refresh);
    }
    window.addEventListener("focus", sync);
    const timer = setInterval(sync, 60000);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", sync);
    };
  }, [mode, account, edit]);
  useEffect(() => {
    function clearPrivateData() {
      setAccount(null);
      select(null);
      mobile("");
      setDrafts({});
      revise("");
      go("");
    }
    function onStorage(e) {
      if (e.key === "aayam-session-change") clearPrivateData();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  function notifyTabs() {
    try {
      localStorage.setItem("aayam-session-change", String(Date.now()));
    } catch {}
  }
  const [preview, previewUrl] = useState("");
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file.blob);
    previewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  async function startSubmission() {
    if (!account && !(await api("session")).hasSession) {
      pending(true);
      go("register");
      return;
    }
    await submit();
  }
  async function submit() {
    const form = new FormData();
    if (file && picture !== "none") form.set("file", file.blob);
    Object.entries({
      key: draft.key,
      theme: selected?.storageId || "",
      product: product.id,
      selected: answer("selected"),
      ...Object.fromEntries(rules.fields.map((f) => [f.id, answer(f.id)])),
      answers: "1",
      revision,
    }).forEach(([k, v]) => form.set(k, v));
    const result = await api("submit", form);
    track("submitted");
    setDrafts((prev) => ({ ...prev, [key]: undefined }));
    revise("");
    pending(false);
    select(result.id);
    done(true);
    go("detail");
    try {
      await refresh();
    } catch {
      // The saved request is confirmed even if loading its details fails.
    }
  }
  function close() {
    if (!busy) {
      if (revision) {
        setDrafts((prev) => ({ ...prev, [key]: undefined }));
        revise("");
      }
      go("");
    }
  }
  const register = mode === "register";
  return (
    <>
      {current ? (
        <ProductPage
          key={current.id}
          open={open}
          index={drafts[current.id]?.index || 0}
          product={current}
          choose={(index) => change({ index })}
          create={create}
          order={(theme) => {
            change({ selected: theme });
            open("upload");
          }}
          returning={returning}
        />
      ) : (
        <Home open={open} />
      )}
      <dialog
        className={["ready", "manual"].includes(mode) ? "sheet" : ""}
        ref={dialog}
        aria-label="Aayam studio"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <div className="row">
          {mode === "ready" || mode === "manual" ? (
            <span />
          ) : (
            <Logo close={close} />
          )}
          <button
            className="icon"
            aria-label="Close"
            disabled={busy}
            onClick={close}
          >
            <X />
          </button>
        </div>
        <fieldset disabled={busy}>
          {(mode === "ready" || mode === "manual") && (
            <>
              {mode === "ready" ? (
                <>
                  <h2>Your prompt is ready! ✨</h2>
                  <ol>
                    <li>Open ChatGPT.</li>
                    <li>Paste the copied prompt and send it.</li>
                    <li>{product.sheet}</li>
                  </ol>
                </>
              ) : (
                <>
                  <h2>Copy your prompt</h2>
                  <p>
                    Automatic copying failed. Select the text below and choose
                    Copy, or try again.
                  </p>
                  <textarea
                    aria-label="Your prompt"
                    readOnly
                    rows={6}
                    onFocus={(e) => e.target.select()}
                    value={product.prompt(inspiration || product.freestyle)}
                  />
                  <button
                    className="text"
                    onClick={() =>
                      dialog.current.querySelector("textarea").select()
                    }
                  >
                    Select all
                  </button>
                </>
              )}
              <a
                className="primary"
                href="https://chatgpt.com/"
                target="_blank"
                rel="noreferrer"
              >
                Open ChatGPT <ArrowUpRight />
              </a>
              <p>Love your design? Save the image and come back to Aayam.</p>
              <div className="row">
                <button className="text" onClick={() => go("upload")}>
                  Upload my design
                </button>
                <button
                  onClick={() => create(inspiration || product.freestyle)}
                >
                  <Copy size={16} />{" "}
                  <span aria-live="polite">
                    {repeat ? "Copied again" : "Copy again"}
                  </span>
                </button>
              </div>
            </>
          )}
          {mode === "upload" && (
            <>
              <h2>
                {revision
                  ? rules.fields.length
                    ? "Update your request"
                    : "Revise your design"
                  : product.ask || "Share your design"}
              </h2>
              <p>{revision ? story?.reason : product.upload}</p>
              {product.flow === "choose" && (
                <Designs
                  product={product}
                  value={answer("selected")}
                  pick={(theme) => change({ selected: theme })}
                />
              )}
              {file && picture !== "none" && (
                <>
                  <div
                    className={["art", product.preview]
                      .concat(
                        product.preview === "panel"
                          ? [answer("shape"), answer("colour")]
                          : [],
                      )
                      .join(" ")}
                  >
                    <img
                      style={{
                        transform:
                          "scale(" + (answer("scale") || 100) / 100 + ")",
                      }}
                      className="preview"
                      src={preview || undefined}
                      alt="Your artwork preview"
                    />
                  </div>
                  {rules.fields
                    .filter((f) => f.type === "range")
                    .map((f) => (
                      <Field
                        key={f.id}
                        field={f}
                        value={answer(f.id)}
                        change={change}
                      />
                    ))}
                  <button className="text" onClick={() => pick(null)}>
                    Remove image
                  </button>
                </>
              )}
              {picture !== "none" && (
                <label className="drop">
                  <ImageUp />
                  {file
                    ? "Replace image"
                    : product.flow === "photo"
                      ? "Choose or drop your photo"
                      : picture === "optional"
                        ? "Add a picture (optional)"
                        : "Choose or drop artwork"}
                  <small>PNG, JPEG or WebP · up to 4 MB</small>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const blob = e.target.files[0];
                      e.target.value = "";
                      if (blob)
                        run(async () => {
                          if (
                            blob.size > 4194304 ||
                            !["image/png", "image/jpeg", "image/webp"].includes(
                              blob.type,
                            )
                          )
                            throw Error(
                              "Choose a PNG, JPEG or WebP up to 4 MB.",
                            );
                          const image = await createImageBitmap(blob).catch(
                            () => null,
                          );
                          if (!image)
                            throw Error(
                              "This image could not be read. Try another file.",
                            );
                          image.close();
                          pick({ blob });
                          track("preview");
                        });
                    }}
                  />
                </label>
              )}
              <small>We check every request by hand before we print.</small>
              {rules.fields
                .filter((f) => f.type !== "range")
                .map((f) => (
                  <Field
                    key={f.id}
                    field={f}
                    value={answer(f.id)}
                    change={change}
                  />
                ))}
              <p>
                {product.price} · No payment now. We’ll save your request
                privately with your account. We deliver within Maharashtra and
                agree the address with you on WhatsApp.
              </p>
              <button
                className="primary"
                disabled={Boolean(missing)}
                onClick={() => run(startSubmission)}
              >
                {revision
                  ? "Submit revision"
                  : product.submit || "Submit for a quote"}{" "}
                <ArrowRight />
              </button>
              {missing && <small aria-live="polite">{missing}</small>}
              <FinishNote product={product} />
              {revision && (
                <button
                  className="text"
                  onClick={() => {
                    setDrafts((prev) => ({ ...prev, [key]: undefined }));
                    revise("");
                    go("detail");
                  }}
                >
                  Cancel revision
                </button>
              )}
            </>
          )}
          {(register || mode === "login") && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const password = e.target.elements.password.value;
                run(async () => {
                  await api(mode, { phone, password });
                  notifyTabs();
                  track(mode);
                  go(resume ? "upload" : "portal");
                  if (resume) await submit();
                  else await refresh();
                });
              }}
            >
              <h2>{register ? "Create your account" : "Welcome back"}</h2>
              <p>
                {resume
                  ? `Your ${product.name} ${picture === "required" ? "artwork" : "request"} is ready. Sign in to submit it and track the quote.`
                  : "Sign in to view My Creations."}
              </p>
              <label>
                Indian mobile number
                <input
                  required
                  inputMode="numeric"
                  autoComplete="username"
                  placeholder="10 digits"
                  pattern="[6-9][0-9]{9}"
                  value={phone}
                  onChange={(e) =>
                    mobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                />
              </label>
              <label>
                Password · 8 characters or more
                <input
                  name="password"
                  type={visible ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete={register ? "new-password" : "current-password"}
                />
              </label>
              <button
                type="button"
                className="text"
                onClick={() => show(!visible)}
              >
                {visible ? "Hide" : "Show"} password
              </button>
              <button className="primary">
                {register ? "Create account" : "Log in"}
                {resume ? " & submit" : ""}
              </button>
              <button
                type="button"
                className="text"
                onClick={() => go(register ? "login" : "register")}
              >
                {register
                  ? "Already registered? Log in"
                  : "New here? Create account"}
              </button>
              {!register && (
                <p>
                  <a
                    href={chat("Hi Aayam, I need help recovering my account.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Forgot password?
                  </a>{" "}
                  We’ll check ownership on WhatsApp. Never share your password.
                </p>
              )}
            </form>
          )}
          {mode === "detail" && success && !story && (
            <>
              <h2>Your creation is with us!</h2>
              <p>
                We’ve saved your request. We’ll review it and get back to you
                soon.
              </p>
              {!busy && (
                <button className="primary" onClick={() => run(refresh)}>
                  Load request details
                </button>
              )}
            </>
          )}
          {mode === "detail" && story && (
            <Story
              key={active}
              s={story}
              account={account}
              success={success}
              back={() => go("portal")}
              revise={() => {
                revise(story.id);
                go("upload");
              }}
            />
          )}
          {mode === "portal" && account && (
            <>
              <h2>
                Hello, <em>{account.name}</em>
              </h2>
              <div className="row">
                <button className="text" onClick={() => setEdit(!edit)}>
                  Edit name
                </button>
                <button
                  className="text"
                  onClick={() =>
                    run(async () => {
                      await api("logout");
                      notifyTabs();
                      setAccount(null);
                      mobile("");

                      setDrafts({});
                      revise("");
                      go("");
                    })
                  }
                >
                  Log out
                </button>
              </div>
              {edit && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const name = e.target.elements.display.value;
                    run(async () => {
                      setAccount(await api("name", { name }));
                      setEdit(false);
                    });
                  }}
                >
                  <label>
                    Display name
                    <input
                      name="display"
                      defaultValue={account.name}
                      required
                      maxLength={40}
                    />
                  </label>
                  <button className="outline">Save name</button>
                </form>
              )}
              <div className="row note">
                {Object.entries({
                  Creations: account.stories.length,
                  Active: account.stories.filter(
                    (s) =>
                      !s.cancelled &&
                      s.review !== "Declined" &&
                      s.delivery !== "Delivered",
                  ).length,
                  Completed: account.stories.filter(
                    (s) => s.delivery === "Delivered",
                  ).length,
                }).map(([k, v]) => (
                  <div key={k}>
                    <b>{v}</b>
                    <small>{k}</small>
                  </div>
                ))}
              </div>
              <div className="row">
                <h3>My Creations</h3>
                <button
                  className="icon"
                  aria-label="Refresh creations"
                  onClick={() => run(refresh)}
                >
                  <RefreshCw size={18} />
                </button>
              </div>
              {!account.stories.length && (
                <p>Nothing here yet. Choose a product or tell us your idea.</p>
              )}
              {account.stories.map((s) => (
                <button
                  key={s.id}
                  className="entry"
                  onClick={() => {
                    select(s.id);
                    done(false);
                    go("detail");
                  }}
                >
                  <Thumb s={s} images={account.images} />
                  <span>
                    {status(s)}
                    <Summary s={s} />
                    {s.amount && (
                      <small>Quote {money(s.amount + s.shipping)}</small>
                    )}
                    <small>{s.reference}</small>
                    {s.review !== "Declined" && <small>{s.payment}</small>}
                  </span>
                  <ArrowRight />
                </button>
              ))}
              <button
                className="primary"
                onClick={() => {
                  revise("");
                  go("");
                  location.hash = "";
                  window.scrollTo(0, 0);
                }}
              >
                {account.stories.length
                  ? "Start a new design"
                  : "Create your first design"}
              </button>
            </>
          )}
        </fieldset>
        {busy && (
          <p role="status" className="note waiting">
            One moment…
          </p>
        )}
        {error && (
          <div role="alert" className="error">
            {error}
            {mode === "portal" && (
              <button onClick={() => run(refresh)}>Retry</button>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
