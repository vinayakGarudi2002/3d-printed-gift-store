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
import { themes, freestyle, startingPrice, storyPrompt } from "./story.js";
const businessNumber = (
  import.meta.env.VITE_BUSINESS_WHATSAPP || "918097015765"
)
  .trim()
  .replace(/^\+/, "")
  .replace(/[ ()-]/g, "");
const whatsappUrl = /^[1-9]\d{7,14}$/.test(businessNumber)
  ? `https://wa.me/${businessNumber}`
  : "";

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
    "Does my Story Circle need a name?",
    "No. Your Story Circle can be entirely visual or include names, dates and messages. It's completely up to you.",
  ],
  [
    "What kind of story can I create?",
    "Anything meaningful to you, from childhood memories and relationships to hobbies, favourite places and dreams.",
  ],
  [
    "Do I need design experience?",
    "No. Copy one of our prompts, paste it into ChatGPT and describe your story in your own words.",
  ],
  [
    "Will my final product look exactly like the generated image?",
    "We review every design for printability. Minor adjustments may be required to preserve detail and produce a clean finish.",
  ],

  [
    "What will I receive?",
    "A personalised 3D-printed Story Circle with a display stand. We review your artwork with you before printing so you can agree on the details and size.",
  ],
  [
    "How much does a keepsake cost?",
    `Story Circles start at ${startingPrice}. Artwork complexity, customisation and delivery affect your final quote. Requesting a quote is free. We share the price and timeline on WhatsApp before you decide.`,
  ],
  [
    "Can I upload my own design?",
    "Yes. Upload your artwork directly and we’ll review its suitability for production. Choose a clear, front-facing black-and-white design you have permission to use. Keep lines bold and check all the spelling. We’ll flag details that may be too fine to print.",
  ],
  [
    "Where do you deliver?",
    "Currently we deliver within Maharashtra, including Mumbai. We confirm your exact delivery address and timing with you on WhatsApp.",
  ],
  [
    "How do I pay and track my order?",
    "Confirm your quote and delivery location with us on WhatsApp. Pay 50% by UPI before printing and the balance before dispatch. We check payments manually. Track progress in My Stories.",
  ],
  [
    "Who can see my design?",
    "The preview stays on this device until submission. Your artwork is stored privately for you and Kissa. Contact us on WhatsApp about changes or deletion.",
  ],
];
function Home({ open, index, choose, create, returning }) {
  const theme = themes[index];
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
            <UserRound size={18} /> My Stories
          </button>
        </div>
      </header>
      <main>
        <section id="circle" className="intro wrap">
          <div className="opening">
            <h1>
              What's your <em>Kissa?</em>
            </h1>
            <p>
              Turn your memories, passions and the people you love into a
              personalised Story Circle.
            </p>
          </div>
          <Circle index={index} choose={choose} />
          <div className="invitation">
            <div className="example" aria-live="polite" aria-atomic="true">
              <h2>{theme.title}</h2>
              <blockquote>“{theme.story}”</blockquote>
            </div>
            <button className="primary" onClick={() => create(theme)}>
              Create your Kissa <Copy size={18} />
            </button>
            <small>Copy the prompt. Tell ChatGPT your story.</small>
            <p className="cost">
              From {startingPrice} · Display stand included
            </p>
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
            <Photo
              image="story-collection"
              alt="Digital mockups of all three Story Circles on a wooden shelf"
            />
            <div>
              <h2>
                Have a different <em>story</em> in mind?
              </h2>
              <p>
                A dream, a favourite place, a little inside joke or something
                only you understand. Anything can be a Kissa.
              </p>
              <button className="outline" onClick={() => create(freestyle)}>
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
            {[
              [
                "Tell your story",
                "Copy a prompt, paste it into ChatGPT and share your story in your own words.",
              ],
              [
                "Create your design",
                "Generate and refine your artwork until it feels just right.",
              ],
              [
                "Make it real",
                "Upload your design. We'll review it, confirm your quote and bring your Story Circle to life.",
              ],
            ].map(([title, copy], i) => (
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
              The <em>Story Circle</em>
            </h2>
            <p>
              A personalised 3D-printed keepsake with raised artwork in our
              signature black and white finish.
            </p>
            <ul>
              <li>Approximately 150 mm in diameter</li>
              <li>Display stand included</li>
              <li>Starting from {startingPrice}</li>
              <li>Delivery across Maharashtra, including Mumbai</li>
            </ul>
            <FinishNote />
          </div>
          <Photo
            image="story-finish-closeup"
            alt="Angled digital mockup showing the raised artwork and white edge of the scooter Story Circle"
          />
        </section>
        <section className="ready">
          <h2>
            Ready to bring your <em>Kissa</em> to life?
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
            {faq.map(([q, a]) => (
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
          <a href={whatsappUrl}>WhatsApp Kissa ↗</a>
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
          : "Couldn’t connect to Kissa. Check your connection and try again.",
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
  performance.mark("kissa:" + step);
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
        <ArrowLeft /> My Stories
      </button>
      {success && (
        <p role="status" className="note">
          Your story is with us! We'll review your design and get back to you
          soon.
        </p>
      )}
      <h2>{status(s)}</h2>
      <small>
        {s.reference} · {s.city}
      </small>
      <p>
        {s.cancelled ||
          s.reason ||
          (s.delivery === "Delivered"
            ? "Your keepsake has arrived."
            : s.delivery === "Dispatched"
              ? "Your keepsake is on its way."
              : s.paid_at
                ? "Payment complete. Follow your story below."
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
        href={chat(
          "Hi Kissa! I’d like to discuss my Story Circle " + s.reference + ".",
        )}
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
            "Story Circle": s.amount,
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
      <h3>Story so far</h3>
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
function FinishNote() {
  return (
    <p className="finish">
      Available in our signature black &amp; white finish. Looking for another
      colour?{" "}
      <a
        target="_blank"
        rel="noreferrer"
        href={chat(
          "Hi Kissa! Could I check colour availability for a Story Circle?",
        )}
      >
        Chat with us on WhatsApp
      </a>{" "}
      to check availability.
    </p>
  );
}
function App() {
  const [index, setIndex] = useState(0),
    [mode, setMode] = useState(""),
    [error, err] = useState(""),
    [busy, wait] = useState(false);
  const [account, setAccount] = useState(),
    [active, select] = useState(),
    [success, done] = useState(false),
    [edit, setEdit] = useState(false);
  const [selected, setSelected] = useState(freestyle);
  const [returning, remember] = useState(() => {
    try {
      return localStorage.getItem("kissa-copied") === "1";
    } catch {
      return false;
    }
  });
  const [repeat, repeated] = useState(false);
  async function create(theme) {
    if (lock.current) return;
    lock.current = true;
    try {
      setSelected(theme);
      const ok = await copyText(storyPrompt(theme));
      repeated(ok && (mode === "ready" || mode === "manual"));
      go(ok ? "ready" : "manual");
      if (ok) {
        track("copied");
        remember(true);
        try {
          localStorage.setItem("kissa-copied", "1");
        } catch {}
      }
    } finally {
      lock.current = false;
    }
  }
  const [file, pick] = useState(),
    [city, district] = useState(""),
    [revision, revise] = useState(""),
    [resume, pending] = useState(false);
  const [phone, mobile] = useState(""),
    [visible, show] = useState(false);
  const dialog = useRef(),
    lock = useRef(false);
  const story = account?.stories.find((s) => s.id === active);
  function go(next) {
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
      pick(null);
      revise("");
      go("");
    }
    function onStorage(e) {
      if (e.key === "kissa-session-change") clearPrivateData();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  function notifyTabs() {
    try {
      localStorage.setItem("kissa-session-change", String(Date.now()));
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
      theme: selected.storageId || "",
      revision,
    }).forEach(([k, v]) => form.set(k, v));
    const result = await api("submit", form);
    track("submitted");
    pick(null);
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
        index={index}
        choose={setIndex}
        create={create}
        returning={returning}
      />
      <dialog
        className={["ready", "manual"].includes(mode) ? "sheet" : ""}
        ref={dialog}
        aria-label="Kissa studio"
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
                    <li>Tell ChatGPT your story and create your design.</li>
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
                    value={storyPrompt(selected)}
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
              <p>Love your design? Save the image and come back to Kissa.</p>
              <div className="row">
                <button className="text" onClick={() => go("upload")}>
                  Upload my design
                </button>
                <button onClick={() => create(selected)}>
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
              <h2>{revision ? "Revise your story" : "Share your design"}</h2>
              <p>
                {revision
                  ? story?.reason
                  : "Check the spelling and make sure the whole circle is visible."}
              </p>
              {file && (
                <>
                  <img
                    className="preview"
                    src={preview || undefined}
                    alt="Your artwork preview"
                  />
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
              {!revision && (
                <label>
                  Delivery district · Maharashtra
                  <select
                    value={city}
                    onChange={(e) => district(e.target.value)}
                  >
                    <option value="">Select your district</option>
                    {cities.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
              )}
              <p>
                From {startingPrice} · No payment now. We’ll save your artwork
                privately with your account.
              </p>
              <button
                className="primary"
                disabled={!file || (!revision && !city)}
                onClick={() => run(startSubmission)}
              >
                Submit {revision ? "revision" : "for a quote"} <ArrowRight />
              </button>
              <FinishNote />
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
                  ? "Your artwork is ready. Sign in to submit it and track the quote."
                  : "Sign in to view My Stories."}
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
                    href={chat("Hi Kissa, I need help recovering my account.")}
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
              <h2>Your story is with us!</h2>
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
                pick(null);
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

                      district("");
                      pick(null);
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
                  Stories: account.stories.length,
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
                <h3>My Stories</h3>
                <button
                  className="icon"
                  aria-label="Refresh stories"
                  onClick={() => run(refresh)}
                >
                  <RefreshCw size={18} />
                </button>
              </div>
              {!account.stories.length && (
                <p>
                  Start with a memory, a person or anything you can imagine.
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
                    <small>{s.reference}</small>
                    <small>{s.payment}</small>
                  </span>
                  <ArrowRight />
                </button>
              ))}
              <button
                className="primary"
                onClick={() => {
                  pick(null);
                  revise("");
                  go("");
                  document.getElementById("circle").scrollIntoView();
                }}
              >
                {account.stories.length
                  ? "Create another story"
                  : "Create your first story"}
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
