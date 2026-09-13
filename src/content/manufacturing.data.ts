import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "manufacturing",
  pill: "AI FOR MANUFACTURING",
  titleHtml: "Smart Manufacturing,<br>Powered by Vision AI",
  introTitle: "Enhance safety and efficiency with intelligent production monitoring",
  introCopy:
    "Transform your manufacturing operations with intelligent computer vision solutions. Ensure business continuity, digitize operations, and increase efficiency with automated quality control, predictive maintenance, and real-time monitoring.",
  capabilitiesSubtitle:
    "From quality control to predictive maintenance, our Vision AI platform revolutionizes manufacturing operations.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
    alt: "Smart manufacturing with vision AI",
  },
  capabilities: [
    {
      title: "Automated Quality Control",
      copy: "Detect defects, inconsistencies, and quality issues in real-time during production.",
      image: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
      alt: "Automated quality control on a production line",
    },
    {
      title: "Predictive Maintenance",
      copy: "Monitor equipment condition and predict failures before they occur, minimizing downtime.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Predictive maintenance for manufacturing equipment",
    },
    {
      title: "Worker Safety Monitoring",
      copy: "Ensure worker safety by monitoring PPE compliance and detecting unsafe behaviors.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Worker safety monitoring in manufacturing",
    },
  ],
});
