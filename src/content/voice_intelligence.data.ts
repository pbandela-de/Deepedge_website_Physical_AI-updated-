import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "voice-intelligence",
  pill: "VOICE &amp; AUDIO",
  titleHtml: "Audio AI for<br>voice at the edge",
  introTitle: "Speech, intent, and on-device voice where latency matters",
  introCopy:
    "Voice products often need inference next to the microphone—not a round trip to the cloud. DeepEdge supports Physical AI audio paths for conversation understanding, intent recognition, and edge voice processing through Label, Train, Evaluate, and Deploy on embedded targets.",
  capabilitiesSubtitle:
    "Voice workloads designed for low-latency and privacy-sensitive Deploy.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Voice intelligence at the edge",
  },
  capabilities: [
    {
      title: "Conversation understanding",
      copy: "Label speech datasets for dialogue context, Train models that keep local response latency in check, and Evaluate on noisy capture conditions before Deploy to assistants or devices.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Conversation understanding",
    },
    {
      title: "Intent recognition",
      copy: "Map voice interactions to intent classes for command and workflow systems. Version Label schemas as commands change, Train classifiers on those versions, and Evaluate confusion across accents and noise profiles.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Intent recognition",
    },
    {
      title: "Edge voice processing",
      copy: "Package Evaluate-approved voice models for on-device Deploy when cloud round-trips break latency or privacy requirements. Use hardware-aware Evaluate so memory and FPS fit the target silicon.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Edge voice processing",
    },
  ],
});
