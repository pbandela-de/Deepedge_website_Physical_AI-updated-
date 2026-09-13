import type { Metadata } from "next";
import { PAGE_SEO, siteUrl } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import { data } from "@/content/enterprise_ai_agents.data";
import "@/content/device_farm.css";
import "@/content/platform-rhythm.css";
import "@/content/construction_2.css";

const SEO = PAGE_SEO["enterprise-ai-agents"];

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: `${siteUrl()}/enterprise-ai-agents/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/enterprise-ai-agents/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={data} />;
}
