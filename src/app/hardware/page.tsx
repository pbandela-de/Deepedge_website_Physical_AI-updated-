import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { hardwarePage } from "@/content/hardware.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/services.css";

const SEO = PAGE_SEO["hardware"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/hardware/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/hardware/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={hardwarePage} className="de-platform-page" />;
}
