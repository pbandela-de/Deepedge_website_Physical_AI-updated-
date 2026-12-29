import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/faqSchema";
import { data } from "@/content/deploy.data";
import "@/content/train.css";
import "@/content/deploy.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

export const metadata: Metadata = pageMetadata("deploy");

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd("deploy")} />
      <WidgetPage data={data} className="de-platform-page" />
    </>
  );
}
