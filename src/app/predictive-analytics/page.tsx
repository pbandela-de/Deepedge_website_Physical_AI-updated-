import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/predictive_analytics.data";
import "@/content/device_farm.css";
import "@/content/platform-rhythm.css";
import "@/content/construction_2.css";

export const metadata: Metadata = pageMetadata("predictive-analytics");

export default function Page() {
  return <WidgetPage data={data} />;
}
