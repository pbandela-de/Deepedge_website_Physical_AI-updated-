import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { servicesAnnotation } from "@/content/services.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/services.css";

export const metadata: Metadata = pageMetadata("services/data-annotation");

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("services/data-annotation")} />
      <WidgetPage data={servicesAnnotation} className="de-platform-page de-svc-left de-svc-align" />
    </>
  );
}
