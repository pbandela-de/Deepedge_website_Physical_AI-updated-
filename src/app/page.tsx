import type { Metadata } from "next";
import WidgetPage from "@/components/WidgetPage";
import HeroSlider from "@/components/HeroSliderClient";
import PartnersStrip from "@/components/PartnersStripClient";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { data } from "@/content/home_aug.data";
import "@/content/home_aug.css";

export const metadata: Metadata = {
  title: "DeepEdge.ai — Edge AI Platform",
  description:
    "DeepEdge.ai — train, deploy, evaluate and scale vision and audio AI on any hardware.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DeepEdge.ai — Edge AI Platform",
    description:
      "DeepEdge.ai — train, deploy, evaluate and scale vision and audio AI on any hardware.",
    url: "/",
    images: [{ url: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png" }],
  },
};

export default function Home() {
  // Arthur hero widget + slider script replaced by the 7-slide HeroSlider;
  // platform section stays first below it, then the partners strip.
  const rest = {
    ...data,
    widgets: data.widgets.slice(1),
    scripts: data.scripts.slice(1),
  };
  return (
    <>
      <HeroSlider />
      <PartnersStrip />
      <WidgetPage data={rest} />
      <ContactSection />
      <Footer />
    </>
  );
}
