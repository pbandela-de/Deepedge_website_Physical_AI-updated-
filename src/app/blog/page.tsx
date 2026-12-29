import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/blog.data";
import "@/content/blog.css";

export const metadata: Metadata = pageMetadata("blog");

export default function Page() {
  return <WidgetPage data={data} />;
}
