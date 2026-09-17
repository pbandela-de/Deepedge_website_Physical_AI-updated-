const PENDING_KEY = "de-scroll-hash";
const MAX_WAIT_MS = 8000;
const HEADER_OFFSET = 80;

let stopWatch: (() => void) | null = null;

export function rememberHash(id: string) {
  try {
    sessionStorage.setItem(PENDING_KEY, id);
  } catch {
    /* private mode */
  }
  document.documentElement.classList.add("de-hash-pending");
}

export function clearPendingHash() {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    /* private mode */
  }
  document.documentElement.classList.remove("de-hash-pending");
}

export function pendingHash(): string {
  try {
    return sessionStorage.getItem(PENDING_KEY) || "";
  } catch {
    return "";
  }
}

function hashId(): string {
  return window.location.hash.replace(/^#/, "");
}

function targetY(el: HTMLElement) {
  return Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  );
}

function snapTo(el: HTMLElement) {
  window.scrollTo({ top: targetY(el), behavior: "auto" });
}

/** Instant-snap to id until layout is stable (fights App Router scroll-to-top). */
export function scrollToIdWhenReady(id: string, onSettled?: () => void) {
  stopWatch?.();
  const started = performance.now();
  let raf = 0;
  let observer: MutationObserver | null = null;
  let finished = false;
  let lastY = -1;
  let stable = 0;
  let foundAt = 0;

  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    stopWatch = null;
    document.documentElement.classList.remove("de-hash-pending");
    onSettled?.();
  };
  stopWatch = finish;

  const attempt = () => {
    if (finished) return;
    const el =
      (id.startsWith("cs-tab-")
        ? (document.querySelector(".c2-cases-section") as HTMLElement | null)
        : null) || document.getElementById(id);
    if (el) {
      if (!foundAt) foundAt = performance.now();
      snapTo(el);
      const y = targetY(el);
      if (Math.abs(y - lastY) < 3) stable += 1;
      else stable = 0;
      lastY = y;
      const held = performance.now() - foundAt;
      if (stable >= 10 && held > 80) {
        if (pendingHash() === id) {
          try {
            sessionStorage.removeItem(PENDING_KEY);
          } catch {
            /* ignore */
          }
        }
        if (window.location.hash !== `#${id}`) {
          history.replaceState(null, "", `#${id}`);
        }
        finish();
        return;
      }
    }
    if (performance.now() - started > MAX_WAIT_MS) {
      finish();
      return;
    }
    raf = requestAnimationFrame(attempt);
  };

  observer = new MutationObserver(() => {
    if (!finished) attempt();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  attempt();
}

export function scrollToLocationHash() {
  const fromUrl = hashId();
  const id = fromUrl || pendingHash();
  if (!id) return;
  scrollToIdWhenReady(id);
}

export function isPlatformHref(href: string | null) {
  if (!href) return false;
  return /#platform\/?$/.test(href) || href.endsWith("#platform");
}

export function isCaseStudiesHashHref(href: string | null) {
  if (!href) return false;
  return /#cs-tab-\d+/.test(href) || /#[\w-]+-case-studies/.test(href);
}

export function hashFromHref(href: string) {
  const match = href.match(/#([^#]+)$/);
  return match?.[1]?.replace(/\/$/, "") || "";
}
