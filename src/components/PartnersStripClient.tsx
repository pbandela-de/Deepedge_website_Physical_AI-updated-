"use client";

import dynamic from "next/dynamic";

// Swiper restructures slide DOM on init (loop clones, breakpoint counts),
// which mismatches SSR HTML and throws hydration #418 on non-desktop
// viewports — so the strip renders client-side only.
const PartnersStrip = dynamic(
  () => import("@/components/PartnersStrip"),
  { ssr: false }
);

export default PartnersStrip;
