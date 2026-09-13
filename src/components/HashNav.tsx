"use client";

import { useLayoutEffect, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  isPlatformHref,
  pendingHash,
  rememberHash,
  scrollToLocationHash,
} from "@/lib/scrollToHash";

/**
 * App Router resets scroll to the top on every route change. HashNav:
 * 1) remembers #platform clicks (header, footer, in-page Back links)
 * 2) snaps to the section in useLayoutEffect before paint when possible
 * 3) keeps correcting until layout is stable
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
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const a = (event.target as HTMLElement | null)?.closest("a");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.origin !== window.location.origin) return;
      const href = a.getAttribute("href");
      if (!isPlatformHref(href)) return;

      event.preventDefault();
      rememberHash("platform");
      const onHome =
        window.location.pathname === "/" || window.location.pathname === "";
      if (onHome && document.getElementById("platform")) {
        scrollToLocationHash();
        return;
      }
      router.push("/#platform");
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
