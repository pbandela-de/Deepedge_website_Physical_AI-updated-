import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { data } from "@/content/data.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

export const metadata: Metadata = pageMetadata("data", [
  "AI data management platform",
  "Computer vision dataset management",
  "AI dataset versioning",
  "image dataset management",
  "video data processing",
  "annotated dataset import",
  "machine learning data management",
]);

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("data")} />
      <WidgetPage data={data} className="de-platform-page de-data-page" />
    </>
  );
}
