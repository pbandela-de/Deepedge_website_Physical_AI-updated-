"use client";

import { useEffect } from "react";

const HEADER_OFFSET = 96;

function readoutY() {
  // Last heading whose top is above this line is current.
  // Floor: just below the sticky header. Otherwise the bottom of the
  // upper reading area (~60% viewport = IO rootMargin bottom -40%).
  return Math.max(HEADER_OFFSET + 80, window.innerHeight * 0.6);
}

function headingElements(ids: string[]): HTMLElement[] {
  const fromIds = ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el instanceof HTMLElement);
  if (fromIds.length > 0) return fromIds;
  return [
    ...document.querySelectorAll<HTMLElement>(
      ".de-article-body h2[id], .de-article-body h3[id]"
    ),
  ];
}

function applyActive(id: string) {
  document.querySelectorAll(".de-post-toc-nav a").forEach((node) => {
    node.classList.toggle("is-active", node.getAttribute("href") === `#${id}`);
  });
}

/** Keep the active link in view by adjusting the TOC list only. */
function scrollNavToId(id: string) {
  const nav = document.querySelector(".de-post-toc-nav");
  if (!(nav instanceof HTMLElement)) return;
  const link = nav.querySelector(`a[href="#${CSS.escape(id)}"]`);
  if (!(link instanceof HTMLElement)) return;
  const navRect = nav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const pad = 10;
  let delta = 0;
  if (linkRect.top < navRect.top + pad) {
    delta = linkRect.top - navRect.top - pad;
  } else if (linkRect.bottom > navRect.bottom - pad) {
    delta = linkRect.bottom - navRect.bottom + pad;
  }
  if (delta !== 0) nav.scrollTop += delta;
}

function pickCurrent(ids: string[]): string {
  const headings = headingElements(ids);
  if (headings.length === 0) return ids[0] ?? "";
  const marker = readoutY();
  let current = headings[0].id;
  for (const el of headings) {
    if (el.getBoundingClientRect().top <= marker) current = el.id;
  }
  return current;
}

/** Highlights the in-view heading. List markup is server-rendered. */
export default function ArticleToc({ ids }: { ids: string[] }) {
  useEffect(() => {
    if (ids.length === 0) return;

    const nav = document.querySelector(".de-post-toc-nav");
    let holdId: string | null = null;
    let raf = 0;

    const sync = (id: string) => {
      applyActive(id);
      scrollNavToId(id);
    };

    const pickActive = () => {
      if (holdId) {
        sync(holdId);
        return;
      }
      const current = pickCurrent(ids);
      if (current) sync(current);
    };

    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        pickActive();
      });
    };

    const releaseHold = () => {
      holdId = null;
    };

    const onNavClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element) || !(nav instanceof HTMLElement)) return;
      const a = target.closest("a");
      if (!(a instanceof HTMLAnchorElement) || !nav.contains(a)) return;
      const id = a.getAttribute("href")?.replace(/^#/, "");
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      event.preventDefault();
      holdId = id;
      sync(id);
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    };

    pickActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("wheel", releaseHold, { passive: true });
    window.addEventListener("touchmove", releaseHold, { passive: true });
    nav?.addEventListener("click", onNavClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("wheel", releaseHold);
      window.removeEventListener("touchmove", releaseHold);
      nav?.removeEventListener("click", onNavClick);
    };
  }, [ids]);

  return null;
}
