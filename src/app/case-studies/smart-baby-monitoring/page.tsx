import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/smartBabyMonitoring.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/smart-baby-monitoring"];
const path = "/case-studies/smart-baby-monitoring/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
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
