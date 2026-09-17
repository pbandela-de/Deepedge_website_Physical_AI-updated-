import { headers } from "next/headers";
import WidgetPage, { type MigratedPageData } from "@/components/WidgetPage";
import {
  originPathFromReferer,
  rewriteCaseStudyBackWidgets,
} from "@/lib/caseStudyOrigin";

export default async function CaseStudyPage({
  data,
  className,
}: {
  data: MigratedPageData;
  className?: string;
}) {
  const h = await headers();
  const origin = originPathFromReferer(
    h.get("referer"),
    h.get("x-forwarded-host") || h.get("host")
  );
  return (
    <WidgetPage
      data={{ ...data, widgets: rewriteCaseStudyBackWidgets(data.widgets, origin) }}
      className={className}
    />
  );
}
