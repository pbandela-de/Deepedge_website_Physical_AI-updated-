import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "media-entertainment",
  pill: "MEDIA AND ENTERTAINMENT",
  titleHtml: "Moderate, tag, and find the moments that matter",
  introTitle: "Moderate, tag, and find the moments that matter",
  introCopy:
    "Flag content for moderation, find key moments in event footage, and tag libraries so assets can be searched. Evaluate accuracy and latency before deployment.",
  capabilitiesSubtitle:
    "Content moderation, live sports and events, and video tagging, evaluated before deployment.",
  hero: {
    kind: "image",
    src: "/images/solutions/media-entertainment/hero.avif",
    alt: "Media and entertainment content",
  },
  capabilities: [
    {
      title: "Content moderation",
      copy: "Train on policy categories and evaluate precision and recall before flagged items reach reviewers.",
      image: "/images/solutions/media-entertainment/moderation.jpg",
      alt: "Automated content moderation",
    },
    {
      title: "Live sports and events",
      copy: "Detect sport-specific actions and evaluate against broadcast latency limits.",
      image: "/images/solutions/media-entertainment/sports.jpg",
      alt: "Live sports and event analysis",
    },
    {
      title: "Video tagging",
      copy: "Tag objects, scenes, and actions, reuse labeling templates, and write tags back to the asset system.",
      image: "/images/solutions/media-entertainment/tagging.jpg",
      alt: "Intelligent video tagging",
    },
  ],
});
