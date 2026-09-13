import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "media-entertainment",
  pill: "AI FOR MEDIA",
  titleHtml: "Smarter Content",
  introTitle: "Automate Content Moderation and Analysis",
  introCopy:
    "Streamline your media workflows with AI. Automate content tagging, moderate user-generated content at scale, and create engaging highlight reels from live broadcasts in real-time.",
  capabilitiesSubtitle:
    "Manage and monetize your media assets more effectively with our intelligent automation tools.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/elementor/thumbs/photo-1611162617213-7d7a39e9b1d7-rs0ts0i2hbprnm81zqwir3fqghpu05uqf0ots495v8.avif",
    alt: "Media and entertainment content",
  },
  capabilities: [
    {
      title: "Automated Content Moderation",
      copy: "Scan images and videos for inappropriate or unsafe content, ensuring brand safety and compliance at scale.",
      image: "/wp-content/uploads/elementor/thumbs/photo-1611162617213-7d7a39e9b1d7-rs0ts0i2hbprnm81zqwir3fqghpu05uqf0ots495v8.avif",
      alt: "Automated content moderation",
    },
    {
      title: "Live Sports &amp; Event Analysis",
      copy: "Automatically generate highlight clips, track player performance, and analyze key moments from live video feeds.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Live sports and event analysis",
    },
    {
      title: "Intelligent Video Tagging",
      copy: "Make your media library searchable by automatically tagging videos with objects, faces, scenes, and actions.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Intelligent video tagging",
    },
  ],
});
