import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "industrial-acoustic-monitoring",
  pill: "INDUSTRIAL AUDIO",
  titleHtml: "Acoustic monitoring<br>for industrial equipment",
  introTitle: "Hear fault cues in machinery before visual failure",
  introCopy:
    "Industrial audio catches bearing wear, irregular impacts, and other anomalies that cameras miss. DeepEdge supports Physical AI paths from acoustic Data and Label through Train, Evaluate, and Deploy on edge nodes near the machine—alongside visual inspection when both modalities matter.",
  capabilitiesSubtitle:
    "Audio paths that complement vision on the factory floor.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Industrial acoustic monitoring",
  },
  capabilities: [
    {
      title: "Predictive maintenance audio",
      copy: "Label acoustic deviations that precede equipment failure, Train anomaly or classification models on those clips, and Evaluate against known failure modes before Deploy into maintenance planning.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Audio-based predictive maintenance",
    },
    {
      title: "Equipment health monitoring",
      copy: "Continuously analyze machinery sound against a normal operating baseline. Version baselines per asset class, Train models that flag drift, and Deploy listening nodes with Evaluate coverage for plant noise floors.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Industrial equipment monitoring",
    },
    {
      title: "Process audio cues",
      copy: "Use audio patterns as additional signals for process quality and line health. Combine with visual Data when needed, then Train and Evaluate multimodal or audio-only paths before Deploy.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Process optimization with audio AI",
    },
  ],
});
