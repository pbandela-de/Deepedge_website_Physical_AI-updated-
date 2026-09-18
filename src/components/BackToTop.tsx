"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "./back-to-top.css";

const SHOW_AFTER_PX = 400;

function scrollY() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

export default function BackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const update = useCallback(() => {
    setVisible(scrollY() > SHOW_AFTER_PX);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [update, pathname]);

  function handleClick() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      className={visible ? "de-back-to-top is-visible" : "de-back-to-top"}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
    >
      <i className="fas fa-chevron-up" aria-hidden="true" />
    </button>
  );
}
