import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "industrial-acoustic-monitoring",
  pill: "AI FOR AUDIO",
  titleHtml: "Smart Industrial Acoustics",
  introTitle:
    "Enable Predictive Maintenance and Industrial Automation with Audio Intelligence",
  introCopy:
    "Transform industrial operations with intelligent audio analysis for predictive maintenance, equipment monitoring, and process optimization. Analyze machinery sounds, detect anomalies, and prevent failures with advanced Audio AI technology.",
  capabilitiesSubtitle:
    "Revolutionize industrial operations with intelligent audio-based predictive maintenance.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Industrial acoustic monitoring",
  },
  capabilities: [
    {
      title: "Predictive Maintenance",
      copy: "Analyze machinery sounds to predict equipment failures and schedule maintenance proactively.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Audio-based predictive maintenance",
    },
    {
      title: "Equipment Monitoring",
      copy: "Monitor industrial equipment health through continuous audio analysis and vibration detection.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Industrial equipment monitoring",
    },
    {
      title: "Process Optimization",
      copy: "Optimize manufacturing processes by analyzing audio patterns and identifying inefficiencies.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Process optimization with audio AI",
    },
  ],
});
