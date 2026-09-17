"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { unwrapMigratedHtml } from "@/lib/unwrapHtml";
import { initMigratedFaqs } from "@/lib/initMigratedFaqs";
import { initMigratedTabs } from "@/lib/initMigratedTabs";
import { applyCaseStudyBackHref } from "@/lib/caseStudyOrigin";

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
  const scriptsRef = useRef<string[]>(data.scripts);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const injected: HTMLScriptElement[] = [];
    for (const code of scriptsRef.current) {
      if (!code || !code.trim()) continue;
      const s = document.createElement("script");
      s.textContent = code;
      root.appendChild(s);
      injected.push(s);
    }
    const stopTabs = initMigratedTabs(root);
    const stopFaqs = initMigratedFaqs(root);
    applyCaseStudyBackHref();
    return () => {
      stopFaqs();
      stopTabs();
      injected.forEach((s) => s.remove());
    };
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {data.widgets.map((html, i) => (
        <div key={i}>
          <div
            dangerouslySetInnerHTML={{ __html: unwrapMigratedHtml(html) }}
          />
          {insert !== undefined && insertAfter === i ? insert : null}
        </div>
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
