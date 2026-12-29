import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/cornPlantCounting.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/corn-plant-counting-yield-forecasting", [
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
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study de-corn-study" />;
}
