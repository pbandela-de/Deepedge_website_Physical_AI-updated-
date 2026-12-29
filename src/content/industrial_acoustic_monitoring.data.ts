import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "industrial-acoustic-monitoring",
  pill: "INDUSTRIAL AUDIO",
  titleHtml: "Machine-sound monitoring for<br>industrial maintenance teams",
  introTitle: "Hear fault cues in machinery before visual failure",
  introCopy:
    "DeepEdge helps maintenance teams detect changes in machinery sound that may indicate a fault before visible damage or downtime. Audio models are evaluated against known failures and plant noise before deployment near the equipment.",
  capabilitiesSubtitle:
    "Acoustic monitoring can add information that visual inspection misses, using labeled recordings of normal operation and equipment faults.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Industrial acoustic monitoring",
  },
  capabilities: [
    {
      title: "Predictive maintenance audio",
      copy: "Label changes in sound that occur before equipment failure, and train anomaly-detection or classification models on those recordings. Evaluate them against known failure modes before using the results in maintenance planning.",
      image: "/images/solutions/industrial-acoustic-monitoring/maintenance.jpg",
      alt: "Audio-based predictive maintenance",
    },
    {
      title: "Equipment health monitoring",
      copy: "Compare machinery sound with a baseline recorded during normal operation. Keep baselines for each equipment type, train models to flag changes, and evaluate them against background noise in the plant.",
      image: "/images/solutions/industrial-acoustic-monitoring/equipment.jpg",
      alt: "Industrial equipment monitoring",
    },
    {
      title: "Process audio cues",
      copy: "Use sound patterns as additional information about process quality and production-line condition. Combine audio with visual data when useful, and evaluate the model before deployment.",
      image: "/images/solutions/industrial-acoustic-monitoring/process.jpg",
      alt: "Process optimization with audio AI",
    },
  ],
});
