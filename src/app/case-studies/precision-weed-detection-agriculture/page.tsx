import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/precisionWeedDetection.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/precision-weed-detection-agriculture", [
  "AI Weed Detection",
  "Agricultural Weed Detection",
  "Precision Agriculture AI",
  "Computer Vision in Agriculture",
  "AI for Precision Farming",
  "Automated Weed Detection",
  "Edge AI for Agriculture",
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study de-precision-weed-study" />;
}
