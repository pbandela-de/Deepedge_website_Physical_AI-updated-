import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "media-entertainment",
  pill: "MEDIA &amp; ENTERTAINMENT",
  titleHtml: "Computer vision for<br>media workflows",
  introTitle: "Moderate, tag, and analyze video at library and live scale",
  introCopy:
    "Media pipelines need models that keep libraries searchable and live feeds reviewable. DeepEdge supports Physical AI paths for content moderation, event analysis, and video tagging—Data and Label for asset corpora, Train and Evaluate for policy and genre splits, Deploy for studio ingest or edge capture.",
  capabilitiesSubtitle:
    "Library and live-feed vision paths for content and operations teams.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/elementor/thumbs/photo-1611162617213-7d7a39e9b1d7-rs0ts0i2hbprnm81zqwir3fqghpu05uqf0ots495v8.avif",
    alt: "Media and entertainment content",
  },
  capabilities: [
    {
      title: "Content moderation",
      copy: "Label policy classes on image and video assets, Train moderation models against those schemas, and Evaluate precision/recall before Deploy into brand-safety review queues.",
      image: "/wp-content/uploads/elementor/thumbs/photo-1611162617213-7d7a39e9b1d7-rs0ts0i2hbprnm81zqwir3fqghpu05uqf0ots495v8.avif",
      alt: "Automated content moderation",
    },
    {
      title: "Live sports and event analysis",
      copy: "Extract highlight candidates and key moments from live or recorded feeds. Version event datasets, Train detectors for sport-specific actions, and Evaluate under broadcast latency budgets before Deploy.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Live sports and event analysis",
    },
    {
      title: "Video tagging",
      copy: "Tag objects, scenes, and actions so media libraries stay searchable. Reuse Label templates across shows or seasons, Train tagging models on versioned corpora, and Deploy indexing jobs that write back to the asset system.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Intelligent video tagging",
    },
  ],
});
