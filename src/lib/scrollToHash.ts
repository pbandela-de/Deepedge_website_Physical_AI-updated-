const PENDING_KEY = "de-scroll-hash";
const MAX_WAIT_MS = 8000;
const HEADER_OFFSET = 80;
const MISALIGN_PX = 40;

let stopWatch: (() => void) | null = null;
let watchGen = 0;
let inflightId: string | null = null;
let inflightTimer = 0;

export function rememberHash(id: string) {
  try {
    sessionStorage.setItem(PENDING_KEY, id);
  } catch {
    /* private mode */
  }
  // Same-page: hiding .de-site-body flashes the hero. Only hide while the
  // target is not yet in a ready layout (cross-route).
  const el = findEl(id);
  if (el && layoutReady(el)) return;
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

function findEl(id: string): HTMLElement | null {
  if (id.startsWith("cs-tab-")) {
    return document.querySelector(".c2-cases-section");
  }
  return document.getElementById(id);
}

function targetY(el: HTMLElement) {
  return Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  );
}

function misaligned(el: HTMLElement) {
  return Math.abs(el.getBoundingClientRect().top - HEADER_OFFSET) > MISALIGN_PX;
}

/** Home hero + partners must lay out before hash targets below them are reliable. */
function needsHomeChrome(el: HTMLElement) {
  const path = window.location.pathname;
  if (path !== "/" && path !== "") return false;
  return Boolean(el.closest(".de-site-body"));
}

function homeChromeReady() {
  const agent = document.querySelector(".de-agent-hero");
  const slider = document.querySelector(".de-hero-slider");
  const partners = document.querySelector(".de-partners");
  if (!(partners instanceof HTMLElement) || partners.offsetHeight <= 24) {
    return false;
  }
  // Home stacks Agent (first) + video HeroSlider (second). Wait for every
  // chrome band that is present so #platform offsets stay correct.
  if (agent instanceof HTMLElement && agent.offsetHeight <= 80) return false;
  if (slider instanceof HTMLElement && slider.offsetHeight <= 80) return false;
  return Boolean(agent || slider);
}

function layoutReady(el: HTMLElement) {
  return !needsHomeChrome(el) || homeChromeReady();
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function markUrl(id: string) {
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
}

function beginInflight(id: string, ms: number) {
  inflightId = id;
  window.clearTimeout(inflightTimer);
  inflightTimer = window.setTimeout(() => {
    if (inflightId === id) inflightId = null;
  }, ms);
}

/** One scroll. Disable CSS `scroll-behavior: smooth` so JS behavior is not doubled. */
function scrollOnce(el: HTMLElement, behavior: ScrollBehavior) {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo({ top: targetY(el), behavior });
  if (behavior === "smooth") {
    window.setTimeout(() => {
      html.style.scrollBehavior = prev;
    }, 700);
  } else {
    html.style.scrollBehavior = prev;
  }
}

function reveal() {
  document.documentElement.classList.remove("de-hash-pending");
}

/** Scroll to id. Same-page: one smooth scroll. Cross-route: wait, then one instant settle. */
export function scrollToIdWhenReady(id: string, onSettled?: () => void) {
  const elNow = findEl(id);
  if (elNow && layoutReady(elNow)) {
    stopWatch?.();
    reveal();
    if (!misaligned(elNow)) {
      markUrl(id);
      inflightId = null;
      onSettled?.();
      return;
    }
    if (inflightId === id) return;

    const crossRoute =
      document.documentElement.classList.contains("de-hash-pending") ||
      Boolean(pendingHash());
    const smooth = !reduceMotion() && !crossRoute;
    beginInflight(id, smooth ? 700 : 300);
    scrollOnce(elNow, smooth ? "smooth" : "auto");
    markUrl(id);
    onSettled?.();
    return;
  }

  if (inflightId === id) return;

  stopWatch?.();
  const gen = ++watchGen;
  inflightId = id;
  const started = performance.now();
  let raf = 0;
  let observer: MutationObserver | null = null;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    if (stopWatch === finish) stopWatch = null;
    reveal();
    onSettled?.();
    beginInflight(id, 300);
  };
  stopWatch = finish;

  const settle = (el: HTMLElement) => {
    scrollOnce(el, "auto");
    markUrl(id);
    reveal();
    // One correction only if layout still drifted after the wait.
    window.setTimeout(() => {
      if (gen !== watchGen) return;
      const node = findEl(id);
      if (node && misaligned(node)) scrollOnce(node, "auto");
    }, 160);
    finish();
  };

  const attempt = () => {
    if (finished || gen !== watchGen) return;
    const el = findEl(id);
    if (el && layoutReady(el)) {
      settle(el);
      return;
    }
    if (performance.now() - started > MAX_WAIT_MS) {
      if (el) settle(el);
      else finish();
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
