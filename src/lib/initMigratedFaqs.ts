function on(
  el: Element,
  type: string,
  handler: EventListener,
  cleanups: Array<() => void>
) {
  el.addEventListener(type, handler);
  cleanups.push(() => el.removeEventListener(type, handler));
}

function closeDeFaqs(items: Element[]) {
  items.forEach((other) => {
    other.classList.remove("open");
    other
      .querySelector(".de-faq-button")
      ?.setAttribute("aria-expanded", "false");
  });
}

function bindDeFaqs(root: HTMLElement, cleanups: Array<() => void>) {
  root.querySelectorAll(".de-faq-section").forEach((section) => {
    const items = Array.from(section.querySelectorAll(".de-faq"));
    items.forEach((item) => {
      const button = item.querySelector(".de-faq-button");
      if (!(button instanceof HTMLElement)) return;
      on(
        button,
        "click",
        () => {
          const wasOpen = item.classList.contains("open");
          closeDeFaqs(items);
          if (!wasOpen) {
            item.classList.add("open");
            button.setAttribute("aria-expanded", "true");
          }
        },
        cleanups
      );
    });
  });
}

function bindArticleFaqs(
  root: HTMLElement,
  listSelector: string,
  cleanups: Array<() => void>
) {
  root.querySelectorAll(listSelector).forEach((list) => {
    const items = Array.from(list.querySelectorAll("article"));
    items.forEach((item) => {
      const head = item.querySelector("h3");
      if (!(head instanceof HTMLElement)) return;
      head.setAttribute("role", "button");
      head.setAttribute("tabindex", "0");
      head.setAttribute(
        "aria-expanded",
        item.classList.contains("open") ? "true" : "false"
      );

      const toggle = () => {
        const wasOpen = item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          other
            .querySelector("h3")
            ?.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          head.setAttribute("aria-expanded", "true");
        }
      };

      on(head, "click", toggle, cleanups);
      on(
        head,
        "keydown",
        (event) => {
          const e = event as KeyboardEvent;
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          toggle();
        },
        cleanups
      );
    });
  });
}

export function initMigratedFaqs(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
  bindDeFaqs(root, cleanups);
  bindArticleFaqs(root, ".mp-faq", cleanups);
  bindArticleFaqs(root, ".vf-faq", cleanups);
  return () => {
    cleanups.forEach((fn) => fn());
  };
}
