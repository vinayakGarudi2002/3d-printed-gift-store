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
  PenLine,
  ImageUp,
  MessageCircle,
  Menu,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import { cities } from "../server/cities.js";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";

import { Circle, Photo, copyText } from "./Circle";
import { products, productOf, sharedFaq } from "./products.js";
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
    <a className="logo" aria-label="Aayam" onClick={close} href="#top">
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
function Home({ product, open, index, choose, create, returning }) {
  const theme = product.examples[index];
  return (
    <>
      <header id="top">
        <div className="wrap nav">
          <Logo />
          <nav>
            <a href="#how">How it works</a>
            <a href="#faq">FAQs</a>
          </nav>
          <button className="outline" onClick={() => open("portal")}>
            <UserRound size={18} /> My Creations
          </button>
        </div>
      </header>
      <main>
        <section id="products" className="intro wrap">
          <div className="opening">
            <h1>
              Your world.
              <br />
              <em>In a new dimension.</em>
            </h1>
            <p>
              Turn your memories, passions and identity into something uniquely
              yours.
            </p>
            <div className="switch" role="group" aria-label="Choose a product">
              {products
                .filter((p) => p.available)
                .map((p) => (
                  <a
                    key={p.id}
                    href={"#" + p.slug}
                    aria-current={product === p ? "true" : undefined}
                  >
                    {p.name}s
                  </a>
                ))}
            </div>
          </div>
          <Circle
            key={product.id}
            themes={product.examples}
            name={product.name}
            index={index}
            choose={choose}
          />
          <div className="invitation">
            <div className="example" aria-live="polite" aria-atomic="true">
              <h2>{theme.title}</h2>
              <blockquote>“{theme.story}”</blockquote>
            </div>
            <button className="primary" onClick={() => create(theme)}>
              {product.cta} <Copy size={18} />
            </button>
            <small>{product.helper}</small>
            <p className="cost">{product.price}</p>
            <div className="have">
              Already have a design?{" "}
              <button
                className={returning ? "outline" : "text"}
                onClick={() => open("upload")}
              >
                Upload here <Upload size={16} />
              </button>
            </div>
            <small>
              <MapPin size={15} />
              Delivery across Maharashtra, including Mumbai
            </small>
          </div>
        </section>
        <section className="free">
          <div className="wrap pair">
            <Photo {...product.collection} />
            <div>
              <h2>
                Have a different <em>{product.free}</em> in mind?
              </h2>
              <p>{product.intro}</p>
              <button
                className="outline"
                onClick={() => create(product.freestyle)}
              >
                Create from scratch <Copy size={16} />
              </button>
            </div>
          </div>
        </section>
        <section className="wrap process" id="how">
          <h2>
            How it <em>works</em>
          </h2>
          <ol>
            {product.steps.map(([title, copy], i) => (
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
          <p>Upload your favourite design and we'll take it from here.</p>
          <button className="primary" onClick={() => open("upload")}>
            <Upload size={18} />
            Upload my design
          </button>
        </section>
        <section className="wrap faq" id="faq">
          <h2>
            Good to <em>know</em>
          </h2>
          <div>
            {[...product.faq, ...sharedFaq].map(([q, a]) => (
              <details
                key={q}
                id={q.startsWith("How much") ? "price" : undefined}
              >
                <summary>
                  {q}
                  <Plus />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap nav">
          <Logo />
          <a href={contact(product)}>WhatsApp Aayam ↗</a>
        </div>
      </footer>
    </>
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
  return s.review === "Accepted" ? "Artwork accepted" : s.review;
}
const money = (n) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
function Story({ s, account, revise, success, back }) {
  const total = Math.round((s.amount + s.shipping) * 100),
    advance = Math.ceil(total / 2);
  const [version, setVersion] = useState(null);
  return (
    <>
      <button className="text" onClick={back}>
        <ArrowLeft /> My Creations
      </button>
      {success && (
        <p role="status" className="note">
          Your creation is with us! We'll review your design and get back to you
          soon.
        </p>
      )}
      <h2>{status(s)}</h2>
      <Summary s={s} />
      <p>
        {s.product_options?.colour && s.product_options.colour + " base "}
        {s.product_options?.notes}
      </p>
      <small>
        {s.reference} · {s.city}
      </small>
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
                        ? "Your artwork is approved. Your quote will appear here."
                        : "We’ll check the details and update you here.")}
      </p>
      {!s.cancelled && s.review === "Revision Required" && (
        <button className="primary" onClick={revise}>
          Upload revised artwork
        </button>
      )}
      <img
        className="preview saved"
        style={{ objectFit: "contain" }}
        src={account.images[version || s.artwork]}
        alt="Submitted artwork"
      />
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
        href={contact(productOf(s), s)}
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
            [productOf(s).name]: s.amount,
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
function FinishNote({ product }) {
  if (product.quantity)
    return (
      <p className="finish">
        <a href={contact(product)} target="_blank" rel="noreferrer">
          Discuss your cards on WhatsApp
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
          "Hi Aayam! Could I check colour availability for a Story Circle?",
        )}
      >
        Chat with us on WhatsApp
      </a>{" "}
      to check availability.
    </p>
  );
}
function App() {
  const resolveProduct = () =>
    products.find((p) => p.available && location.hash === "#" + p.slug);
  const [current, switchTo] = useState(() => resolveProduct() || products[0]);
  const [drafts, setDrafts] = useState({});
  useEffect(() => {
    function navigate() {
      const next = resolveProduct() || (!location.hash ? products[0] : null);
      if (next) {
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
      change({ selected: theme });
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
  const [dialogProduct, setDialogProduct] = useState(current);
  const product = revision ? productOf(story) : mode ? dialogProduct : current;
  const key = revision || product.id;
  const {
    index = 0,
    selected,
    file,
    city = "",
    quantity = "1",
    colour = "",
    notes = "",
    scale = 100,
  } = drafts[key] || {};
  function change(patch) {
    setDrafts((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  }
  const pick = (file) => change({ file });
  function go(next) {
    if (!mode && next) setDialogProduct(current);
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
    Object.entries({
      file: file.blob,
      city,
      key: file.key,
      theme: selected?.storageId || "",
      product: product.id,
      selected: selected?.id || "",
      ...(product.quantity ? { quantity, colour, notes, scale } : {}),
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
        pick(null);
        revise("");
      }
      go("");
    }
  }
  const register = mode === "register";
  return (
    <>
      <Home
        open={open}
        index={drafts[current.id]?.index || 0}
        product={current}
        choose={(index) => change({ index })}
        create={create}
        returning={returning}
      />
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
                    <li>
                      {product.quantity
                        ? "Describe your brand and create your card."
                        : "Tell ChatGPT your story and create your design."}
                    </li>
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
                    value={product.prompt(selected || product.freestyle)}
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
                <button onClick={() => create(selected || product.freestyle)}>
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
              <h2>{revision ? "Revise your design" : "Share your design"}</h2>
              <p>{revision ? story?.reason : product.upload}</p>
              {file && (
                <>
                  <div className={"art " + product.preview}>
                    <img
                      style={{
                        transform:
                          "scale(" +
                          (revision
                            ? story?.product_options?.scale || 100
                            : scale) /
                            100 +
                          ")",
                      }}
                      className="preview"
                      src={preview || undefined}
                      alt="Your artwork preview"
                    />
                  </div>
                  {product.quantity && !revision && (
                    <label>
                      Artwork fit · {scale}%
                      <input
                        type="range"
                        min="60"
                        max="100"
                        value={scale}
                        onChange={(e) =>
                          change({ scale: Number(e.target.value) })
                        }
                      />
                    </label>
                  )}
                  <button className="text" onClick={() => pick(null)}>
                    Remove image
                  </button>
                </>
              )}
              <label className="drop">
                <ImageUp />
                {file ? "Replace image" : "Choose or drop artwork"}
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
                          throw Error("Choose a PNG, JPEG or WebP up to 4 MB.");
                        const image = await createImageBitmap(blob).catch(
                          () => null,
                        );
                        if (!image)
                          throw Error(
                            "This image could not be read. Try another file.",
                          );
                        image.close();
                        pick({ blob, key: crypto.randomUUID() });
                        track("preview");
                      });
                  }}
                />
              </label>
              <small>
                Your design will be reviewed for printability before production.
              </small>
              {product.quantity && !revision && (
                <>
                  <label>
                    Quantity
                    <input
                      type="number"
                      min="1"
                      required
                      value={quantity}
                      onChange={(e) => change({ quantity: e.target.value })}
                    />
                  </label>
                  <label>
                    Preferred base colour
                    <select
                      value={colour}
                      onChange={(e) => change({ colour: e.target.value })}
                    >
                      <option value="">As designed</option>
                      <option>Black</option>
                      <option>White</option>
                    </select>
                  </label>
                  <label>
                    Additional requirements (optional)
                    <textarea
                      maxLength={600}
                      rows={3}
                      value={notes}
                      onChange={(e) => change({ notes: e.target.value })}
                    />
                  </label>
                  <small>
                    For a separate logo, send it on WhatsApp with your request
                    ID.
                  </small>
                </>
              )}
              {!revision && (
                <label>
                  Delivery district · Maharashtra
                  <select
                    value={city}
                    onChange={(e) => change({ city: e.target.value })}
                  >
                    <option value="">Select your district</option>
                    {cities.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
              )}
              <p>
                {product.price} · No payment now. We’ll save your artwork
                privately with your account.
              </p>
              <button
                className="primary"
                disabled={
                  !file ||
                  (!revision &&
                    (!city ||
                      (product.quantity &&
                        (!Number.isSafeInteger(+quantity) || +quantity < 1))))
                }
                onClick={() => run(startSubmission)}
              >
                Submit {revision ? "revision" : "for a quote"} <ArrowRight />
              </button>
              <FinishNote product={product} />
              {revision && (
                <button
                  className="text"
                  onClick={() => {
                    pick(null);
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
                  ? `Your ${product.name} artwork is ready. Sign in to submit it and track the quote.`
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
                We’ve saved your artwork. We’ll review it and get back to you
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
                    (s) => !s.cancelled && s.delivery !== "Delivered",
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
                <p>
                  Start with a memory, a passion or your professional identity.
                </p>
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
                  <img src={account.images[s.artwork]} alt="" />
                  <span>
                    {status(s)}
                    <Summary s={s} />
                    {s.amount && (
                      <small>Quote {money(s.amount + s.shipping)}</small>
                    )}
                    <small>{s.reference}</small>
                    <small>{s.payment}</small>
                  </span>
                  <ArrowRight />
                </button>
              ))}
              <button
                className="primary"
                onClick={() => {
                  revise("");
                  go("");
                  document.getElementById("products").scrollIntoView();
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
