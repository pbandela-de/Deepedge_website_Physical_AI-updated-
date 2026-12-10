"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { unwrapMigratedHtml } from "@/lib/unwrapHtml";
import { initMigratedFaqs } from "@/lib/initMigratedFaqs";
import { initMigratedTabs } from "@/lib/initMigratedTabs";
import { applyCaseStudyBackHref } from "@/lib/caseStudyOrigin";
import { bindScrollReveal } from "@/components/ScrollReveal";

function skipRevealWidget(html: string): boolean {
  const head = html.slice(0, 400);
  return (
    /\beminds-hero-slider\b/.test(head) ||
    /\bde-hero-slider\b/.test(head) ||
    /data-scroll-reveal=["']off["']/.test(head)
  );
}

function WidgetBand({
  html,
  insert,
}: {
  html: string;
  insert: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const skip = skipRevealWidget(html);

  useEffect(() => {
    const el = ref.current;
    if (!el || skip) return;
    return bindScrollReveal(el);
  }, [skip]);

  return (
    <div ref={ref} data-de-reveal-root={skip ? "off" : ""}>
      <div dangerouslySetInnerHTML={{ __html: unwrapMigratedHtml(html) }} />
      {insert}
    </div>
  );
}

export interface MigratedPageData {
  widgets: string[];
  scripts: string[];
  supplement: string;
}

/**
 * Renders one migrated WordPress/Elementor page.
 * - widgets: original html-widget bodies (styled by the page's own CSS file)
 * - scripts: original inline <script> bodies, executed in order after mount
 * - supplement: extra Elementor content (classes were stripped in the export),
 *   rendered in a clean on-brand prose wrapper so no content is lost.
 * - insert/insertAfter: optional node rendered after widget N (e.g. the
 *   partners strip right after the hero on home).
 */
export default function WidgetPage({
  data,
  insert,
  insertAfter,
  className,
}: {
  data: MigratedPageData;
  insert?: ReactNode;
  insertAfter?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Bind FAQs first so a later script/tab error cannot leave accordions dead.
    const stopFaqs = initMigratedFaqs(root);
    let stopTabs: (() => void) | undefined;
    try {
      stopTabs = initMigratedTabs(root);
    } catch {
      // Tab widgets are optional; FAQ binding must still work.
    }

    const injected: HTMLScriptElement[] = [];
    for (const code of data.scripts) {
      if (!code || !code.trim()) continue;
      // Skip migrated FAQ IIFEs — they rely on document.currentScript.closest
      // which fails when scripts are appended to the page root. initMigratedFaqs
      // handles .de-faq accordions via delegated clicks instead.
      if (
        code.includes(".de-faq-button") ||
        code.includes('.de-faq-section"') ||
        code.includes(".de-faq-section'")
      ) {
        continue;
      }
      try {
        const s = document.createElement("script");
        s.textContent = code;
        root.appendChild(s);
        injected.push(s);
      } catch {
        // Migrated page scripts can throw; ignore so the page stays interactive.
      }
    }

    try {
      applyCaseStudyBackHref();
    } catch {
      // non-fatal
    }

    return () => {
      stopFaqs();
      stopTabs?.();
      injected.forEach((s) => s.remove());
    };
  }, [data]);

  return (
    <div ref={rootRef} className={className}>
      {data.widgets.map((html, i) => (
        <WidgetBand
          key={i}
          html={html}
          insert={insert !== undefined && insertAfter === i ? insert : null}
        />
      ))}
      {data.supplement.trim() !== "" && (
        <div
          className="de-supplement"
          dangerouslySetInnerHTML={{ __html: data.supplement }}
        />
      )}
    </div>
  );
}
