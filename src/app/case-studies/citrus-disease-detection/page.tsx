import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/citrusDiseaseDetection.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/citrus-disease-detection", [
  "Citrus Disease Detection",
  "AI Citrus Disease Detection",
  "Citrus Disease Detection Using AI",
  "AI in Agriculture",
  "Computer Vision in Agriculture",
  "Agricultural Computer Vision",
  "Crop Disease Detection",
  "Plant Disease Detection AI",
  "AI Crop Monitoring",
  "Precision Agriculture AI",
  "Edge AI for Agriculture",
  "Agricultural Visual Inspection",
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study de-citrus-study" />;
}
