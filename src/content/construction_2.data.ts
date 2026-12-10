import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "construction",
  pill: "CONSTRUCTION",
  titleHtml: "Computer vision for<br>construction sites",
  introTitle: "Turn site cameras into safety, progress, and quality signals",
  introCopy:
    "Construction sites generate continuous video from fixed cameras, mobile devices, and drones. DeepEdge maps that imagery through Data, Label, Train, Evaluate, and Deploy so teams can detect PPE gaps and hazards, compare visual progress to milestones, and flag specification issues before handoff—on edge or cloud targets that fit site connectivity.",
  capabilitiesSubtitle:
    "Vision workloads built as lifecycle paths from site capture to Deploy.",
  hero: {
    kind: "video",
    src: "/videos/construction-hero.mp4",
    poster: "/wp-content/uploads/2026/08/ChatGPT-Image-Aug-5-2026-11_09_05-PM.png",
  },
  capabilities: [
    {
      title: "Safety monitoring",
      copy: "Train detectors for PPE, exclusion zones, and hazard cues on labeled site video. Evaluate on real lighting and weather conditions, then Deploy where cameras already run so supervisors get reviewable alerts instead of raw footage dumps.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Safety monitoring on a construction site",
    },
    {
      title: "Progress tracking",
      copy: "Version imagery over time and train models that compare visual state against planned milestones. Useful for drone and fixed-camera programs that need structured progress signals, not one-off photo reviews.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Construction progress tracking",
    },
    {
      title: "Quality control",
      copy: "Label specification defects and incomplete work from site imagery, Train models that flag those patterns, and Evaluate against hold-out zones before Deploy into QA or punch-list workflows.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Construction quality control",
    },
  ],
});
