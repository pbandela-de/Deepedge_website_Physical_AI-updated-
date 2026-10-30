"use client";

import dynamic from "next/dynamic";
import "./hero-slider.css";

// Swiper loop clones + breakpoint DOM changes would mismatch SSR HTML
// (hydration #418) — hero renders client-side only, same as PartnersStrip.
// CSS is imported here so the viewport-height shell is reserved before Swiper loads.
const HeroSlider = dynamic(() => import("@/components/HeroSlider"), {
  ssr: false,
  loading: () => (
    <section className="de-hero-slider" aria-hidden="true" />
  ),
});

export default HeroSlider;
