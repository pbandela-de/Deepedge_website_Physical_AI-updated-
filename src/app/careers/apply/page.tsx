import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WidgetPage from "@/components/WidgetPage";
import ApplicationFormBridge from "@/components/ApplicationFormBridge";
import { data } from "@/content/application_form.data";
import "@/content/application_form.css";

export const metadata: Metadata = pageMetadata("careers/apply");

export default function Page() {
  return (
    <>
      <WidgetPage data={data} />
      <ApplicationFormBridge />
    </>
  );
}
