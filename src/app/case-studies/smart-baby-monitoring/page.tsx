import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/smartBabyMonitoring.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/smart-baby-monitoring", [
  "AI Baby Monitoring",
  "Smart Baby Monitoring AI",
  "AI Baby Detection",
  "Baby Detection AI",
  "Computer Vision Baby Monitoring",
  "Audio AI",
  "Sound Classification AI",
  "Wake Word Detection",
  "Edge AI for Smart Cameras",
  "Embedded AI",
  "AI for Smart Devices",
  "Multimodal AI",
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study" />;
}
