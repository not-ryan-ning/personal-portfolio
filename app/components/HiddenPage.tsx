"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSyncExternalStore } from "react";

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
] as const;

const KEY_FEEDBACK_IMAGES: Record<(typeof KONAMI)[number], string> = {
  ArrowUp: "/uparrow.svg",
  ArrowDown: "/downarrow.svg",
  ArrowLeft: "/leftarrow.svg",
  ArrowRight: "/rightarrow.svg",
  KeyB: "/letterB.svg",
  KeyA: "/letterA.svg",
};

const KEY_FEEDBACK_DURATION = 1000;
const KEY_FEEDBACK_FADEOUT_MS = 350;

const SHOOTING_STAR_COUNT = 24;
const STAR_DELAY_WINDOW_S = 12;

const CHARGE_DURATION_MS = 160;
const EXPAND_DURATION_MS = 6000;
const COLLAPSE_DURATION_MS = 6000;

// How soon after starting the return animation inputs are allowed again.
const INPUT_UNLOCK_MS = 800;

const ESCAPE_FEEDBACK_DURATION_MS = 600;
const ESCAPE_FEEDBACK_FADEOUT_MS = 350;

const HIDDEN_PAGE_LINK =
  "https://drive.google.com/file/d/173_GWXKqJxaaAIaf33D1K12hMrMEFoqC/view";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

function usePrefersReducedMotion() {
  const isClient = useIsClient();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, [isClient]);

  return reduced;
}

type StarSpec = { leftPct: string; delayS: string };

function makeStars(): StarSpec[] {
  return Array.from({ length: SHOOTING_STAR_COUNT }, () => {
    const left = (5 + Math.random() * 90).toFixed(2);
    const delay = (Math.random() * STAR_DELAY_WINDOW_S).toFixed(1);
    return { leftPct: left, delayS: delay };
  });
}

function EscapeFeedback({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="konami-escape-feedback" aria-hidden="true">
      <Image
        src="/escape.png"
        alt=""
        width={80}
        height={80}
        className="konami-escape-feedback__img"
      />
    </div>
  );
}

