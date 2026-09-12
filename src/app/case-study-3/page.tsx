import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/case_study_3.data";
import "@/content/case_study_3.css";

const SEO = PAGE_SEO["case-study-3"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/case-study-3/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/case-study-3/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
