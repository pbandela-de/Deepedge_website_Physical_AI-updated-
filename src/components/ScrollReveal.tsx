"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Heroes stay visible above the fold; no scroll-in. */
const SKIP =
  ".de-hero-slider, .eminds-hero-slider, [data-scroll-reveal='off']";

/**
 * Major page bands: top-level sections inside site body, the home platform
 * block (div, not section), and the global contact strip.
 */
const SELECTOR =
  ".de-site-body section, .de-site-body .de-platform-block, .de-contact";

function collectTargets(): HTMLElement[] {
  const nodes = [...document.querySelectorAll(SELECTOR)].filter(
    (el): el is HTMLElement =>
      el instanceof HTMLElement &&
      !el.matches(SKIP) &&
      !el.closest(SKIP)
  );
  // Prefer outermost bands only (avoid nested section noise).
  return nodes.filter(
    (el) => !nodes.some((other) => other !== el && other.contains(el))
  );
}

function alreadyInView(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 0;
  return rect.top < vh * 0.88 && rect.bottom > vh * 0.08;
}

/**
 * One IntersectionObserver: sections fade/slide up once as they enter view.
 * Classes are added only in JS so content stays visible without script.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let observer: IntersectionObserver | null = null;
    let cancelled = false;

    const setup = () => {
      if (cancelled) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            el.classList.add("is-in");
            observer?.unobserve(el);
          }
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );

      for (const el of collectTargets()) {
        if (el.classList.contains("is-in")) continue;
        el.classList.add("de-scroll-reveal");
        if (alreadyInView(el)) {
          el.classList.add("is-in");
        } else {
          observer.observe(el);
        }
      }
    };

    // Defer past paint so WidgetPage HTML is present; setTimeout survives Strict Mode remounts better than nested rAF.
    const timer = window.setTimeout(setup, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer?.disconnect();
      // Avoid blank sections if SPA nav unmounts before reveal completes.
      document
        .querySelectorAll(".de-scroll-reveal:not(.is-in)")
        .forEach((el) => el.classList.remove("de-scroll-reveal"));
    };
  }, [pathname]);

  return null;
}
