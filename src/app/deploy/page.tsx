import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/deploy.data";
import "@/content/train.css";
import "@/content/deploy.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";

const SEO = PAGE_SEO["deploy"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/deploy/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/deploy/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} className="de-platform-page" />;
}
