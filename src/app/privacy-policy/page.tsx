import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/privacy_policy.data";
import "@/content/privacy_policy.css";

export const metadata: Metadata = pageMetadata("privacy-policy");

export default function Page() {
  return <WidgetPage data={data} />;
}
