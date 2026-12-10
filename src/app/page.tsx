import type { Metadata } from "next";
import WidgetPage from "@/components/WidgetPage";
import DeepEdgeAgentHero from "@/components/DeepEdgeAgentHero";
import HeroSlider from "@/components/HeroSliderClient";
import PartnersStrip from "@/components/PartnersStripClient";
import PostCarousel from "@/components/PostCarousel";
import { data } from "@/content/home_aug.data";
import { listIndexPosts } from "@/lib/blog";
import "@/content/home_aug.css";
import "@/content/platform-safari.css";

export const metadata: Metadata = {
  title: "DeepEdge.ai — Physical AI Platform",
  description:
    "Physical AI platform for dataset management, annotation, model training, evaluation, and cloud-to-edge deployment for vision, audio, and time-series systems.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DeepEdge.ai — Physical AI Platform",
    description:
      "Physical AI platform for dataset management, annotation, model training, evaluation, and cloud-to-edge deployment for vision, audio, and time-series systems.",
    url: "/",
    images: [{ url: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png" }],
  },
};

export default function Home() {
  // First viewport: experimental DeepEdge Agent prompt hero.
  // Second band: video HeroSlider (migrated Arthur hero still sliced out).
  const rest = {
    ...data,
    widgets: data.widgets.slice(1).filter((html) => !html.includes("de-post-carousel")),
    scripts: data.scripts.slice(1).map((code) =>
      code.includes("querySelectorAll('.de-post-carousel')") ? "" : code
    ),
  };
  const posts = listIndexPosts().map(({ slug, title, description, category, cover }) => ({
    slug,
    title,
    description,
    category,
    cover,
  }));
  return (
    <>
      <DeepEdgeAgentHero />
      <HeroSlider />
      <PartnersStrip />
      <WidgetPage data={rest} />
      <PostCarousel posts={posts} />
    </>
  );
}
