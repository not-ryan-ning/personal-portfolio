"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

const KEY_FEEDBACK_IMAGES: Record<string, string> = {
  ArrowUp: "/uparrow.svg",
  ArrowDown: "/downarrow.svg",
  ArrowLeft: "/leftarrow.svg",
  ArrowRight: "/rightarrow.svg",
  KeyB: "/letterB.svg",
  KeyA: "/letterA.svg",
};
const KEY_FEEDBACK_DURATION = 1000;

const SHOOTING_STAR_COUNT = 24;
const STAR_DELAY_WINDOW_S = 8;

function getShootingStarsHTML(): string {
  const stars = Array.from({ length: SHOOTING_STAR_COUNT }, () => {
    const left = (5 + Math.random() * 90).toFixed(2);
    const delay = (Math.random() * STAR_DELAY_WINDOW_S).toFixed(1);
    return `<span class="theme-shooting-star" style="left: ${left}%; animation-delay: ${delay}s"></span>`;
  }).join("");
  return (
    '<div class="theme-shooting-stars" aria-hidden="true">' + stars + "</div>"
  );
}

let konamiRevealRunning = false;

/**
 * Expanding reveal that starts from the #theme-star element,
 * fills the screen with #3AAAFF, shows hidden text, and
 * collapses back into the star on Escape.
 */
export function triggerKonamiThemeReveal() {
  if (konamiRevealRunning) return;
  konamiRevealRunning = true;

  const star = document.getElementById("theme-star");
  if (!star) {
    konamiRevealRunning = false;
    return;
  }

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reduced motion: just crossfade a full-screen panel.
  if (prefersReduced) {
    const overlay = document.createElement("div");
    overlay.className = "theme-reveal-overlay";

    const gradient = document.createElement("div");
    gradient.className = "theme-reveal-gradient";

    const content = document.createElement("div");
    content.className = "theme-reveal-content";
    content.innerHTML =
      '<main class="theme-reveal-main">' +
      '<header class="theme-reveal-header">' +
      '<div class="theme-reveal-header-left">' +
      '<h1 class="theme-reveal-name">Ryan Ning</h1>' +
      "</div>" +
      "</header>" +
      '<section class="theme-reveal-section">' +
      '<div class="theme-reveal-section-left">' +
      '<h2 class="theme-reveal-section-heading tracking-tight">SECRET</h2>' +
      '<div class="theme-reveal-section-body">' +
      '<p class="theme-reveal-text">nice. you found the hidden page.</p>' +
      '<p class="theme-reveal-text"><a href="https://drive.google.com/file/d/173_GWXKqJxaaAIaf33D1K12hMrMEFoqC/view" target="_blank" rel="noopener noreferrer">here&apos;s a secret!</a></p>' +
      '<p class="theme-reveal-esc">Press <span class="theme-esc-key">Esc</span> to return.</p>' +
      "</div>" +
      "</div>" +
      '<div class="theme-reveal-section-right">' +
      '<img src="/4stars.svg" alt="" class="theme-reveal-stars" />' +
      "</div>" +
      "</section>" +
      "</main>" +
      getShootingStarsHTML();

    overlay.appendChild(gradient);
    overlay.appendChild(content);
    document.body.appendChild(overlay);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.removeEventListener("keydown", handleEsc);
        overlay.remove();
        konamiRevealRunning = false;
      }
    };
    window.addEventListener("keydown", handleEsc);

    // Slight fade-in
    requestAnimationFrame(() => {
      overlay.style.opacity = "1";
    });
    return;
  }

  // Star charge-up glow
  star.classList.add("theme-star--charging");
  const chargeDuration = 160;

  setTimeout(() => {
    star.classList.remove("theme-star--charging");

    const rect = star.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create overlay and ink
    const overlay = document.createElement("div");
    overlay.className = "theme-reveal-overlay";

    const ink = document.createElement("div");
    ink.className = "theme-reveal-ink";

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const diagonal = Math.hypot(vw, vh);
    const maxRadius = diagonal * 2.5;

    const expandDuration = 6000;
    const collapseDuration = 6000;

    const gradient = document.createElement("div");
    gradient.className = "theme-reveal-gradient";

    const content = document.createElement("div");
    content.className = "theme-reveal-content";
    content.innerHTML =
      '<main class="theme-reveal-main">' +
      '<header class="theme-reveal-header">' +
      '<div class="theme-reveal-header-left">' +
      '<h1 class="theme-reveal-name">Ryan Ning</h1>' +
      "</div>" +
      "</header>" +
      '<section class="theme-reveal-section">' +
      '<div class="theme-reveal-section-left">' +
      '<h2 class="theme-reveal-section-heading tracking-tight">SECRET</h2>' +
      '<div class="theme-reveal-section-body">' +
      '<p class="theme-reveal-text">nice. you found the hidden page.</p>' +
      '<p class="theme-reveal-text"><a href="https://drive.google.com/file/d/173_GWXKqJxaaAIaf33D1K12hMrMEFoqC/view" target="_blank" rel="noopener noreferrer">here&apos;s a secret!</a></p>' +
      '<p class="theme-reveal-esc">Press <span class="theme-esc-key">Esc</span> to return.</p>' +
      "</div>" +
      "</div>" +
      '<div class="theme-reveal-section-right">' +
      '<img src="/4stars.svg" alt="" class="theme-reveal-stars" />' +
      "</div>" +
      "</section>" +
      "</main>" +
      getShootingStarsHTML();

    const mask = document.createElement("div");
    mask.className = "theme-reveal-mask";
    mask.style.setProperty("--reveal-duration", `${expandDuration}ms`);
    mask.style.setProperty("--collapse-duration", `${collapseDuration}ms`);

    overlay.style.setProperty("--reveal-x", `${centerX}px`);
    overlay.style.setProperty("--reveal-y", `${centerY}px`);
    overlay.style.setProperty("--reveal-max-radius", `${maxRadius}px`);
    overlay.style.setProperty("--collapse-duration", `${collapseDuration}ms`);

    overlay.appendChild(gradient);
    overlay.appendChild(content);
    overlay.appendChild(mask);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      mask.style.animation = `theme-reveal-mask-expand ${expandDuration}ms cubic-bezier(0.19, 1, 0.22, 1) forwards`;
      mask.classList.add("is-expanding");
    });

    const closeOverlay = () => {
      konamiRevealRunning = false;
      overlay.classList.add("is-returning");
      mask.classList.remove("is-expanding");
      mask.style.animation = "";
      gradient.style.animation = `theme-reveal-gradient-return ${collapseDuration}ms cubic-bezier(0.19, 1, 0.22, 1) forwards`;
      content.style.animation = `theme-reveal-gradient-return ${collapseDuration}ms cubic-bezier(0.19, 1, 0.22, 1) forwards`;
      gradient.classList.add("is-returning");
      content.classList.add("is-returning");

      let removed = false;
      const removeWhenDone = () => {
        if (removed) return;
        removed = true;
        overlay.remove();
        window.removeEventListener("keydown", onKeyDown);
        konamiRevealRunning = false;
      };

      gradient.addEventListener("animationend", removeWhenDone, { once: true });
      setTimeout(removeWhenDone, collapseDuration + 50);
    };

    const ESCAPE_FEEDBACK_DURATION = 600;
    const ESCAPE_FEEDBACK_FADEOUT_MS = 350;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeOverlay();
        const escWrap = document.createElement("div");
        escWrap.className = "konami-escape-feedback";
        escWrap.setAttribute("aria-hidden", "true");
        const img = document.createElement("img");
        img.src = "/escape.png";
        img.alt = "";
        img.className = "konami-escape-feedback__img";
        escWrap.appendChild(img);
        document.body.appendChild(escWrap);
        const showVisible = () =>
          escWrap.classList.add("konami-escape-feedback--visible");
        requestAnimationFrame(() => requestAnimationFrame(showVisible));
        setTimeout(() => {
          escWrap.classList.add("konami-escape-feedback--fade-out");
          setTimeout(() => escWrap.remove(), ESCAPE_FEEDBACK_FADEOUT_MS);
        }, ESCAPE_FEEDBACK_DURATION);
      }
    };

    window.addEventListener("keydown", onKeyDown);
  }, chargeDuration);
}

