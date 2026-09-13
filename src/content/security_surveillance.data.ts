import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "security-surveillance",
  pill: "AI FOR SECURITY",
  titleHtml: "Proactive Protection",
  introTitle: "Automate Surveillance and Threat Detection",
  introCopy:
    "Move from reactive to proactive security with our intelligent monitoring solutions. Automatically detect threats, control access, and monitor sensitive areas 24/7 with unparalleled accuracy.",
  capabilitiesSubtitle:
    "Enhance your security posture with AI-driven monitoring that never sleeps.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Security and surveillance monitoring",
  },
  capabilities: [
    {
      title: "Intrusion &amp; Threat Detection",
      copy: "Set up virtual perimeters and receive instant alerts for unauthorized access to restricted zones.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Intrusion and threat detection",
    },
    {
      title: "Secure Access Control",
      copy: "Implement facial recognition and license plate readers to automate and secure access to your facilities.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Secure access control",
    },
    {
      title: "Crowd &amp; Anomaly Detection",
      copy: "Monitor public spaces to analyze crowd flow, detect unusual behavior, and ensure safety during large events.",
      image: "/wp-content/uploads/elementor/thumbs/photo-1517486808906-6ca8b3f04846-rs0tea2ymgwxtczzg1su1afz6vmitpm0db31q8r3e2.avif",
      alt: "Crowd and anomaly detection",
    },
  ],
});
