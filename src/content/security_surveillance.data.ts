import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "security-surveillance",
  pill: "SECURITY &amp; SURVEILLANCE",
  titleHtml: "Computer vision for<br>security operations",
  introTitle: "Perimeter, access, and anomaly cues from surveillance video",
  introCopy:
    "Security teams need detection paths that operators can trust across multi-camera sites. DeepEdge supports Physical AI for intrusion zones, access-oriented vision, and crowd or anomaly cues—Label and Train on facility footage, Evaluate for camera coverage gaps, and Deploy on edge devices when continuous cloud upload is not an option.",
  capabilitiesSubtitle:
    "Multi-camera detection paths built for reviewable operator workflows.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Security and surveillance monitoring",
  },
  capabilities: [
    {
      title: "Intrusion and zone alerts",
      copy: "Define virtual perimeters in labeled video, Train entry detectors for those zones, and Evaluate night and weather performance before Deploy. Alerts stay tied to camera IDs and model versions for audit.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Intrusion and threat detection",
    },
    {
      title: "Access-oriented vision",
      copy: "Support facility access workflows with face or plate recognition where policy allows. Keep Data versions, Label schemas, and Evaluate sets under access control so Deploy stays aligned with site rules.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Secure access control",
    },
    {
      title: "Crowd and anomaly cues",
      copy: "Monitor density and unusual motion in covered venues. Train on representative crowd footage, Evaluate false positives under busy scenes, and Deploy cues that operators can confirm—not black-box alarms.",
      image: "/wp-content/uploads/elementor/thumbs/photo-1517486808906-6ca8b3f04846-rs0tea2ymgwxtczzg1su1afz6vmitpm0db31q8r3e2.avif",
      alt: "Crowd and anomaly detection",
    },
  ],
});
