"use client";

import { useEffect } from "react";

const REVEAL_TARGETS = [
  "main > section",
  "main > div > section",
  ".section-heading",
  ".nature-card",
  ".discovery-card",
  ".equation-card",
  ".tool-card",
  ".tool-directory-card",
  ".fact-row",
  ".learning-panel",
  ".footer-identity",
  ".footer-column",
  ".footer-credit",
];

export function ScrollMotion() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(REVEAL_TARGETS.join(","));
    if (!targets.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    targets.forEach((element, index) => {
      element.dataset.scrollMotion = "true";
      element.dataset.scrollState = "hidden";
      element.style.setProperty("--scroll-delay", `${Math.min(index % 4, 3) * 55}ms`);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          element.dataset.scrollState = "visible";
          element.dataset.scrollDirection = "in";
        } else {
          element.dataset.scrollState = "hidden";
          element.dataset.scrollDirection = entry.boundingClientRect.top < 0 ? "up" : "down";
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "-48px 0px -48px 0px",
    });

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
