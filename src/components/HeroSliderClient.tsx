"use client";

import dynamic from "next/dynamic";

// Swiper loop clones + breakpoint DOM changes would mismatch SSR HTML
// (hydration #418) — hero renders client-side only, same as PartnersStrip.
const HeroSlider = dynamic(() => import("@/components/HeroSlider"), {
  ssr: false,
});

export default HeroSlider;
