import { pendingHash } from "@/lib/scrollToHash";
import { rememberCaseStudyOrigin } from "@/lib/caseStudyOrigin";

const MARKET_HEADS: Array<{ title: string; count: string }> = [
  { title: "Featured Models", count: "24,860 assets available" },
  { title: "Featured Datasets", count: "18,420 assets available" },
  { title: "Featured Solutions", count: "3,140 assets available" },
  { title: "Featured Workflows", count: "7,070 assets available" },
  { title: "Featured Collections", count: "2,560 assets available" },
];

function on(
  el: Element,
  type: string,
  handler: EventListener,
  cleanups: Array<() => void>
) {
  el.addEventListener(type, handler);
  cleanups.push(() => el.removeEventListener(type, handler));
}

function activate(
  tabs: Element[],
  index: number,
  selectedAttr: "aria-selected" | null
) {
  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.classList.toggle("active", active);
    if (selectedAttr) {
      tab.setAttribute(selectedAttr, active ? "true" : "false");
    }
  });
}

function tabBackground(tab: Element, fallbacks: string[], index: number) {
  const explicit =
    tab.getAttribute("data-bg") || tab.getAttribute("data-image") || "";
  if (explicit) return explicit;
  if (!fallbacks.length) return "";
  return fallbacks[index % fallbacks.length];
}

function setPreview(image: HTMLElement, url: string) {
  if (!url) return;
  image.style.opacity = "0.78";
  window.setTimeout(() => {
    image.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
    image.style.opacity = "1";
  }, 80);
}

function matchPanelHeight(tabsEl: HTMLElement, panel: HTMLElement) {
  const h = Math.round(tabsEl.getBoundingClientRect().height);
  if (h > 0) panel.style.setProperty("height", `${h}px`, "important");
}

