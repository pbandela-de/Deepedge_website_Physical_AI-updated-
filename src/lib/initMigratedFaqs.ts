/**
 * FAQ accordion binding for migrated pages.
 * Singleton window-capture listener so clicks still toggle when another
 * handler stops propagation before document.
 */

type FaqGlobal = {
  onClick: (event: Event) => void;
  onKeyDown: (event: Event) => void;
};

declare global {
  interface Window {
    __deMigratedFaqs?: FaqGlobal;
  }
}

const ARTICLE_FAQS = ".mp-faq, .vf-faq";
const ARTICLE_FAQ_HEADS = ".mp-faq article h3, .vf-faq article h3";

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

function prepareArticleFaqs(root: HTMLElement) {
  root.querySelectorAll(ARTICLE_FAQS).forEach((list) => {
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

function onFaqClick(event: Event) {
  const el = eventElement(event.target);
  if (!el) return;

  const faqButton = el.closest(".de-faq-button");
  if (faqButton instanceof HTMLElement) {
    event.preventDefault();
    toggleDeFaq(faqButton);
    return;
  }

  const articleHead = el.closest(ARTICLE_FAQ_HEADS);
  if (articleHead instanceof HTMLElement) {
    const list = articleHead.closest(ARTICLE_FAQS);
    if (!list) return;
    toggleArticleFaq(articleHead, list);
  }
}

function onFaqKeyDown(event: Event) {
  const e = event as KeyboardEvent;
  if (e.key !== "Enter" && e.key !== " ") return;
  const el = eventElement(e.target);
  if (!(el instanceof HTMLElement)) return;
  if (!el.matches(ARTICLE_FAQ_HEADS)) return;
  e.preventDefault();
  const list = el.closest(ARTICLE_FAQS);
  if (list) toggleArticleFaq(el, list);
}

function ensureGlobal() {
  // Replace any listener left by an earlier copy of this module (e.g. HMR).
  const existing = window.__deMigratedFaqs;
  if (existing) {
    window.removeEventListener("click", existing.onClick, true);
    document.removeEventListener("keydown", existing.onKeyDown);
  }
  window.__deMigratedFaqs = { onClick: onFaqClick, onKeyDown: onFaqKeyDown };
  window.addEventListener("click", onFaqClick, true);
  document.addEventListener("keydown", onFaqKeyDown);
}

export function initMigratedFaqs(root: HTMLElement): () => void {
  prepareArticleFaqs(root);
  ensureGlobal();
  root.dataset.deFaqsBound = "1";

  // Listeners stay for the session; remounts are common.
  return () => {
    delete root.dataset.deFaqsBound;
  };
}

if (typeof window !== "undefined") {
  ensureGlobal();
}
