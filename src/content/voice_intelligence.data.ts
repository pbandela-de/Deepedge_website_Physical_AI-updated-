import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "voice-intelligence",
  pill: "VOICE &amp; AUDIO",
  titleHtml: "Speech, intent, and voice models next to the microphone",
  introTitle: "Speech, intent, and voice models next to the microphone",
  introCopy:
    "Build models that understand conversations and voice commands, including recordings with background noise. Run them on the device when a cloud round trip would add delay or raise privacy concerns.",
  capabilitiesSubtitle:
    "Conversation understanding, intent recognition, and edge voice processing, evaluated on noisy recordings and device limits.",
  relatedStudy: {
    href: "/case-studies/smart-baby-monitoring/",
    title: "Smart baby monitoring on Ambarella CV28",
    copy: "Closest published proof: smart baby monitoring on Ambarella CV28, with vision, sound classification, and wake-word detection.",
    image: "/images/case-studies/case-baby-monitoring.png",
    alt: "Sleeping baby in a crib with a blue baby detection box",
  },
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Voice intelligence at the edge",
  },
  capabilities: [
    {
      title: "Conversation understanding",
      copy: "Keep response times low and evaluate on noisy recordings.",
      image: "/images/solutions/voice-intelligence/conversation.jpg",
      alt: "Conversation understanding",
    },
    {
      title: "Intent recognition",
      copy: "Map spoken requests to commands, and evaluate confusion across accents and noise.",
      image: "/images/solutions/voice-intelligence/intent.jpg",
      alt: "Intent recognition",
    },
    {
      title: "Edge voice processing",
      copy: "Package models that fit the memory and speed of the target hardware.",
      image: "/images/solutions/voice-intelligence/edge.jpg",
      alt: "Edge voice processing",
    },
  ],
});
