import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/eyelashExtensionRobotics.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

export const metadata: Metadata = pageMetadata("case-studies/eyelash-extension-robotics", [
  "Eyelash Extension Robot",
  "Eyelash Extension Robotics",
  "Computer Vision for Robotics",
  "AI Robotics",
  "Robotic Vision",
  "Computer Vision in Robotics",
  "Reinforcement Learning Robotics",
  "AI Robot Development",
  "Custom Computer Vision",
  "Robotic Automation",
  "AI for Robotics",
]);

export default function Page() {
  return <CaseStudyPage data={data} className="de-platform-page de-weed-study" />;
}
