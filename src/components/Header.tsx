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
  const closeTimer = useRef<number | null>(null);

  // Accordion + tab active-state inside every mega panel (ports original JS).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];
    root.querySelectorAll(".deepedge-mm-mega").forEach((menuRoot) => {
      const categories = Array.from(
        menuRoot.querySelectorAll(".deepedge-mm-category")
      );
      const catHandlers: Array<[Element, () => void]> = [];
      categories.forEach((category) => {
        const header = category.querySelector(".deepedge-mm-category-head");
        if (!header) return;
        const onClick = () => {
          const wasOpen = category.classList.contains("deepedge-mm-is-open");
          categories.forEach((c) => c.classList.remove("deepedge-mm-is-open"));
          if (!wasOpen) category.classList.add("deepedge-mm-is-open");
        };
        header.addEventListener("click", onClick);
        catHandlers.push([header, onClick]);
      });
      const tabs = Array.from(
        menuRoot.querySelectorAll(".deepedge-mm-main-tab")
      );
      const tabHandlers: Array<[Element, () => void]> = [];
      tabs.forEach((tab) => {
        const onClick = (event: Event) => {
          tabs.forEach((t) => t.classList.remove("deepedge-mm-is-active"));
          tab.classList.add("deepedge-mm-is-active");
          const href = tab instanceof HTMLAnchorElement ? tab.getAttribute("href") : null;
          if (href?.includes("pmProcess")) {
            const onHome =
              window.location.pathname === "/" ||
              window.location.pathname === "";
            setSolutionsOpen(false);
            setMobileOpen(false);
            rememberHash("pmProcess");
            if (onHome) {
              event.preventDefault();
              scrollToIdWhenReady("pmProcess");
            }
          }
        };
        tab.addEventListener("click", onClick);
        tabHandlers.push([tab, onClick]);
      });
      cleanups.push(() => {
        catHandlers.forEach(([el, fn]) =>
          el.removeEventListener("click", fn)
        );
        tabHandlers.forEach(([el, fn]) =>
          el.removeEventListener("click", fn)
        );
      });
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setResourceOpen(false);
        setAboutOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => document.removeEventListener("keydown", onKey));
    return () => cleanups.forEach((fn) => fn());
  }, []);

  // App Router often strips or delays the hash; home widgets paint after Header.
  useEffect(() => {
    scrollToLocationHash();
    window.addEventListener("hashchange", scrollToLocationHash);
    return () => window.removeEventListener("hashchange", scrollToLocationHash);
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
  };

  const scrollToPlatform = (e: React.MouseEvent) => {
    closeAll();
    rememberHash("platform");
    const el = document.getElementById("platform");
    if (el) {
      e.preventDefault();
      scrollToIdWhenReady("platform");
    }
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
          onClick={() => {
            clearPendingHash();
            closeAll();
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
              Solutions <span className="de-caret">▾</span>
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
            onMouseEnter={() => setResourceOpen(true)}
            onMouseLeave={() => setResourceOpen(false)}
          >
            <button
              type="button"
              className="de-nav-link"
              aria-expanded={resourceOpen}
              onClick={() => setResourceOpen((v) => !v)}
            >
              Resource <span className="de-caret">▾</span>
            </button>
            {resourceOpen && (
              <div className="de-dropdown">
                <Link href="/blog/" onClick={closeAll}>
                  <strong>Blog</strong>
                  <small>AI insights, trends and expert articles.</small>
                </Link>
                <Link href="/blog/" onClick={closeAll}>
                  <strong>News</strong>
                  <small>Announcements, events and press.</small>
                </Link>
              </div>
            )}
          </div>
          <div
            className="de-nav-item"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className="de-nav-link"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((v) => !v)}
            >
              About Us <span className="de-caret">▾</span>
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
          <Link href="/#platform" onClick={(e) => { scrollToPlatform(e); }}>
            Platform
          </Link>
          <Link href="/pricing/" onClick={closeAll}>
            Pricing
          </Link>
          <Link href="/blog/" onClick={closeAll}>
            Blog
          </Link>
          <Link href="/about-us/" onClick={closeAll}>
            About Us
          </Link>
          <Link href="/careers/" onClick={closeAll}>
            Careers
          </Link>
          <Link href="#contact-form" onClick={scrollToContact}>
            CONNECT
          </Link>
          <div
            className="de-mobile-mega"
            onClick={(e) => {
              const a = (e.target as HTMLElement).closest("a");
              if (a) closeAll();
            }}
            dangerouslySetInnerHTML={{ __html: megaPanelMobileHtml }}
          />
        </div>
      )}
    </header>
  );
}
