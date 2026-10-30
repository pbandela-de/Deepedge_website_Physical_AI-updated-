"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./mega-menu.css";
import "./header.css";
import { megaPanelHtml } from "./megaPanel";
import {
  clearPendingHash,
  rememberHash,
  scrollToIdWhenReady,
  scrollToLocationHash,
} from "@/lib/scrollToHash";

const LOGO_URL = "/deepedge-logo.png";

/** Mobile copy of the panel needs its own root id (no duplicate ids). */
const megaPanelMobileHtml = megaPanelHtml.replaceAll(
  "deepedge-solutions-megamenu-v1",
  "deepedge-solutions-megamenu-v1-mobile"
);

/**
 * Site header rebuilt from the live Elementor header (post 6245):
 * logo + Solutions mega menu + Platform + Pricing + Resource + About +
 * CONNECT. 80px tall on desktop so hero `calc(100vh - 80px)` math holds.
 */
export default function Header() {
  const rootRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourceOpen, setResourceOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  // Accordion + tab state. Delegate from the header so listeners survive
  // {solutionsOpen && …} mounts (querySelector on [] never saw the panel).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onPanelClick = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const head = target.closest(".deepedge-mm-category-head");
      if (head && root.contains(head)) {
        const category = head.closest(".deepedge-mm-category");
        if (category) {
          const nextOpen = !category.classList.contains("deepedge-mm-is-open");
          category.classList.toggle("deepedge-mm-is-open", nextOpen);
          head.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        }
        return;
      }

      const processLink = target.closest("a[href*='pmProcess']");
      if (processLink && root.contains(processLink)) {
        const onHome =
          window.location.pathname === "/" || window.location.pathname === "";
        rememberHash("pmProcess");
        if (onHome) {
          event.preventDefault();
          setSolutionsOpen(false);
          setMobileOpen(false);
          scrollToIdWhenReady("pmProcess");
        }
        return;
      }

      const modalityBtn = target.closest(
        "button[data-mm-modality]"
      ) as HTMLElement | null;
      if (modalityBtn && root.contains(modalityBtn)) {
        event.preventDefault();
        const modality = modalityBtn.getAttribute("data-mm-modality");
        const menuRoot = modalityBtn.closest(".deepedge-mm-mega");
        if (!modality || !menuRoot) return;

        menuRoot
          .querySelectorAll("button[data-mm-modality]")
          .forEach((el) => {
            const active =
              el.getAttribute("data-mm-modality") === modality;
            el.classList.toggle("deepedge-mm-is-active", active);
            el.setAttribute("aria-pressed", active ? "true" : "false");
          });

        menuRoot
          .querySelectorAll("[data-mm-modality-industries]")
          .forEach((el) => {
            (el as HTMLElement).hidden =
              el.getAttribute("data-mm-modality-industries") !== modality;
          });
        menuRoot
          .querySelectorAll("[data-mm-modality-usecases]")
          .forEach((el) => {
            (el as HTMLElement).hidden =
              el.getAttribute("data-mm-modality-usecases") !== modality;
          });

        const industryGroup = menuRoot.querySelector(
          `[data-mm-modality-industries="${modality}"]`
        );
        const useCaseGroup = menuRoot.querySelector(
          `[data-mm-modality-usecases="${modality}"]`
        );
        const firstIndustry =
          industryGroup
            ?.querySelector("button[data-mm-industry]")
            ?.getAttribute("data-mm-industry") || "";
        industryGroup
          ?.querySelectorAll("button[data-mm-industry]")
          .forEach((el) => {
            const active =
              el.getAttribute("data-mm-industry") === firstIndustry;
            el.classList.toggle("deepedge-mm-is-active", active);
            el.setAttribute("aria-pressed", active ? "true" : "false");
          });
        useCaseGroup
          ?.querySelectorAll("[data-mm-industry-pane]")
          .forEach((el) => {
            (el as HTMLElement).hidden =
              el.getAttribute("data-mm-industry-pane") !== firstIndustry;
          });

        menuRoot
          .querySelectorAll("a[data-mm-showcase]")
          .forEach((el) => {
            el.setAttribute("data-de-target", modality);
          });
        return;
      }

      const showcaseLink = target.closest(
        "a[data-mm-showcase]"
      ) as HTMLAnchorElement | null;
      if (showcaseLink && root.contains(showcaseLink)) {
        const category = showcaseLink.getAttribute("data-de-target");
        const onHome =
          window.location.pathname === "/" || window.location.pathname === "";
        rememberHash("industry-showcase");
        if (category) {
          try {
            sessionStorage.setItem("de-modality-target", category);
          } catch {
            /* private mode */
          }
        }
        if (onHome) {
          event.preventDefault();
          setSolutionsOpen(false);
          setMobileOpen(false);
          if (category) {
            document
              .querySelector(
                `.deepedge-tab[data-category="${category}"]`
              )
              ?.dispatchEvent(
                new MouseEvent("click", { bubbles: true, cancelable: true })
              );
          }
          scrollToIdWhenReady("industry-showcase");
        }
        return;
      }

      const industryBtn = target.closest(
        "button[data-mm-industry]"
      ) as HTMLElement | null;
      if (industryBtn && root.contains(industryBtn)) {
        event.preventDefault();
        const industry = industryBtn.getAttribute("data-mm-industry");
        const industryGroup = industryBtn.closest(
          "[data-mm-modality-industries]"
        );
        const menuRoot = industryBtn.closest(".deepedge-mm-mega");
        if (!industry || !industryGroup || !menuRoot) return;
        const modality = industryGroup.getAttribute(
          "data-mm-modality-industries"
        );
        industryGroup
          .querySelectorAll("button[data-mm-industry]")
          .forEach((el) => {
            const active =
              el.getAttribute("data-mm-industry") === industry;
            el.classList.toggle("deepedge-mm-is-active", active);
            el.setAttribute("aria-pressed", active ? "true" : "false");
          });
        const useCaseGroup = modality
          ? menuRoot.querySelector(
              `[data-mm-modality-usecases="${modality}"]`
            )
          : null;
        useCaseGroup
          ?.querySelectorAll("[data-mm-industry-pane]")
          .forEach((el) => {
            (el as HTMLElement).hidden =
              el.getAttribute("data-mm-industry-pane") !== industry;
          });
        return;
      }

      const tab = target.closest(".deepedge-mm-main-tab");
      if (!tab || !root.contains(tab)) return;
      event.preventDefault();
      const menuRoot = tab.closest(".deepedge-mm-mega");
      menuRoot
        ?.querySelectorAll(".deepedge-mm-main-tab")
        .forEach((t) => t.classList.remove("deepedge-mm-is-active"));
      tab.classList.add("deepedge-mm-is-active");
      const pane = tab.getAttribute("data-mm-pane");
      if (pane && menuRoot) {
        menuRoot.querySelectorAll("[data-mm-content]").forEach((el) => {
          (el as HTMLElement).hidden =
            el.getAttribute("data-mm-content") !== pane;
        });
      }
    };

    root.addEventListener("click", onPanelClick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setResourceOpen(false);
        setAboutOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.removeEventListener("click", onPanelClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // App Router often strips or delays the hash; home widgets paint after Header.
  useEffect(() => {
    scrollToLocationHash();
    window.addEventListener("hashchange", scrollToLocationHash);
    return () => window.removeEventListener("hashchange", scrollToLocationHash);
  }, [pathname]);

  // Apply pending Industry Showcase modality after home widgets mount.
  useEffect(() => {
    const onHome = pathname === "/" || pathname === "";
    if (!onHome) return;
    let category = "";
    try {
      category = sessionStorage.getItem("de-modality-target") || "";
      if (category) sessionStorage.removeItem("de-modality-target");
    } catch {
      return;
    }
    if (!category) return;
    const started = performance.now();
    let raf = 0;
    let cancelled = false;
    const tryClick = () => {
      if (cancelled) return;
      const tab = document.querySelector(
        `.deepedge-tab[data-category="${category}"]`
      ) as HTMLElement | null;
      if (tab) {
        tab.click();
        return;
      }
      if (performance.now() - started < 4000) {
        raf = requestAnimationFrame(tryClick);
      }
    };
    tryClick();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const openSolutions = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setSolutionsOpen(true);
  };
  const scheduleCloseSolutions = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setSolutionsOpen(false), 120);
  };

  const closeAll = () => {
    setSolutionsOpen(false);
    setResourceOpen(false);
    setAboutOpen(false);
    setMobileOpen(false);
    setMobileSolutionsOpen(false);
  };

  const scrollToPlatform = (e: React.MouseEvent) => {
    closeAll();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    const onHome = pathname === "/" || pathname === "";
    if (!onHome) rememberHash("platform");
    scrollToIdWhenReady("platform");
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    closeAll();
    const el = document.getElementById("contact-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header ref={rootRef} className="de-header">
      <div className="de-header-inner">
        <Link
          href="/"
          className="de-header-logo"
          onClick={(e) => {
            clearPendingHash();
            closeAll();
            const onHome =
              pathname === "/" || pathname === "";
            if (!onHome) return;
            e.preventDefault();
            if (window.location.hash) {
              window.location.replace("/");
              return;
            }
            window.scrollTo(0, 0);
            window.location.reload();
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_URL} alt="DeepEdge.ai" height={46} />
        </Link>

        <nav className="de-header-nav" aria-label="Primary">
          <div
            className="de-nav-item"
            onMouseEnter={openSolutions}
            onMouseLeave={scheduleCloseSolutions}
          >
            <button
              type="button"
              className="de-nav-link"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((v) => !v)}
            >
              Solutions{" "}
              <span className="de-caret" aria-hidden="true">
                <i className="fa-solid fa-chevron-down" />
              </span>
            </button>
          </div>
          <div className="de-nav-item">
            <Link href="/#platform" className="de-nav-link" onClick={scrollToPlatform}>
              Platform
            </Link>
          </div>
          <div className="de-nav-item">
            <Link href="/pricing/" className="de-nav-link">
              Pricing
            </Link>
          </div>
          <div
            className="de-nav-item"
            onMouseEnter={() => {
              setResourceOpen(true);
            }}
            onMouseLeave={() => setResourceOpen(false)}
          >
            <button
              type="button"
              className="de-nav-link"
              aria-expanded={resourceOpen}
              onClick={() => setResourceOpen((v) => !v)}
            >
              Resource{" "}
              <span className="de-caret" aria-hidden="true">
                <i className="fa-solid fa-chevron-down" />
              </span>
            </button>
            {resourceOpen && (
              <div className="de-dropdown">
                <Link href="/blog/" onClick={closeAll}>
                  <strong>Blogs</strong>
                  <small>AI insights, trends and expert articles.</small>
                </Link>
                <Link href="/case-study-2/" onClick={closeAll}>
                  <strong>Case Studies</strong>
                  <small>Customer stories from pre-built solutions.</small>
                </Link>
                <a
                  href="https://docs.deepedge.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAll}
                >
                  <strong>Documentation</strong>
                  <small>Platform guides and developer docs.</small>
                </a>
              </div>
            )}
          </div>
          <div
            className="de-nav-item"
            onMouseEnter={() => {
              setAboutOpen(true);
            }}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className="de-nav-link"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((v) => !v)}
            >
              About Us{" "}
              <span className="de-caret" aria-hidden="true">
                <i className="fa-solid fa-chevron-down" />
              </span>
            </button>
            {aboutOpen && (
              <div className="de-dropdown">
                <Link href="/about-us/" onClick={closeAll}>
                  <strong>About Us</strong>
                  <small>Mission, expertise and team.</small>
                </Link>
                <Link href="/careers/" onClick={closeAll}>
                  <strong>Careers</strong>
                  <small>Build innovative AI with us.</small>
                </Link>
              </div>
            )}
          </div>
        </nav>

        <Link href="#contact-form" className="de-header-connect" onClick={scrollToContact}>
          CONNECT
        </Link>

        <button
          type="button"
          className="de-hamburger"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {solutionsOpen && (
        <div
          className="de-mega-wrap"
          onMouseEnter={openSolutions}
          onMouseLeave={scheduleCloseSolutions}
        >
          <div
            className="deepedge-mm-hover-zone"
            onClick={(e) => {
              const a = (e.target as HTMLElement).closest("a");
              if (a) closeAll();
            }}
            dangerouslySetInnerHTML={{ __html: megaPanelHtml }}
          />
        </div>
      )}

      {mobileOpen && (
        <div className="de-mobile-menu">
          <button
            type="button"
            className="de-mobile-accordion"
            aria-expanded={mobileSolutionsOpen}
            onClick={() => setMobileSolutionsOpen((v) => !v)}
          >
            Solutions
            <span className="de-caret" aria-hidden="true">
              <i className={`fa-solid fa-chevron-${mobileSolutionsOpen ? "up" : "down"}`} />
            </span>
          </button>
          {mobileSolutionsOpen ? (
            <div
              className="de-mobile-mega"
              onClick={(e) => {
                const a = (e.target as HTMLElement).closest("a");
                if (a) closeAll();
              }}
              dangerouslySetInnerHTML={{ __html: megaPanelMobileHtml }}
            />
          ) : null}
          <Link href="/#platform" onClick={(e) => { scrollToPlatform(e); }}>
            Platform
          </Link>
          <Link href="/pricing/" onClick={closeAll}>
            Pricing
          </Link>
          <Link href="/blog/" onClick={closeAll}>
            Blogs
          </Link>
          <Link href="/case-study-2/" onClick={closeAll}>
            Case Studies
          </Link>
          <a
            href="https://docs.deepedge.ai/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAll}
          >
            Documentation
          </a>
          <Link href="/about-us/" onClick={closeAll}>
            About Us
          </Link>
          <Link href="/careers/" onClick={closeAll}>
            Careers
          </Link>
          <Link
            href="#contact-form"
            className="de-header-connect"
            onClick={scrollToContact}
          >
            CONNECT
          </Link>
        </div>
      )}
    </header>
  );
}
