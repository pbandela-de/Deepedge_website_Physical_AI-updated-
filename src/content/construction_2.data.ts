import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "construction",
  pill: "CONSTRUCTION",
  titleHtml: "Turn site cameras into safety, progress, and quality signals",
  introTitle: "Turn site cameras into safety, progress, and quality signals",
  introCopy:
    "Use footage from cameras already on site to detect safety issues, follow progress, and check work quality. Supervisors review alerts instead of searching raw video.",
  capabilitiesSubtitle:
    "Safety monitoring, progress tracking, and quality control, evaluated under site conditions before deployment.",
  hero: {
    kind: "video",
    src: "/videos/solutions/construction-hero.mp4",
    poster: "/images/solutions/construction/hero-poster.png",
  },
  capabilities: [
    {
      title: "Safety monitoring",
      copy: "Detect missing PPE, restricted-zone entry, and hazards. Evaluate under real lighting and weather, then deploy where the cameras already operate.",
      image: "/images/solutions/construction/safety-monitoring.jpg",
      alt: "Construction workers with predicted hard hat and safety vest detections and worker segmentation",
    },
    {
      title: "Progress tracking",
      copy: "Compare site images over time with planned milestones, from drone or fixed-camera programs.",
      image: "/images/solutions/construction/progress-tracking.jpg",
      alt: "Drone view of a building under construction with segmented structure, crane detections, and progress metrics",
    },
    {
      title: "Quality control",
      copy: "Detect defects and unfinished work, evaluate on separate areas, and feed quality checks or punch lists.",
      image: "/images/solutions/construction/quality-control.jpg",
      alt: "Unfinished blockwork and brickwork segmented for construction quality control, with exposed conduit detected",
    },
  ],
});
