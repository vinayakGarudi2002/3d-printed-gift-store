import React, { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function Photo({ image, alt, priority = false }) {
  const wide = image === "story-collection";
  const width = wide ? 1600 : 1200;
  return (
    <img
      src={"/" + image + ".webp"}
      srcSet={
        "/" +
        image +
        "-small.webp " +
        width / 2 +
        "w, /" +
        image +
        ".webp " +
        width +
        "w"
      }
      sizes="(max-width: 800px) 92vw, 570px"
      width={width}
      height={wide ? 1000 : image.startsWith("card-") ? 800 : 1200}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
export function Circle({ index, choose, themes, name }) {
  const touch = useRef();
  function move(i) {
    choose((i + themes.length) % themes.length);
  }
  return (
    <div
      className="showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label={name + " examples"}
      tabIndex={0}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          move(index + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div
        className="window"
        onTouchStart={(e) => (touch.current = e.touches[0])}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.clientX,
            dy = e.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy))
            move(index + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        <div
          className="strip"
          style={{ transform: "translateX(-" + index * 100 + "%)" }}
        >
          {themes.map((t, i) => (
            <div key={t.id} aria-hidden={index !== i}>
              <Photo {...t} priority={i === 0} />
            </div>
          ))}
        </div>
        <span>Digital mockup</span>
      </div>
      <div className="dots">
        <button
          className="prev"
          aria-label="Previous example"
          onClick={() => move(index - 1)}
        >
          <ArrowLeft />
        </button>
        <button
          className="next"
          aria-label="Next example"
          onClick={() => move(index + 1)}
        >
          <ArrowRight />
        </button>

        {themes.map((t, i) => (
          <button
            key={t.id}
            aria-current={i === index ? "true" : "false"}
            aria-label={"Show " + t.title}
            onClick={() => move(i)}
          />
        ))}
      </div>
    </div>
  );
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    const focus = document.activeElement;
    (document.querySelector("dialog[open]") || document.body).append(field);
    try {
      field.focus();
      field.select();
      field.setSelectionRange(0, text.length);
      return document.execCommand("copy") === true;
    } catch {
      return false;
    } finally {
      field.remove();
      focus?.focus({ preventScroll: true });
    }
  }
}
