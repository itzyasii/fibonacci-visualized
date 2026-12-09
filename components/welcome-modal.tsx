"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "fibonacci-visualized-welcome-seen";

function YapStudiosLockup() {
  return (
    <div className="welcome-yap-lockup" aria-label="YAP Studios">
      <svg viewBox="0 0 300 290" role="img" aria-label="YAP Studios mark">
        <path d="M266 74 L156 79 L112 136 L80 97 L33 97 L93 166 L63 223 L103 199 L171 104 L236 88 Z" fill="#181C1D" />
        <path d="M263 99 L222 105 L178 115 L85 247 L129 236 L164 181 L196 136 L215 131 L218 132 L204 154 L180 183 L181 187 L218 176 Z" fill="#B6FF38" />
      </svg>
      <span className="welcome-yap-wordmark"><strong>YAP<span>.</span></strong><small>STUDIOS</small></span>
    </div>
  );
}

export function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // The welcome experience can still be dismissed when storage is unavailable.
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== "true") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="welcome-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <section
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
          if (!focusable.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        className="welcome-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        aria-describedby="welcome-description"
      >
        <button
          ref={closeButtonRef}
          className="welcome-close"
          type="button"
          onClick={dismiss}
          aria-label="Close welcome message"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="welcome-topline">
          <span>AN OPEN INVITATION TO EXPLORE</span>
          <span className="welcome-index">01 / 01</span>
        </div>

        <div className="welcome-emblem" aria-hidden="true">
          <span className="welcome-emblem-orbit welcome-emblem-orbit-one" />
          <span className="welcome-emblem-orbit welcome-emblem-orbit-two" />
          <span className="welcome-emblem-core">φ</span>
          <span className="welcome-emblem-point" />
        </div>

        <p className="welcome-eyebrow">A NEW CHAPTER IN DISCOVERY</p>
        <h2 id="welcome-title">Welcome to a world of <em>patterns.</em></h2>
        <p className="welcome-description" id="welcome-description">
          Fibonacci Visualized has a new look and a wider world to explore.
          Follow the mathematics, experiment with interactive tools, and
          discover the ideas connecting numbers to nature and the universe.
        </p>

        <Link className="welcome-continue" href="/#sequence" onClick={dismiss}>
          Begin exploring <span aria-hidden="true">↗</span>
        </Link>

        <div className="welcome-divider" />
        <div className="welcome-credit">
          <span className="welcome-credit-label">A THOUGHTFUL DIGITAL EXPERIENCE BY</span>
          <YapStudiosLockup />
        </div>
      </section>
    </div>
  );
}
