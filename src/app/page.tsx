import type { Metadata } from "next";
import WidgetPage from "@/components/WidgetPage";
import HeroSlider from "@/components/HeroSliderClient";
import PartnersStrip from "@/components/PartnersStripClient";
import PostCarousel from "@/components/PostCarousel";
import { data } from "@/content/home_aug.data";
import { listIndexPosts } from "@/lib/blog";
import "@/content/home_aug.css";
import "@/content/platform-safari.css";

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
      <HeroSlider />
      <PartnersStrip />
      <WidgetPage data={rest} />
      <PostCarousel posts={posts} />
    </>
  );
}
