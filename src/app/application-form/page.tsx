import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import ApplicationFormBridge from "@/components/ApplicationFormBridge";
import { data } from "@/content/application_form.data";
import "@/content/application_form.css";

const SEO = PAGE_SEO["application-form"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/application-form/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/application-form/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return (
    <>
      <WidgetPage data={data} />
      <ApplicationFormBridge />
    </>
  );
}
