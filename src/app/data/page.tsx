import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/data.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

const SEO = PAGE_SEO["data"];

export const metadata: Metadata = {
  title: { absolute: SEO.title },
  description: SEO.description,
  keywords: [
    "AI data management platform",
    "Computer vision dataset management",
    "AI dataset versioning",
    "image dataset management",
    "video data processing",
    "annotated dataset import",
    "machine learning data management",
  ],
  alternates: { canonical: `${siteUrl()}/data/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/data/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} className="de-platform-page de-data-page" />;
}
