import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/predictive_analytics.data";
import "@/content/device_farm.css";
import "@/content/platform-rhythm.css";
import "@/content/construction_2.css";

const SEO = PAGE_SEO["predictive-analytics"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/predictive-analytics/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/predictive-analytics/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
