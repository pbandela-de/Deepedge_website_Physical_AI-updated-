import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "media-entertainment",
  pill: "MEDIA &amp; ENTERTAINMENT",
  titleHtml: "Computer vision for<br>media operations teams",
  introTitle: "Moderate, tag, and analyze video at library and live scale",
  introCopy:
    "DeepEdge helps media teams flag content for moderation, find important moments in event footage, and tag video libraries so assets can be searched. Models are evaluated for accuracy and latency before deployment.",
  capabilitiesSubtitle:
    "These workflows use labeled image and video datasets to train models for moderation, event analysis, and tagging.",
  hero: {
    kind: "image",
    src: "/images/solutions/media-entertainment/hero.avif",
    alt: "Media and entertainment content",
  },
  capabilities: [
    {
      title: "Content moderation",
      copy: "Label content according to policy categories, train moderation models on those labels, and evaluate precision and recall before sending flagged items to brand-safety reviewers.",
      image: "/images/solutions/media-entertainment/moderation.jpg",
      alt: "Automated content moderation",
    },
    {
      title: "Live sports and event analysis",
      copy: "Find possible highlights and key moments in live or recorded event feeds. Train detectors for actions specific to each sport and evaluate them against broadcast latency limits before deployment.",
      image: "/images/solutions/media-entertainment/sports.jpg",
      alt: "Live sports and event analysis",
    },
    {
      title: "Video tagging",
      copy: "Tag objects, scenes, and actions so media libraries can be searched. Reuse labeling templates across programs or seasons, and write model-generated tags back to the asset management system.",
      image: "/images/solutions/media-entertainment/tagging.jpg",
      alt: "Intelligent video tagging",
    },
  ],
});
