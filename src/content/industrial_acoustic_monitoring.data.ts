import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "industrial-acoustic-monitoring",
  pill: "INDUSTRIAL AUDIO",
  titleHtml: "Hear the fault before the machine shows it",
  introTitle: "Hear the fault before the machine shows it",
  introCopy:
    "Detect changes in machinery sound that may indicate a fault before visible damage or downtime. Evaluate audio models against known failures and plant noise before deployment near the equipment.",
  capabilitiesSubtitle:
    "Predictive maintenance audio, equipment health, and process cues, evaluated against plant noise.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Industrial acoustic monitoring",
  },
  capabilities: [
    {
      title: "Predictive maintenance audio",
      copy: "Label sound changes that precede failure and evaluate against known failure modes.",
      image: "/images/solutions/industrial-acoustic-monitoring/maintenance.jpg",
      alt: "Audio-based predictive maintenance",
    },
    {
      title: "Equipment health",
      copy: "Compare live sound with a baseline for each equipment type, against plant noise.",
      image: "/images/solutions/industrial-acoustic-monitoring/equipment.jpg",
      alt: "Industrial equipment monitoring",
    },
    {
      title: "Process cues",
      copy: "Use sound as added information about process quality, alone or with vision.",
      image: "/images/solutions/industrial-acoustic-monitoring/process.jpg",
      alt: "Process optimization with audio AI",
    },
  ],
});
