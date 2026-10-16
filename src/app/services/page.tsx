import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { servicesEngineering } from "@/content/services.data";
import "@/content/data.css";
import "@/content/platform-rhythm.css";
import "@/content/platform-pages.css";
import "@/content/services.css";

const SEO = PAGE_SEO["services"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/services/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/services/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={servicesEngineering} className="de-platform-page de-svc-left de-svc-align" />;
}
