import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/case_study_2.data";
import "@/content/platform-rhythm.css";
import "@/content/case_study_2.css";

const title = "Physical AI Case Studies | DeepEdge";
const description =
  "Case studies across agriculture, robotics, embedded devices, and aviation—problem constraints, pipelines, stacks, and lifecycle stages from Data through Deploy.";
const ogImage = "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif";
const path = "/case-studies/";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Physical AI case studies",
    "computer vision case studies",
    "edge AI case studies",
    "precision agriculture AI",
    "multispectral imaging",
    "plant counting yield forecasting",
    "citrus disease detection",
    "robotics computer vision",
    "embedded audio AI",
    "UAV perception AI",
  ],
  alternates: { canonical: `${siteUrl()}${path}` },
  openGraph: {
    title,
    description,
    url: `${siteUrl()}${path}`,
    images: [{ url: ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
