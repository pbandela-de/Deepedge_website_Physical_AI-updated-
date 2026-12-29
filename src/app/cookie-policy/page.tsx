import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/cookie_policy.data";
import "@/content/cookie_policy.css";

export const metadata: Metadata = pageMetadata("cookie-policy");

export default function Page() {
  return <WidgetPage data={data} />;
}
