"use client";

import { useEffect } from "react";
import { bindScrollReveal } from "@/components/ScrollReveal";

/**
 * Stamp scroll-reveal classes only after this article has hydrated.
 * Layout must not touch these sections first, or the class mismatches SSR.
 */
export default function ArticleReveal() {
  useEffect(() => {
    const root = document.querySelector("article.de-article");
    if (!(root instanceof HTMLElement)) return;
    const stops = [...root.querySelectorAll("section")].flatMap((node) =>
      node instanceof HTMLElement ? [bindScrollReveal(node)] : []
    );
    return () => {
      for (const stop of stops) stop();
    };
  }, []);

  return null;
}
