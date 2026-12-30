import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DeepEdgeAgentPage from "@/components/DeepEdgeAgentPage";
import "@/content/device_farm.css";
import "@/content/platform-rhythm.css";
import "@/content/construction_2.css";

export const metadata: Metadata = pageMetadata("agent");

export default function Page() {
  return <DeepEdgeAgentPage />;
}
