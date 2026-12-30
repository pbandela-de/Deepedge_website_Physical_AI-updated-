import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "security-surveillance",
  pill: "SECURITY AND SURVEILLANCE",
  titleHtml: "Perimeter, access, and crowd cues operators can review",
  introTitle: "Perimeter, access, and crowd cues operators can review",
  introCopy:
    "Detect entry into restricted zones, support access checks, and identify unusual crowd activity. Keep alerts linked to the camera and the model version.",
  capabilitiesSubtitle:
    "Intrusion and zone alerts, access-oriented vision, and crowd cues, evaluated for night, weather, and busy scenes.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Security and surveillance monitoring",
  },
  capabilities: [
    {
      title: "Intrusion and zone alerts",
      copy: "Train on virtual boundaries. Evaluate at night and in poor weather.",
      image: "/images/solutions/security-surveillance/intrusion.jpg",
      alt: "Intrusion and threat detection",
    },
    {
      title: "Access-oriented vision",
      copy: "Use face or license-plate recognition where site policy permits it, with datasets and evaluation sets under access control.",
      image: "/images/solutions/security-surveillance/access.jpg",
      alt: "Secure access control",
    },
    {
      title: "Crowd and anomaly cues",
      copy: "Monitor density and unusual movement, and send operators alerts they can confirm.",
      image: "/images/solutions/security-surveillance/crowd.jpg",
      alt: "Crowd and anomaly detection",
    },
  ],
});
