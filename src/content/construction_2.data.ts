import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "construction",
  pill: "CONSTRUCTION",
  titleHtml: "Computer vision for<br>construction safety teams",
  introTitle: "Turn site cameras into safety, progress, and quality signals",
  introCopy:
    "DeepEdge helps construction teams use footage from cameras already on site to detect safety issues, follow progress, and check work quality. Supervisors receive alerts they can review instead of searching through raw video.",
  capabilitiesSubtitle:
    "These workflows use labeled site video to train models for safety, progress, and quality checks, then evaluate them under site conditions before deployment.",
  hero: {
    kind: "video",
    src: "/videos/solutions/construction-hero.mp4",
    poster: "/images/solutions/construction/hero-poster.png",
  },
  capabilities: [
    {
      title: "Safety monitoring",
      copy: "Train detection models on labeled site video to identify missing personal protective equipment, restricted-zone entry, and hazards. Evaluate them under real lighting and weather, then deploy them where the cameras already operate.",
      image: "/images/solutions/construction/safety-monitoring.jpg",
      alt: "Construction workers with predicted hard hat and safety vest detections and worker segmentation",
    },
    {
      title: "Progress tracking",
      copy: "Save site images over time and train models to compare visible progress with planned milestones. Drone and fixed-camera programs can use these results as structured progress updates.",
      image: "/images/solutions/construction/progress-tracking.jpg",
      alt: "Drone view of a building under construction with segmented structure, crane detections, and progress metrics",
    },
    {
      title: "Quality control",
      copy: "Label defects and unfinished work in site images, train models to detect those patterns, and evaluate them on separate areas before using the results in quality checks or punch lists.",
      image: "/images/solutions/construction/quality-control.jpg",
      alt: "Unfinished blockwork and brickwork segmented for construction quality control, with exposed conduit detected",
    },
  ],
});
