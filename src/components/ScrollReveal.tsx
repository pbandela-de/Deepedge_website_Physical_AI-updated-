"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Heroes stay visible above the fold; no scroll-in. */
const SKIP = ".de-hero-slider, [data-scroll-reveal='off']";

/**
 * Bands that bind their own reveal after they hydrate. Layout must not
 * stamp classes onto these (or their inner HTML) before that happens.
 */
const SELF = "[data-de-reveal-root]";

/**
 * Leftover page bands (blog article sections, etc.) that are not wrapped
 * in a self-binding root.
 */
const SELECTOR =
  ".de-site-body section, .de-site-body .de-platform-block, .de-contact";

const IO_OPTS: IntersectionObserverInit = {
  threshold: 0.14,
  rootMargin: "0px 0px -8% 0px",
};

function alreadyInView(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 0;
  return rect.top < vh * 0.88 && rect.bottom > vh * 0.08;
}

/**
 * Add fade-up classes on this element after it has hydrated.
 * Do not call from layout against unhydrated page HTML.
 */
export function bindScrollReveal(el: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || el.classList.contains("is-in")) return () => {};

  el.classList.add("de-scroll-reveal");

  if (alreadyInView(el)) {
    el.classList.add("is-in");
    return () => {
      if (!el.classList.contains("is-in")) {
        el.classList.remove("de-scroll-reveal");
      }
    };
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      (entry.target as HTMLElement).classList.add("is-in");
      observer.unobserve(entry.target);
    }
  }, IO_OPTS);

  observer.observe(el);
  return () => {
    observer.disconnect();
    if (!el.classList.contains("is-in")) {
      el.classList.remove("de-scroll-reveal");
    }
  };
}

function collectLeftovers(): HTMLElement[] {
  const nodes = [...document.querySelectorAll(SELECTOR)].filter(
    (el): el is HTMLElement =>
      el instanceof HTMLElement &&
      !el.closest(SKIP) &&
      !el.closest(SELF)
  );
  return nodes.filter(
    (el) => !nodes.some((other) => other !== el && other.contains(el))
  );
}

/** Wrapper that binds its own reveal once hydrated. */
export function RevealRoot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return bindScrollReveal(el);
  }, []);

  return (
    <div ref={ref} data-de-reveal-root="">
      {children}
    </div>
  );
}

/**
 * Leftover bands only. Widget HTML and React sections that hydrate later
 * bind themselves so layout cannot change their markup before hydrate.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const stops: Array<() => void> = [];
    const timer = window.setTimeout(() => {
      for (const el of collectLeftovers()) {
        stops.push(bindScrollReveal(el));
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      stops.forEach((stop) => stop());
    };
  }, [pathname]);

  return null;
}
