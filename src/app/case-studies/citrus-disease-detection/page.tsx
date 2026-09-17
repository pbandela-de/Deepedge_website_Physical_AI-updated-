import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/citrusDiseaseDetection.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/citrus-disease-detection"];
const path = "/case-studies/citrus-disease-detection/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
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
