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
  ZoomIn,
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

function Mark() {
  return (
    <svg viewBox="0 0 50 50" width="42" height="42" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx="25"
          cy="12"
          rx="4.1"
          ry="11.5"
          transform={`rotate(${i * 30} 25 25)`}
          fill="currentColor"
        />
      ))}
      <circle cx="25" cy="25" r="5" fill="var(--paper)" />
    </svg>
  );
}
function Logo({ close }) {
  return (
    <a className="logo" onClick={close} href="#top">
      <Mark />
      Kissa
    </a>
  );
}
const faq = [
  [
    "What will I receive?",
    "A custom 3D-printed Story Circle with a display stand. We review your artwork with you before printing so you can agree on the details and size.",
  ],
  [
    "How much does a keepsake cost?",
    "We quote each design individually based on size, detail and delivery. Requesting a quote is free. We share the price and timeline on WhatsApp before you decide.",
  ],
  [
    "Can I use my own artwork?",
    "Yes. Upload a clear, front-facing black-and-white design you have permission to use. Keep lines bold and check all the spelling. We’ll flag details that may be too fine to print.",
  ],
  [
    "Where do you deliver?",
    "Currently we deliver within Maharashtra, including Mumbai. We confirm your exact delivery address and timing with you on WhatsApp.",
  ],
  [
    "How do I pay and track my order?",
    "Once you accept your quote, we send UPI details on WhatsApp. We check payments manually. Open My orders with the same WhatsApp number to see the latest updates.",
  ],
  [
    "Who can see my design?",
    "Your preview stays in this browser until submission. We keep the submitted image and WhatsApp number privately for your quotation and order. Contact us on WhatsApp about changes or deletion.",
  ],
];
function Home({ open }) {
  const [menu, setMenu] = useState(false);
  const menuButton = useRef();
  return (
    <>
      <header
        id="top"
        onKeyDown={(e) => {
          if (menu && e.key === "Escape") {
            setMenu(false);
            menuButton.current.focus();
          }
        }}
      >
        <div className="wrap nav">
          <Logo />
          <nav
            className={menu ? "expanded" : ""}
            onClick={() => setMenu(false)}
          >
            <a href="#how">How it works</a>
            <a href="#circle">The Story Circle</a>
            <a href="#faq">FAQs</a>
          </nav>
          <button
            className="outline"
            onClick={() => {
              setMenu(false);
              open("orders");
            }}
          >
            <UserRound size={18} />
            My orders
          </button>
          <button
            ref={menuButton}
            className="mobile icon"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero wrap">
          <div className="lead">
            <div className="eyebrow">
              <span /> Personalised keepsakes
            </div>
            <h1>
              Your story,
              <br />
              made <em>tangible.</em>
            </h1>
            <p>
              Turn favourite memories, hobbies and little quirks into a
              personalised 3D-printed Story Circle with a display stand.
            </p>
            <div className="actions">
              <button className="primary" onClick={() => open("prompt")}>
                Create your prompt <ArrowRight />
              </button>
              <button className="text" onClick={() => open("upload")}>
                <Upload size={18} />
                Upload design
              </button>
            </div>
            <small>
              <MapPin size={16} />
              Delivery within Maharashtra only
            </small>
          </div>
          <figure>
            <img
              src="/vinayak.jpg"
              alt="Vinayak’s black and white Story Circle on its stand, with coding, anime and weightlifting illustrations"
            />
            <button
              className="zoom"
              aria-label="Enlarge VINAYAK example"
              onClick={() => open("photo")}
            >
              <ZoomIn />
            </button>
          </figure>
        </section>
        <section className="how" id="how">
          <div className="wrap">
            <h2>
              <i />
              How it <em>works</em>
              <i />
            </h2>
            <div className="steps">
              {[
                [
                  PenLine,
                  "Start with your story",
                  "Add a name and a few favourite things. Copy your prompt into ChatGPT or another image tool.",
                  "Make my prompt",
                  "prompt",
                ],
                [
                  ImageUp,
                  "Bring back your design",
                  "Save the image you love. Upload it here, check the preview and choose your delivery district.",
                  "Upload design",
                  "upload",
                ],
                [
                  MessageCircle,
                  "Get a personal quote",
                  "Verify your WhatsApp number. We’ll review your artwork and share a price before you commit.",
                  "Quote details",
                  "faq",
                ],
              ].map(([Icon, title, copy, label, target], i) => (
                <article key={title}>
                  <div className="stepIcon">
                    <Icon />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  {target === "faq" ? (
                    <a
                      className="text"
                      href="#price"
                      onClick={() =>
                        (document.querySelector("#price").open = true)
                      }
                    >
                      {label} <ArrowRight />
                    </a>
                  ) : (
                    <button className="text" onClick={() => open(target)}>
                      {label}
                      <ArrowRight />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="circle" className="wrap feature">
          <img
            src="/vinayak.jpg"
            loading="lazy"
            alt="Close-up of the raised linework around Vinayak’s name"
          />
          <div>
            <div className="eyebrow">The Story Circle</div>
            <h2>
              What makes it <em>yours?</em>
            </h2>
            <p>
              For Vinayak, it’s a laptop, a barbell and a favourite anime
              character. For you, it might be a rainy train ride, your first
              guitar and two cups of cutting chai.
            </p>
            <p>
              Pick the details someone would recognise even before they read the
              name.
            </p>
            <button className="primary" onClick={() => open("prompt")}>
              Tell your story <ArrowRight />
            </button>
          </div>
        </section>
        <section id="faq" className="wrap faq">
          <h2>
            Good to <em>know</em>
          </h2>
          <div>
            {faq.map(([q, a], i) => (
              <details key={q} id={i === 1 ? "price" : undefined}>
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
          <span>Personalised keepsakes · Maharashtra, India</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
async function api(path, data, method = data ? "POST" : "GET") {
  const res = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });
  const result = await res
    .json()
    .catch(() => ({ error: "Service unavailable. Please try again." }));
  if (!res.ok || result.error)
    throw Object.assign(new Error(result.error || "Please try again."), {
      status: res.status,
    });
  return result;
}
function track(step) {
  performance.mark("kissa:" + step);
}
function Contact({ id, business }) {
  const message =
    "Hi Kissa, I’d like to discuss my Story Circle. Please look up my private design under request " +
    id +
    ".";
  return business ? (
    <a
      className="primary"
      target="_blank"
      rel="noreferrer"
      href={
        "https://wa.me/" + business + "?text=" + encodeURIComponent(message)
      }
    >
      Contact on WhatsApp <ArrowUpRight />
    </a>
  ) : (
    <p>WhatsApp contact is unavailable in this environment.</p>
  );
}
function Orders({ account, run, refresh, open, busy, logout }) {
  const { profile, requests, business } = account;
  const [name, setName] = useState(profile.name);
  const [saved, setSaved] = useState(false);
  return (
    <>
      <h2>My orders</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            await api("profile", { name: name.trim() }, "PATCH");
            await refresh();
            setSaved(true);
          });
        }}
      >
        <label>
          Display name
          <input
            value={name}
            maxLength={40}
            required
            onChange={(e) => {
              setSaved(false);
              setName(e.target.value);
            }}
          />
        </label>
        <div className="row">
          <button disabled={busy || !name.trim()} className="outline">
            {saved ? "Saved ✓" : "Save name"}
          </button>
          {profile.phone}
        </div>
      </form>
      <div className="row">
        <strong>
          {requests.length} {requests.length === 1 ? "request" : "requests"}
        </strong>
        <button className="text" disabled={busy} onClick={() => run(refresh)}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>
      {!requests.length && (
        <p>Your first design will appear here after you request a quote.</p>
      )}
      {requests.map((r) => (
        <article className="order" key={r.id}>
          <div className="row">
            <a href={r.image} target="_blank" rel="noreferrer">
              <img loading="lazy" src={r.image} alt="View submitted design" />
            </a>
            <div>
              <strong>Story Circle · {r.city}</strong>
              <br />
              {new Date(r.createdAt).toLocaleDateString("en-IN")}
              <br />
              Reference <code>{r.id}</code>
            </div>
          </div>
          <dl>
            {["quote", "payment", "production", "delivery"].map((k) => (
              <div className="row" key={k}>
                <dt>{k}</dt>
                <dd>
                  {r[k].replaceAll("_", " ")}{" "}
                  {k === "quote" && r.amount != null && " · ₹" + r.amount}
                </dd>
              </div>
            ))}
          </dl>
          <details>
            <summary>
              Status history <Plus />
            </summary>
            {r.history.map((h, i) => (
              <p key={i}>
                {new Date(h.at).toLocaleString("en-IN")} · {h.text}
              </p>
            ))}
          </details>
          <Contact id={r.id} business={business} />
        </article>
      ))}
      <button className="primary" onClick={() => open("prompt")}>
        New keepsake <Plus />
      </button>
      <button className="text" disabled={busy} onClick={logout}>
        Sign out
      </button>
    </>
  );
}
function App() {
  const [page, setPage] = useState("");
  const [account, setAccount] = useState({ profile: null, requests: [] });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [person, setPerson] = useState("");
  const [story, setStory] = useState("");
  const [copied, setCopied] = useState(false);
  const [image, setImage] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState("");
  const [quote, setQuote] = useState(false);
  const [reference, setReference] = useState("");
  const [delay, setDelay] = useState(0);
  const draft = useRef(null);
  const modal = useRef();
  const field = useRef();
  const prompt = `Create a square, print-ready black-and-white illustration for a circular keepsake. Put “${person.trim() || "[NAME]"}” in bold, perfectly spelled uppercase lettering across the centre. Arrange these personal details as simple original silhouettes above and below the name: ${story.trim() || "[THREE FAVOURITE THINGS]"}. Use solid black shapes on pure white, thick lines, clear gaps and a complete black circular border. Show the entire circle straight on with white margins. No shading, tiny details, extra words, stand or background scene.`;
  function open(next) {
    setError("");
    setPage(next);
    if (!next || next === "login") setQuote(false);
    if (next === "prompt") setCopied(false);
  }
  async function refresh() {
    const data = await api("me");
    setAccount(data);
    if (!data.profile && page === "orders") open("login");
    return data;
  }

  useEffect(() => {
    if (!page) {
      modal.current.close();
      return;
    }
    modal.current.showModal();
    modal.current.scrollTop = 0;
    modal.current.focus();
  }, [page]);
  useEffect(() => {
    if (!delay) return;
    const timer = setTimeout(() => setDelay(delay - 1), 1000);
    return () => clearTimeout(timer);
  }, [delay]);
  async function run(fn) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      if (modal.current?.querySelector(".loading"))
        open(quote ? "upload" : "login");
      if (e.status === 401 && page === "orders") {
        setAccount({ profile: null });
        open("login");
      }
      setError(e.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }
  async function read(file) {
    if (!file) return;
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 3145728
    )
      throw Error("Choose a JPG, PNG or WebP up to 3 MB.");
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(Error("Unable to read this file."));
      reader.readAsDataURL(file);
    });
    const preview = new Image();
    preview.src = data;
    await preview.decode().catch(() => {
      throw Error("This image could not be opened. Try another file.");
    });
    if (preview.width * preview.height > 25000000)
      throw Error("Please use an image under 25 megapixels.");
    setImage(data);
    draft.current = crypto.randomUUID();
    track("preview");
  }
  async function submit() {
    try {
      const { id } = await api("requests", {
        image,
        city,
        clientId: draft.current,
      });
      setReference(id);
      setImage("");
      setCity("");
      setPerson("");
      setStory("");
      setQuote(false);
      track("quote_saved");
      open("success");
    } catch (e) {
      if (e.status === 401) {
        setQuote(true);
        setAccount({ profile: null });
        open("phone");
        return;
      }
      open("upload");
      throw e;
    }
  }
  async function send() {
    const data = await api("otp", { phone });
    setDevCode(data.code || "");
    setCode("");
    setDelay(60);
    open("code");
  }
  async function verify() {
    await api("verify", { phone, code });
    setCode("");
    setDevCode("");
    open("loading");
    const current = await refresh();
    if (!current.profile) throw Error("Session expired. Please sign in again.");
    if (quote) await submit();
    else open("orders");
  }
  function showOrders() {
    open("loading");
    run(async () => {
      const data = await refresh();
      open(data.profile ? "orders" : "login");
    });
  }
  return (
    <>
      <Home open={(next) => (next === "orders" ? showOrders() : open(next))} />
      <dialog
        ref={modal}
        aria-label="Kissa studio"
        onCancel={(e) => {
          e.preventDefault();
          if (!busy) open("");
        }}
      >
        <div className="row top">
          <Logo
            close={(e) => {
              e.preventDefault();
              if (!busy) open("");
            }}
          />
          <button
            className="icon"
            disabled={busy}
            aria-label="Close"
            onClick={() => open("")}
          >
            <X />
          </button>
        </div>
        {page === "loading" && <p className="loading">Opening your account…</p>}
        {page === "photo" && (
          <img
            className="preview"
            src="/vinayak.jpg"
            alt="Vinayak’s Story Circle with stand"
          />
        )}
        {page === "prompt" && (
          <>
            <h2>
              Tell your <em>story</em>
            </h2>
            <p>
              Fill in the details here or replace the brackets after copying.
              Leave private information out.
            </p>
            <label>
              Name on the circle
              <input
                maxLength={32}
                placeholder="Vinayak"
                value={person}
                onChange={(e) => {
                  setPerson(e.target.value);
                  setCopied(false);
                }}
              />
            </label>
            <label>
              A few things they love
              <input
                maxLength={220}
                placeholder="Coding, anime, weightlifting"
                value={story}
                onChange={(e) => {
                  setStory(e.target.value);
                  setCopied(false);
                }}
              />
            </label>
            <textarea
              ref={field}
              aria-label="Your prompt"
              rows="5"
              readOnly
              value={prompt}
            />
            <button
              className="primary"
              onClick={() =>
                run(async () => {
                  try {
                    await navigator.clipboard.writeText(prompt);
                    setCopied(true);
                    track("copy");
                  } catch {
                    field.current.focus();
                    field.current.select();
                    throw Error(
                      "Prompt selected. Use your device’s Copy command.",
                    );
                  }
                })
              }
            >
              {copied ? <Check /> : <Copy />}
              {copied ? "Prompt copied" : "Copy prompt"}
            </button>
            <p>
              Paste into{" "}
              <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">
                ChatGPT ↗
              </a>{" "}
              or your favourite image tool. Save the artwork, check the
              spelling, then return here.
            </p>
            <button className="text" onClick={() => open("upload")}>
              Upload my design <ArrowRight />
            </button>
          </>
        )}
        {page === "upload" && (
          <>
            <h2>
              Upload your <em>design</em>
            </h2>
            <p>
              Use a clear, front-facing circle with bold black lines. Check the
              name and edges before sending.
            </p>
            <label
              className="drop"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                run(() => read(e.dataTransfer.files[0]));
              }}
            >
              {image ? (
                <img
                  className="preview"
                  src={image}
                  alt="Your design preview"
                />
              ) : (
                <Upload />
              )}
              {image ? "Replace image" : "Choose an image or drop it here"}
              <small>JPG, PNG or WebP · Up to 3 MB</small>
              <input
                type="file"
                aria-label="Choose design"
                disabled={busy}
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files[0];
                  e.target.value = "";
                  run(() => read(file));
                }}
              />
            </label>
            <label>
              Delivery district · Maharashtra only
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  draft.current = crypto.randomUUID();
                }}
              >
                <option value="">Choose your district</option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <p>
              We’ll store your artwork privately and contact you on WhatsApp
              with a price. No payment is due now.
            </p>
            <button
              className="primary"
              disabled={busy || !image || !city}
              onClick={() => {
                run(async () => {
                  const user = await refresh();
                  if (user.profile) await submit();
                  else {
                    setQuote(true);
                    open("phone");
                  }
                });
              }}
            >
              Request a quote <ArrowRight />
            </button>
            <button className="text" onClick={() => open("prompt")}>
              <ArrowLeft />
              Make a prompt
            </button>
          </>
        )}
        {["login", "phone", "code"].includes(page) && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(page === "code" ? verify : send);
            }}
          >
            <h2>
              {page === "code"
                ? "Check WhatsApp"
                : quote
                  ? "Verify to submit"
                  : "My orders"}
            </h2>
            {page === "code" ? (
              <>
                <p>
                  Enter the code for +91 {phone}.{" "}
                  {quote && "Verification submits your design for a quote."}
                </p>
                {devCode && (
                  <p className="notice">
                    Local development only · Code {devCode}
                  </p>
                )}
                <label>
                  Verification code
                  <input
                    required
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </label>
                <button disabled={busy} className="primary">
                  {quote ? "Verify and submit" : "Verify and sign in"}
                </button>
                <div className="row">
                  <button
                    type="button"
                    className="text"
                    disabled={busy}
                    onClick={() => open("phone")}
                  >
                    Change number
                  </button>
                  <button
                    type="button"
                    className="text"
                    disabled={busy || delay > 0}
                    onClick={() => run(send)}
                  >
                    Resend {delay > 0 && delay + "s"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p>
                  {quote
                    ? "Verify your number to save your design and request a quote."
                    : "Sign in with the WhatsApp number you used for your request."}{" "}
                  New here? Verification creates your private profile.
                </p>
                <label>
                  WhatsApp number (+91)
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    pattern="[6-9][0-9]{9}"
                    title="Enter a 10-digit Indian mobile number"
                    placeholder="10-digit mobile number"
                    autoComplete="tel-national"
                    value={phone}
                    onChange={(e) =>
                      setPhone(
                        e.target.value
                          .replace(/\D/g, "")
                          .replace(/^91(?=\d{10}$)/, ""),
                      )
                    }
                  />
                </label>
                <button className="primary" disabled={busy}>
                  Send WhatsApp code <ArrowRight />
                </button>
                {quote && (
                  <button
                    type="button"
                    className="text"
                    onClick={() => open("upload")}
                  >
                    Review design
                  </button>
                )}
              </>
            )}
          </form>
        )}
        {page === "success" && (
          <>
            <h2>Request received</h2>
            <code>{reference}</code>
            <p>
              We’ll review your design and share a quote on WhatsApp. You can
              also send us this reference now. The chat opens with a draft
              message and your artwork stays private.
            </p>
            <Contact business={account.business} id={reference} />
            <button className="text" disabled={busy} onClick={showOrders}>
              Wait for an update · View my orders <ArrowRight />
            </button>
          </>
        )}
        {page === "orders" && account.profile && (
          <Orders
            {...{ account, run, open, busy, refresh }}
            logout={() =>
              run(async () => {
                await api("logout", {});
                setAccount({ profile: null });
                setPhone("");
                setImage("");
                setCity("");
                setStory("");
                setPerson("");
                open("");
              })
            }
          />
        )}
        <div role="status">{busy ? "One moment…" : ""}</div>
        {error && <div role="alert">{error}</div>}
      </dialog>
    </>
  );
}
const root = createRoot(document.getElementById("root"));
root.render(<App />);
