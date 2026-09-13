import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "construction",
  pill: "AI FOR CONSTRUCTION",
  titleHtml: "Smart Construction,<br>Powered by Vision AI",
  introTitle: "Enhance Safety and Efficiency with Intelligent Construction Monitoring",
  introCopy:
    "Transform construction operations with advanced computer vision solutions. Detect hazards, protect workers, and reduce costs with automated safety monitoring, progress tracking, and quality control.",
  capabilitiesSubtitle:
    "Revolutionize construction with intelligent safety monitoring and progress tracking.",
  hero: {
    kind: "video",
    src: "/videos/construction-hero.mp4",
    poster: "/wp-content/uploads/2026/08/ChatGPT-Image-Aug-5-2026-11_09_05-PM.png",
  },
  capabilities: [
    {
      title: "Safety Monitoring",
      copy: "Monitor construction sites for safety compliance, detect hazards, and ensure worker protection with real-time AI analysis.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Safety monitoring on a construction site",
    },
    {
      title: "Progress Tracking",
      copy: "Track construction progress, monitor milestones, and identify delays with automated visual analysis and reporting.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Construction progress tracking",
    },
    {
      title: "Quality Control",
      copy: "Ensure construction quality by detecting defects, verifying specifications, and maintaining standards throughout the project.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Construction quality control",
    },
  ],
});
