import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { servicesEngineering } from "@/content/services.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/services.css";

export const metadata: Metadata = pageMetadata("services");

export default function Page() {
  return <WidgetPage data={servicesEngineering} className="de-platform-page de-svc-left de-svc-align" />;
}
