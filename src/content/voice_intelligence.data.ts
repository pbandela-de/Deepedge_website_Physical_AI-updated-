import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "voice-intelligence",
  pill: "VOICE &amp; AUDIO",
  titleHtml: "On-device voice models for<br>product and device teams",
  introTitle: "Run speech, intent, and voice models next to the microphone",
  introCopy:
    "DeepEdge helps product teams build models that understand conversations and voice commands, including recordings with background noise. Voice models can run on the device when sending audio to the cloud would add delay or raise privacy concerns.",
  capabilitiesSubtitle:
    "Speech datasets are labeled and models are evaluated under noisy conditions and against the memory and latency limits of the target device.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Voice intelligence at the edge",
  },
  capabilities: [
    {
      title: "Conversation understanding",
      copy: "Label speech datasets for dialogue context and train models that keep response times low. Evaluate them on recordings with background noise before deployment in assistants or devices.",
      image: "/images/solutions/voice-intelligence/conversation.jpg",
      alt: "Conversation understanding",
    },
    {
      title: "Intent recognition",
      copy: "Map spoken requests to intent categories for commands and workflows. Update labeling rules as commands change, and evaluate confusion across accents and noise conditions.",
      image: "/images/solutions/voice-intelligence/intent.jpg",
      alt: "Intent recognition",
    },
    {
      title: "Edge voice processing",
      copy: "Package evaluated voice models to run on the device when a round trip to the cloud would be too slow or conflict with privacy requirements. Check that memory use and speed fit the target hardware.",
      image: "/images/solutions/voice-intelligence/edge.jpg",
      alt: "Edge voice processing",
    },
  ],
});
