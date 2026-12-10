/**
 * FAQ accordion binding for migrated pages.
 * Singleton window-capture listener (plus document capture fallback) so
 * clicks still toggle when another handler stops propagation before document.
 */

type FaqGlobal = {
  bindCount: number;
  onClick: (event: Event) => void;
  onKeyDown: (event: Event) => void;
  installed: boolean;
};

declare global {
  interface Window {
    __deMigratedFaqs?: FaqGlobal;
  }
}

function closeDeFaqs(section: Element) {
  section.querySelectorAll(".de-faq").forEach((other) => {
    other.classList.remove("open");
    other
      .querySelector(".de-faq-button")
      ?.setAttribute("aria-expanded", "false");
  });
}

function toggleDeFaq(button: HTMLElement) {
  const item = button.closest(".de-faq");
  const section = button.closest(".de-faq-section");
  if (!item || !section) return;

  const wasOpen = item.classList.contains("open");
  closeDeFaqs(section);
  if (!wasOpen) {
    item.classList.add("open");
    button.setAttribute("aria-expanded", "true");
  }
}

function toggleArticleFaq(head: HTMLElement, list: Element) {
  const item = head.closest("article");
  if (!item || !list.contains(item)) return;

  const items = Array.from(list.querySelectorAll("article"));
  const wasOpen = item.classList.contains("open");

  items.forEach((other) => {
    other.classList.remove("open");
    other.querySelector("h3")?.setAttribute("aria-expanded", "false");
  });

  if (!wasOpen) {
    item.classList.add("open");
    head.setAttribute("aria-expanded", "true");
  }
}

function prepareArticleFaqs(root: HTMLElement, listSelector: string) {
  root.querySelectorAll(listSelector).forEach((list) => {
    list.querySelectorAll("article").forEach((item) => {
      const head = item.querySelector("h3");
      if (!(head instanceof HTMLElement)) return;
      head.setAttribute("role", "button");
      head.setAttribute("tabindex", "0");
      if (!head.hasAttribute("aria-expanded")) {
        head.setAttribute(
          "aria-expanded",
          item.classList.contains("open") ? "true" : "false"
        );
      }
    });
  });
}

function eventElement(target: EventTarget | null): Element | null {
  if (target instanceof Element) return target;
  if (target instanceof Text) return target.parentElement;
  return null;
}

let lastHandled = 0;

function onFaqClick(event: Event) {
  // Same click reaches both window and document capture — handle once.
  if (event.timeStamp && event.timeStamp === lastHandled) return;
  const el = eventElement(event.target);
  if (!el) return;

  const faqButton = el.closest(".de-faq-button");
  if (faqButton instanceof HTMLElement) {
    lastHandled = event.timeStamp || Date.now();
    event.preventDefault();
    toggleDeFaq(faqButton);
    return;
  }

  const articleHead = el.closest(".mp-faq article h3, .vf-faq article h3");
  if (articleHead instanceof HTMLElement) {
    const list = articleHead.closest(".mp-faq, .vf-faq");
    if (!list) return;
    lastHandled = event.timeStamp || Date.now();
    toggleArticleFaq(articleHead, list);
  }
}

function onFaqKeyDown(event: Event) {
  const e = event as KeyboardEvent;
  if (e.key !== "Enter" && e.key !== " ") return;
  const el = eventElement(e.target);
  if (!(el instanceof HTMLElement)) return;
  if (!el.matches(".mp-faq article h3, .vf-faq article h3")) return;
  e.preventDefault();
  const list = el.closest(".mp-faq, .vf-faq");
  if (list) toggleArticleFaq(el, list);
}

function detach(g: FaqGlobal) {
  window.removeEventListener("click", g.onClick, true);
  document.removeEventListener("click", g.onClick, true);
  document.removeEventListener("keydown", g.onKeyDown);
}

function attach(g: FaqGlobal) {
  // Window capture — some hosts stop propagation before document.
  window.addEventListener("click", g.onClick, true);
  document.addEventListener("keydown", g.onKeyDown);
  g.installed = true;
}

function ensureGlobal(): FaqGlobal {
  const existing = window.__deMigratedFaqs;
  if (existing) {
    detach(existing);
    existing.onClick = onFaqClick;
    existing.onKeyDown = onFaqKeyDown;
    attach(existing);
    return existing;
  }
  const created: FaqGlobal = {
    bindCount: 0,
    onClick: onFaqClick,
    onKeyDown: onFaqKeyDown,
    installed: false,
  };
  window.__deMigratedFaqs = created;
  attach(created);
  return created;
}

export function initMigratedFaqs(root: HTMLElement): () => void {
  prepareArticleFaqs(root, ".mp-faq");
  prepareArticleFaqs(root, ".vf-faq");

  const g = ensureGlobal();
  g.bindCount += 1;
  root.dataset.deFaqsBound = "1";

  return () => {
    const state = window.__deMigratedFaqs;
    if (!state) {
      delete root.dataset.deFaqsBound;
      return;
    }
    state.bindCount = Math.max(0, state.bindCount - 1);
    // Keep listeners for the session; remounts are common.
    delete root.dataset.deFaqsBound;
  };
}

if (typeof window !== "undefined") {
  ensureGlobal();
}
