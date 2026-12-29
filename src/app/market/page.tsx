import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { data } from "@/content/market.data";
import "@/content/market.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

export const metadata: Metadata = pageMetadata("market");

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("market")} />
      <WidgetPage data={data} className="de-platform-page" />
    </>
  );
}
