"use client";

import dynamic from "next/dynamic";
import "./partners-strip.css";

const PartnersStrip = dynamic(() => import("@/components/PartnersStrip"), {
  ssr: false,
});

export default PartnersStrip;
