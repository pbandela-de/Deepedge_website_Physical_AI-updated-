import type { Metadata } from "next";
import WidgetPage from "@/components/WidgetPage";
import DeepEdgeAgentHero from "@/components/DeepEdgeAgentHero";
import HeroSlider from "@/components/HeroSlider";
import PartnersStrip from "@/components/PartnersStripClient";
import PostCarousel from "@/components/PostCarousel";
import { data } from "@/content/home_aug.data";
import { listIndexPosts } from "@/lib/blog";
import "@/content/home_aug.css";
import "@/content/platform-safari.css";

const title = "Physical AI Platform for Edge Deployment | DeepEdge.ai";
const description =
  "Build, evaluate, and deploy vision, audio, and time-series models on the hardware you ship. DeepEdge covers data, labeling, training, Device Farm testing, and edge release.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/images/shared/og-logo.png" }],
  },
};

export default function Home() {
  const posts = listIndexPosts().map(({ slug, title, description, category, cover }) => ({ slug, title, description, category, cover }));
  return (
    <>
      <DeepEdgeAgentHero />
      <HeroSlider />
      <PartnersStrip />
      <WidgetPage data={data} />
      <PostCarousel posts={posts} />
    </>
  );
}
