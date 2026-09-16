"use client";

import dynamic from "next/dynamic";

const PartnersStrip = dynamic(() => import("@/components/PartnersStrip"), {
  ssr: false,
});

export default PartnersStrip;
