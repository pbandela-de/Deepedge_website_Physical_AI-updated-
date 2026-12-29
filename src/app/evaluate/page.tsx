import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { data } from "@/content/evaluate.data";
import "@/content/evaluate.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

export const metadata: Metadata = pageMetadata("evaluate");

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("evaluate")} />
      <WidgetPage data={data} className="de-platform-page" />
    </>
  );
}
