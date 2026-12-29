import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/about_us.data";
import "@/content/about_us.css";

export const metadata: Metadata = pageMetadata("about");

export default function Page() {
  return <WidgetPage data={data} />;
}