export function initMigratedTabs(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];

  root.querySelectorAll(".de-platform-layout").forEach((layout) => {
    const tabs = Array.from(layout.querySelectorAll(".de-platform-tab"));
    const image = layout.querySelector<HTMLElement>(
      ".de-platform-image, #dePlatformImage"
    );
    const tabsEl = layout.querySelector<HTMLElement>(".de-platform-tabs");
    if (!tabs.length || !image) return;

    const compact = Boolean(
      tabsEl?.classList.contains("de-platform-tabs-compact")
    );

    const fallbacks = tabs
      .map((t) => t.getAttribute("data-bg") || t.getAttribute("data-image") || "")
      .filter(Boolean);

    const sync = () => {
      if (compact) return;
      if (tabsEl) matchPanelHeight(tabsEl, image);
    };

    const select = (index: number) => {
      activate(tabs, index, "aria-selected");
      setPreview(image, tabBackground(tabs[index], fallbacks, index));
      sync();
    };

    tabs.forEach((tab, index) => {
      on(tab, "click", () => select(index), cleanups);
    });

    const current = Math.max(
      0,
      tabs.findIndex((t) => t.classList.contains("active"))
    );
    select(current);

    const ro =
      tabsEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(sync)
        : null;
    if (tabsEl && ro) ro.observe(tabsEl);
    window.addEventListener("resize", sync);
    cleanups.push(() => {
      ro?.disconnect();
      window.removeEventListener("resize", sync);
      image.style.height = "";
    });
  });

  root.querySelectorAll(".cs-cases").forEach((layout) => {
    const tabs = Array.from(layout.querySelectorAll(".cs-tab"));
    const panels = Array.from(layout.querySelectorAll(".cs-panel"));
    if (!tabs.length || !panels.length) return;

    const select = (index: number) => {
      activate(tabs, index, "aria-selected");
      panels.forEach((panel, i) => {
        const on = i === index;
        panel.classList.toggle("active", on);
        (panel as HTMLElement).hidden = !on;
        panel.setAttribute("aria-hidden", on ? "false" : "true");
      });
    };

    tabs.forEach((tab, index) => {
      on(tab, "click", () => select(index), cleanups);
    });

    const rememberOrigin: EventListener = (event) => {
      const t = event.target;
      if (!(t instanceof Element)) return;
      const a = t.closest("a");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (!a.pathname.includes("/case-studies/")) return;
      rememberCaseStudyOrigin(window.location.pathname, a.pathname);
    };
    layout.addEventListener("click", rememberOrigin, true);
    cleanups.push(() =>
      layout.removeEventListener("click", rememberOrigin, true)
    );

    const hash = window.location.hash.replace(/^#/, "") || pendingHash();
    const fromHash = tabs.findIndex((t) => t.id === hash);
    const current = Math.max(
      0,
      tabs.findIndex((t) => t.classList.contains("active"))
    );
    select(fromHash >= 0 ? fromHash : current);
  });

  root.querySelectorAll(".cshub-index").forEach((layout) => {
    const filters = Array.from(
      layout.querySelectorAll<HTMLButtonElement>("[data-cshub-filter]")
    );
    const rows = Array.from(
      layout.querySelectorAll<HTMLElement>(".cshub-row[data-cshub-domain]")
    );

    const applyFilter = (value: string) => {
      filters.forEach((btn) => {
        const on = btn.getAttribute("data-cshub-filter") === value;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      rows.forEach((row) => {
        const domain = row.getAttribute("data-cshub-domain") || "";
        const show = value === "all" || domain === value;
        row.classList.toggle("is-hidden", !show);
      });
    };

    filters.forEach((btn) => {
      on(btn, "click", () => {
        applyFilter(btn.getAttribute("data-cshub-filter") || "all");
      }, cleanups);
    });

    const rememberOrigin: EventListener = (event) => {
      const t = event.target;
      if (!(t instanceof Element)) return;
      const a = t.closest("a");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (!a.pathname.includes("/case-studies/")) return;
      rememberCaseStudyOrigin(window.location.pathname, a.pathname);
    };
    layout.addEventListener("click", rememberOrigin, true);
    cleanups.push(() =>
      layout.removeEventListener("click", rememberOrigin, true)
    );

    const hash = window.location.hash.replace(/^#/, "") || pendingHash();
    const hashedRow = rows.find((row) => row.id === hash);
    if (hashedRow) {
      applyFilter(hashedRow.getAttribute("data-cshub-domain") || "all");
    } else {
      applyFilter("all");
    }
  });

  root.querySelectorAll(".vf-platform-grid").forEach((layout) => {
    const tabs = Array.from(layout.querySelectorAll(".vf-tab"));
    const visual = layout.querySelector<HTMLElement>(".vf-platform-visual");
    const img = visual?.querySelector("img");
    const tabsEl = layout.querySelector<HTMLElement>(".vf-tabs");
    if (!tabs.length || !visual || !img) return;

    const fallbacks = [
      img.getAttribute("src") || "",
      ...tabs.map((t) => t.getAttribute("data-bg") || ""),
    ].filter(Boolean);

    const sync = () => {
      if (tabsEl) matchPanelHeight(tabsEl, visual);
    };

    const select = (index: number) => {
      activate(tabs, index, null);
      const next = tabBackground(tabs[index], fallbacks, index);
      if (next && img.getAttribute("src") !== next) {
        img.style.opacity = "0.78";
        window.setTimeout(() => {
          img.setAttribute("src", next);
          img.style.opacity = "1";
        }, 80);
      }
      sync();
    };

    tabs.forEach((tab, index) => {
      on(tab, "click", () => select(index), cleanups);
    });

    const current = Math.max(
      0,
      tabs.findIndex((t) => t.classList.contains("active"))
    );
    select(current);

    const ro =
      tabsEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(sync)
        : null;
    if (tabsEl && ro) ro.observe(tabsEl);
    window.addEventListener("resize", sync);
    cleanups.push(() => {
      ro?.disconnect();
      window.removeEventListener("resize", sync);
      visual.style.height = "";
    });
  });

  root.querySelectorAll(".mp-explore").forEach((layout) => {
    const tabs = Array.from(layout.querySelectorAll(".mp-tab"));
    const browser = layout.querySelector<HTMLElement>(".mp-browser");
    const headStrong = browser?.querySelector(".mp-browser-head strong");
    const headCount = browser?.querySelector(".mp-browser-head span");
    const tabsEl = layout.querySelector<HTMLElement>(".mp-tabs");
    if (!tabs.length || !browser) return;

    const sync = () => {
      if (tabsEl) matchPanelHeight(tabsEl, browser);
    };

    const select = (index: number) => {
      activate(tabs, index, null);
      const meta = MARKET_HEADS[index] || MARKET_HEADS[0];
      const label =
        tabs[index].querySelector("strong")?.textContent?.trim() || meta.title;
      if (headStrong) {
        headStrong.textContent = meta.title.startsWith("Featured")
          ? meta.title
          : `Featured ${label}`;
      }
      if (headCount) headCount.textContent = meta.count;
      sync();
    };

    tabs.forEach((tab, index) => {
      on(tab, "click", () => select(index), cleanups);
    });

    const current = Math.max(
      0,
      tabs.findIndex((t) => t.classList.contains("active"))
    );
    select(current);

    const ro =
      tabsEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(sync)
        : null;
    if (tabsEl && ro) ro.observe(tabsEl);
    window.addEventListener("resize", sync);
    cleanups.push(() => {
      ro?.disconnect();
      window.removeEventListener("resize", sync);
      browser.style.height = "";
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
