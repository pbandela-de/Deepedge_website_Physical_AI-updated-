import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/uavPerceptionAi.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/uav-perception-ai"];
const path = "/case-studies/uav-perception-ai/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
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
