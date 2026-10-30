"use client";

import { useLayoutEffect, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  isCaseStudiesHashHref,
  isPlatformHref,
  hashFromHref,
  pendingHash,
  rememberHash,
  scrollToIdWhenReady,
  scrollToLocationHash,
} from "@/lib/scrollToHash";
import {
  applyCaseStudyBackHref,
  originForStudy,
  rememberCaseStudyOrigin,
} from "@/lib/caseStudyOrigin";

/**
 * App Router resets scroll to the top on every route change. HashNav:
 * 1) remembers #platform clicks (header, footer, in-page Back links)
 * 2) snaps to the section in useLayoutEffect before paint when possible
 * 3) same-page: one smooth scroll; cross-route: wait, then one settle
 */
export default function HashNav() {
  const pathname = usePathname();
  const router = useRouter();

  useLayoutEffect(() => {
    try {
      history.scrollRestoration = "manual";
    } catch {
      /* ignore */
    }
    scrollToLocationHash();
    applyCaseStudyBackHref();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const a = (event.target as HTMLElement | null)?.closest("a");
      if (
        a instanceof HTMLAnchorElement &&
        a.origin === window.location.origin &&
        a.closest(".cs-cases") &&
        a.pathname.includes("/case-studies/")
      ) {
        rememberCaseStudyOrigin(window.location.pathname, a.pathname);
      }
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.origin !== window.location.origin) return;
      const href = a.getAttribute("href");
      if (isCaseStudiesHashHref(href) && href) {
        event.preventDefault();
        const id = hashFromHref(href);
        rememberHash(id);
        const url = new URL(a.href);
        const origin =
          a.classList.contains("de-back")
            ? originForStudy(window.location.pathname)
            : null;
        const destPath = origin || url.pathname;
        const dest = `${destPath}#${id}`;
        const destUrl = new URL(dest, window.location.origin);
        if (
          window.location.pathname === destUrl.pathname &&
          document.getElementById(id)
        ) {
          scrollToLocationHash();
          return;
        }
        router.push(dest);
        return;
      }
      if (!isPlatformHref(href)) return;

      event.preventDefault();
      const onHome =
        window.location.pathname === "/" || window.location.pathname === "";
      if (onHome) {
        scrollToIdWhenReady("platform");
        return;
      }
      rememberHash("platform");
      router.push("/#platform");
      scrollToIdWhenReady("platform");
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", scrollToLocationHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", scrollToLocationHash);
    };
  }, [router]);

  useEffect(() => {
    if (pendingHash() || window.location.hash) {
      scrollToLocationHash();
    }
  }, [pathname]);

  return null;
}
