import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/case_study_2.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/case_study_2.css";

export const metadata: Metadata = pageMetadata("case-studies", [
  "Physical AI case studies",
  "computer vision case studies",
  "edge AI case studies",
  "precision agriculture AI",
  "plant counting yield forecasting",
  "citrus disease detection",
  "robotics computer vision",
  "embedded audio AI",
  "UAV perception AI",
]);

export default function Page() {
  return <WidgetPage data={data} className="de-platform-page" />;
}
