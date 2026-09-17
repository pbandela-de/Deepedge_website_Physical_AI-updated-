import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/eyelashExtensionRobotics.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/eyelash-extension-robotics"];
const path = "/case-studies/eyelash-extension-robotics/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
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
