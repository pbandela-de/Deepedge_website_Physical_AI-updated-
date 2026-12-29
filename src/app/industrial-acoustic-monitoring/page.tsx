import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/industrial_acoustic_monitoring.data";
import "@/content/device_farm.css";
import "@/content/platform-rhythm.css";
import "@/content/construction_2.css";

export const metadata: Metadata = pageMetadata("industrial-acoustic-monitoring");

export default function Page() {
  return <WidgetPage data={data} />;
}
