import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import CaseStudyPage from "@/components/CaseStudyPage";
import { data } from "@/content/redRiceDetection.data";
import "@/content/case_study_3.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/precisionWeedDetection.css";

const SEO = PAGE_SEO["case-studies/drone-red-rice-detection"];
const path = "/case-studies/drone-red-rice-detection/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "Red Rice Detection",
    "AI Red Rice Detection",
    "Red Rice Detection Using AI",
    "Red Rice Detection Using Multispectral Imaging",
    "Multispectral Imaging in Agriculture",
    "AI in Agriculture",
    "Computer Vision in Agriculture",
    "Precision Agriculture AI",
    "Drone AI for Agriculture",
    "Agricultural Computer Vision",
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
