import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "voice-intelligence",
  pill: "AI FOR AUDIO",
  titleHtml: "Voice Intelligence",
  introTitle: "Understand conversations, intent, and voice at the edge",
  introCopy:
    "Understand conversations, intent and voice interactions with DeepEdge Audio AI.",
  capabilitiesSubtitle:
    "Understand conversations, intent, and voice at the edge.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Voice intelligence at the edge",
  },
  capabilities: [
    {
      title: "Conversation Understanding",
      copy: "Understand conversations at the edge with DeepEdge voice intelligence.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Conversation understanding",
    },
    {
      title: "Intent Recognition",
      copy: "Capture intent from voice interactions for faster, more accurate responses.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Intent recognition",
    },
    {
      title: "Edge Voice Processing",
      copy: "Run voice intelligence on-device so conversations stay fast and local.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Edge voice processing",
    },
  ],
});
