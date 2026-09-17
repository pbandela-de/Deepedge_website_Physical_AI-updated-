import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/cornPlantCounting.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/corn-plant-counting-yield-forecasting"];
const path = "/case-studies/corn-plant-counting-yield-forecasting/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "Corn Plant Counting",
    "AI Plant Counting",
    "Automated Plant Counting",
    "Corn Plant Counting AI",
    "Plant Density Estimation",
    "AI in Agriculture",
    "Computer Vision in Agriculture",
    "AI Yield Forecasting",
    "Precision Agriculture AI",
    "Agricultural Computer Vision",
    "Edge AI for Agriculture",
  ],
  alternates: { canonical: `${siteUrl()}${path}` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}${path}`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study" />;
}
