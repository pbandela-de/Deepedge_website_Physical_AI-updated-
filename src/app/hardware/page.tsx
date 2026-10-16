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
  keywords: [
    "Edge AI Hardware",
    "Edge AI hardware evaluation",
    "Edge AI hardware benchmarking",
    "AI hardware benchmarking",
    "Edge AI deployment",
    "Edge AI optimization",
    "AI model benchmarking",
    "Edge AI devices",
    "Edge AI hardware solutions",
    "Computer vision hardware requirements",
    "AI inference hardware",
    "Edge AI accelerators",
    "Low-power AI accelerators",
    "NPU acceleration for computer vision",
    "On-device AI inference",
    "Edge inference",
    "Hardware-aware AI",
    "Hardware-aware model optimization",
    "AI model deployment on edge devices",
    "NVIDIA Jetson AI",
    "NVIDIA Jetson benchmarking",
    "NVIDIA Jetson edge AI",
    "Ambarella CVflow",
    "Ambarella CVflow deployment",
    "AI on ARM",
    "Deep learning on ARM",
    "Intel OpenVINO",
    "TensorRT",
    "ONNX",
  ],
  alternates: { canonical: `${siteUrl()}/hardware/` },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: `${siteUrl()}/hardware/`,
    images: [{ url: SEO.ogImage }],
  },
};

export default function Page() {
  return <WidgetPage data={hardwarePage} className="de-platform-page de-svc-left de-svc-align" />;
}
