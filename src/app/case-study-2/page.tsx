import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/case_study_2.data";
import "@/content/platform-rhythm.css";
import "@/content/case_study_2.css";

const SEO = PAGE_SEO["case-study-2"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "computer vision case studies",
    "edge AI case studies",
    "AI weed detection",
    "precision agriculture AI",
    "multispectral imaging",
    "plant counting yield forecasting",
    "citrus disease detection",
    "robotics computer vision",
    "embedded audio AI",
    "UAV perception AI",
  ],
  alternates: { canonical: `${siteUrl()}/case-study-2/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/case-study-2/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
