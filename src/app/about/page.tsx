import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/about_us.data";
import "@/content/about_us.css";

const SEO = PAGE_SEO["about"];
const path = "/about/";

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}${path}` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}${path}`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
