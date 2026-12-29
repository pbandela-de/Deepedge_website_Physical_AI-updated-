import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/careers.data";
import "@/content/careers.css";

export const metadata: Metadata = pageMetadata("careers");

export default function Page() {
  return <WidgetPage data={data} />;
}