const KEY_FEEDBACK_FADEOUT_MS = 350;

export function KonamiToast() {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(index);
  const [keyFeedback, setKeyFeedback] = useState<string | null>(null);
  const [feedbackFadeOut, setFeedbackFadeOut] = useState(false);
  const [feedbackKey, setFeedbackKey] = useState(0);
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackClearRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const scheduleFadeAndReset = () => {
      feedbackTimeoutRef.current = null;
      setFeedbackFadeOut(true);
      feedbackClearRef.current = setTimeout(() => {
        setKeyFeedback(null);
        setFeedbackFadeOut(false);
        feedbackClearRef.current = null;
      }, KEY_FEEDBACK_FADEOUT_MS + 50);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const overlay = document.querySelector(".theme-reveal-overlay");
      const hiddenPageBlocking =
        overlay && !overlay.classList.contains("is-returning");
      if (hiddenPageBlocking) {
        if (KONAMI.includes(e.code)) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }
      if (!KONAMI.includes(e.code)) return;
      e.preventDefault();
      e.stopPropagation();

      const currentIndex = indexRef.current;
      const img = KEY_FEEDBACK_IMAGES[e.code];
      if (img) {
        if (feedbackTimeoutRef.current)
          clearTimeout(feedbackTimeoutRef.current);
        if (feedbackClearRef.current) clearTimeout(feedbackClearRef.current);
        setFeedbackFadeOut(false);
        setKeyFeedback(img);
        setFeedbackKey((k) => k + 1);
        feedbackTimeoutRef.current = setTimeout(
          scheduleFadeAndReset,
          KEY_FEEDBACK_DURATION,
        );
      }

      if (e.code === KONAMI[currentIndex]) {
        if (currentIndex === KONAMI.length - 1) {
          if (feedbackTimeoutRef.current)
            clearTimeout(feedbackTimeoutRef.current);
          if (feedbackClearRef.current) clearTimeout(feedbackClearRef.current);
          setKeyFeedback(null);
          setFeedbackFadeOut(false);
          triggerKonamiThemeReveal();
          setIndex(0);
        } else {
          setIndex(currentIndex + 1);
        }
      } else {
        setIndex(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
      if (feedbackClearRef.current) clearTimeout(feedbackClearRef.current);
    };
  }, []);

  const feedbackEl = (
    <div
      className="konami-key-feedback"
      role="status"
      aria-live="polite"
      aria-hidden={!keyFeedback}
    >
      {keyFeedback ? (
        <Image
          src={keyFeedback}
          alt=""
          key={feedbackKey}
          width={80}
          height={80}
          className={`konami-key-feedback__img ${feedbackFadeOut ? "konami-key-feedback__img--fade-out" : ""}`}
        />
      ) : null}
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(feedbackEl, document.body);
}
