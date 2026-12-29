import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/uavPerceptionAi.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/uav-perception-ai", [
  "UAV Perception AI",
  "UAV Perception",
  "AI Perception for UAV",
  "Autonomous Aviation AI",
  "Computer Vision for UAV",
  "UAV Computer Vision",
  "Drone Perception AI",
  "Autonomous Drone AI",
  "Runway Detection AI",
  "Object Tracking AI",
  "Object Re-Identification",
  "GPS Denied Navigation",
  "AI for Autonomous Systems",
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study" />;
}
