"use client";

import { useEffect, useRef } from "react";
import { initMigratedFaqs } from "@/lib/initMigratedFaqs";
import { initMigratedTabs } from "@/lib/initMigratedTabs";
import { applyCaseStudyBackHref } from "@/lib/caseStudyOrigin";
import { RevealRoot } from "@/components/ScrollReveal";

/** Strip leftover WP/Elementor document shells from migrated widget HTML. */
function unwrapMigratedHtml(html: string): string {
  let out = html.trim();
  out = out.replace(/^<!DOCTYPE[\s\S]*?>/i, "").trim();
  out = out.replace(/^<html[^>]*>/i, "").replace(/<\/html>\s*$/i, "").trim();
  out = out.replace(/<head[\s\S]*?<\/head>/i, "").trim();
  out = out.replace(/^<body[^>]*>/i, "").replace(/<\/body>\s*$/i, "").trim();
  return out;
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
 */
export default function WidgetPage({
  data,
  className,
}: {
  data: MigratedPageData;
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
        <RevealRoot key={i}>
          <div dangerouslySetInnerHTML={{ __html: unwrapMigratedHtml(html) }} />
        </RevealRoot>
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
