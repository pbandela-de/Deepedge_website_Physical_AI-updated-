import type { Metadata } from "next";
import Inquiries from "./Inquiries";

export const metadata: Metadata = {
  title: "Website inquiries | DeepEdge.ai",
  robots: { index: false, follow: false },
};

export default function InquiriesPage() {
  return <Inquiries />;
}
