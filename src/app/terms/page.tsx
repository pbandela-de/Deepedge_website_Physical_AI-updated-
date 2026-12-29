import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/terms_conditions.data";
import "@/content/terms_conditions.css";

export const metadata: Metadata = pageMetadata("terms");

export default function Page() {
  return <WidgetPage data={data} />;
}
