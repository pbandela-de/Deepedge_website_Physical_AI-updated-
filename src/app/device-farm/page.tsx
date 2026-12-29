import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { data } from "@/content/device_farm.data";
import "@/content/device_farm.css";
import "@/content/train.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

export const metadata: Metadata = pageMetadata("device-farm");

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("device-farm")} />
      <WidgetPage data={data} className="de-platform-page" />
    </>
  );
}
