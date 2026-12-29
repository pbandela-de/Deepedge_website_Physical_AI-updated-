import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PricingPage from "@/components/PricingPage";
import "@/content/pricing.css";

export const metadata: Metadata = pageMetadata("pricing");

export default function Page() {
  return <PricingPage />;
}
