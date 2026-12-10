import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "smart-cities",
  pill: "SMART CITIES",
  titleHtml: "Computer vision for<br>urban operations",
  introTitle: "Traffic, public space, and parking from city camera networks",
  introCopy:
    "Municipal and operator camera networks need models that respect bandwidth, latency, and multi-site Deploy. DeepEdge supports Physical AI paths for traffic flow, incident cues, and parking occupancy—Data and Label for city imagery, Train and Evaluate for corridor conditions, Deploy at the edge where cloud-only inference is not viable.",
  capabilitiesSubtitle:
    "Operator-facing vision workloads for roadway and public-space cameras.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000.avif",
    alt: "Urban infrastructure and smart city streets",
  },
  capabilities: [
    {
      title: "Traffic monitoring",
      copy: "Train flow and congestion models on roadway cameras, Evaluate across weather and time-of-day splits, and Deploy counts or alerts into signal and operations workflows without shipping every frame to the cloud.",
      image: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000.avif",
      alt: "Intelligent traffic management",
    },
    {
      title: "Public-space monitoring",
      copy: "Label incident and unusual-activity classes for covered public areas, Train reviewable detectors, and Evaluate false-alarm rates before Deploy into operator consoles.",
      image: "/wp-content/uploads/2026/08/photo-1558618666-fcd25c85cd64.avif",
      alt: "Public safety monitoring",
    },
    {
      title: "Parking occupancy",
      copy: "Estimate available spaces from camera views with dataset versions tied to lot layouts. Train occupancy models, Evaluate on night and occlusion cases, and Deploy guidance or reporting endpoints at the lot edge.",
      image: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000-1.avif",
      alt: "Smart parking management",
    },
  ],
});