function RevealContent() {
  return (
    <main className="theme-reveal-main">
      <header className="theme-reveal-header">
        <div className="theme-reveal-header-left">
          <h1 className="theme-reveal-name">Ryan Ning</h1>
        </div>
      </header>

      <section className="theme-reveal-section">
        <div className="theme-reveal-section-left">
          <h2 className="theme-reveal-section-heading tracking-tight">
            SECRET
          </h2>
          <div className="theme-reveal-section-body">
            <p className="theme-reveal-text">
              nice. you found the hidden page.
            </p>
            <p className="theme-reveal-text">
              <a
                href={HIDDEN_PAGE_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                here&apos;s a secret!
              </a>
            </p>
            <p className="theme-reveal-esc">
              Press <span className="theme-esc-key">Esc</span> to return.
            </p>
          </div>
        </div>

        <div className="theme-reveal-section-right">
          <Image
            src="/4stars.svg"
            alt=""
            width={400}
            height={400}
            className="theme-reveal-stars"
          />
        </div>
      </section>
    </main>
  );
}

function KonamiOverlay({
  open,
  returning,
  vars,
  stars,
  reducedMotion,
}: {
  open: boolean;
  returning: boolean;
  reducedMotion: boolean;
  vars: null | { x: number; y: number; maxRadius: number };
  stars: StarSpec[];
}) {
  const isClient = useIsClient();
  // Keep overlay rendered during return animation even if open=false
  if (!isClient || (!open && !returning)) return null;

  const overlay = (
    <div
      className={`theme-reveal-overlay ${returning ? "is-returning" : ""}`}
      style={
        vars
          ? ({
              "--reveal-x": `${vars.x}px`,
              "--reveal-y": `${vars.y}px`,
              "--reveal-max-radius": `${vars.maxRadius}px`,
              "--reveal-duration": `${EXPAND_DURATION_MS}ms`,
              "--collapse-duration": `${COLLAPSE_DURATION_MS}ms`,
            } as React.CSSProperties & {
              "--reveal-x": string;
              "--reveal-y": string;
              "--reveal-max-radius": string;
              "--reveal-duration": string;
              "--collapse-duration": string;
            })
          : undefined
      }
    >
      <div
        className={`theme-reveal-gradient ${returning ? "is-returning" : ""}`}
      />

      <div
        className={`theme-reveal-content ${returning ? "is-returning" : ""}`}
      >
        <div className="theme-shooting-stars" aria-hidden="true">
          {stars.map((s, i) => (
            <span
              key={i}
              className="theme-shooting-star"
              style={{ left: `${s.leftPct}%`, animationDelay: `${s.delayS}s` }}
            />
          ))}
        </div>

        <RevealContent />
      </div>

      {!reducedMotion && (
        <div
          className={`theme-reveal-mask ${!returning ? "is-expanding" : ""}`}
        />
      )}
    </div>
  );

  return createPortal(overlay, document.body);
}

export function HiddenPage() {
  const isClient = useIsClient();
  const reducedMotion = usePrefersReducedMotion();

  // Konami sequence
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  // Key feedback
  const [keyFeedback, setKeyFeedback] = useState<string | null>(null);
  const [feedbackFadeOut, setFeedbackFadeOut] = useState(false);
  const [feedbackKey, setFeedbackKey] = useState(0);
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackClearRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Overlay state
  const [open, setOpen] = useState(false);
  const [returning, setReturning] = useState(false);
  const [vars, setVars] = useState<null | {
    x: number;
    y: number;
    maxRadius: number;
  }>(null);
  const [stars, setStars] = useState<StarSpec[]>([]);
  const [showEscapeFeedback, setShowEscapeFeedback] = useState(false);

  // Input lock (short) during the start of return animation
  const [inputLocked, setInputLocked] = useState(false);
  const inputLockedRef = useRef(false);

  useEffect(() => {
    inputLockedRef.current = inputLocked;
  }, [inputLocked]);

  // Refs for stable reads inside key handler
  const openRef = useRef(open);
  const returningRef = useRef(returning);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    returningRef.current = returning;
  }, [returning]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  const clearFeedbackTimers = useCallback(() => {
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    if (feedbackClearRef.current) clearTimeout(feedbackClearRef.current);
    feedbackTimeoutRef.current = null;
    feedbackClearRef.current = null;
  }, []);

  const scheduleFadeAndReset = useCallback(() => {
    feedbackTimeoutRef.current = null;
    setFeedbackFadeOut(true);
    feedbackClearRef.current = setTimeout(() => {
      setKeyFeedback(null);
      setFeedbackFadeOut(false);
      feedbackClearRef.current = null;
    }, KEY_FEEDBACK_FADEOUT_MS + 50);
  }, []);

  const resetKonamiProgress = useCallback(() => {
    setIndex(0);
    clearFeedbackTimers();
    setKeyFeedback(null);
    setFeedbackFadeOut(false);
  }, [clearFeedbackTimers]);

  const startOverlayFromStar = useCallback(() => {
    if (!isClient) return;
    if (openRef.current) return;

    const starEl = document.getElementById("theme-star");
    if (!starEl) return;

    starEl.classList.add("theme-star--charging");

    window.setTimeout(() => {
      starEl.classList.remove("theme-star--charging");

      const rect = starEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const diagonal = Math.hypot(vw, vh);
      const maxRadius = diagonal * 2.5;

      setStars(makeStars());
      setVars({ x, y, maxRadius });

      // Add body class first to prevent scrollbar before overlay renders
      document.body.classList.add("konami-overlay-active");
      setReturning(false);
      setOpen(true);
    }, CHARGE_DURATION_MS);
  }, [isClient]);

  const closeOverlay = useCallback(() => {
    if (!isClient) return;
    if (!openRef.current) return;

    // Immediately reset progress and lock inputs briefly
    resetKonamiProgress();
    setInputLocked(true);

    // Escape feedback (does not block close)
    setShowEscapeFeedback(true);
    requestAnimationFrame(() => {
      const el = document.querySelector(".konami-escape-feedback");
      el?.classList.add("konami-escape-feedback--visible");
    });

    window.setTimeout(() => {
      const el = document.querySelector(".konami-escape-feedback");
      el?.classList.add("konami-escape-feedback--fade-out");
      window.setTimeout(
        () => setShowEscapeFeedback(false),
        ESCAPE_FEEDBACK_FADEOUT_MS,
      );
    }, ESCAPE_FEEDBACK_DURATION_MS);

    if (reducedRef.current) {
      setOpen(false);
      setReturning(false);
      document.body.classList.remove("konami-overlay-active");
      setInputLocked(false);
      return;
    }

    setReturning(true);

    // Close the overlay immediately for input purposes, even though visual animation continues
    setOpen(false);

    // Unlock input quickly so user can start typing sequence again
    window.setTimeout(() => {
      setInputLocked(false);
    }, INPUT_UNLOCK_MS);

    // Let the visual return run its full duration, then clean up
    window.setTimeout(() => {
      setReturning(false);
      document.body.classList.remove("konami-overlay-active");
    }, COLLAPSE_DURATION_MS + 50);
  }, [isClient, resetKonamiProgress]);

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
          className={`konami-key-feedback__img ${
            feedbackFadeOut ? "konami-key-feedback__img--fade-out" : ""
          }`}
        />
      ) : null}
    </div>
  );

  // One stable key listener.
  // While inputLocked, block ALL Konami keys so user can't progress early.
  useEffect(() => {
    if (!isClient) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isKonamiKey = (KONAMI as readonly string[]).includes(e.code);

      // If overlay is open, Esc closes it.
      if (openRef.current) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeOverlay();
          return;
        }

        // While overlay is active, block Konami keys to avoid interference.
        if (isKonamiKey) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }

      // Overlay not open: if we're briefly locked (right after Esc), block sequence input.
      if (inputLockedRef.current) {
        if (isKonamiKey) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }

      // Normal Konami processing
      if (!isKonamiKey) return;

      e.preventDefault();
      e.stopPropagation();

      const img = KEY_FEEDBACK_IMAGES[e.code as (typeof KONAMI)[number]];
      if (img) {
        clearFeedbackTimers();
        setFeedbackFadeOut(false);
        setKeyFeedback(img);
        setFeedbackKey((k) => k + 1);
        feedbackTimeoutRef.current = setTimeout(
          scheduleFadeAndReset,
          KEY_FEEDBACK_DURATION,
        );
      }

      const currentIndex = indexRef.current;

      if (e.code === KONAMI[currentIndex]) {
        if (currentIndex === KONAMI.length - 1) {
          resetKonamiProgress();
          startOverlayFromStar();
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
      clearFeedbackTimers();
    };
  }, [
    isClient,
    clearFeedbackTimers,
    scheduleFadeAndReset,
    resetKonamiProgress,
    startOverlayFromStar,
    closeOverlay,
  ]);

  if (!isClient) return null;

  return (
    <>
      {createPortal(feedbackEl, document.body)}

      <KonamiOverlay
        open={open}
        returning={returning}
        vars={vars}
        stars={stars}
        reducedMotion={reducedMotion}
      />

      {createPortal(
        <EscapeFeedback show={showEscapeFeedback} />,
        document.body,
      )}
    </>
  );
}
