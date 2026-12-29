import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "security-surveillance",
  pill: "SECURITY &amp; SURVEILLANCE",
  titleHtml: "Computer vision for<br>security operations teams",
  introTitle: "Watch perimeter, access, and anomaly cues from surveillance video",
  introCopy:
    "DeepEdge helps security teams detect entry into restricted zones, support access checks, and identify unusual crowd activity from surveillance video. Alerts remain linked to the camera and model version so operators can review them.",
  capabilitiesSubtitle:
    "Models are evaluated for night conditions, weather, and busy scenes before alerts reach security operators.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Security and surveillance monitoring",
  },
  capabilities: [
    {
      title: "Intrusion and zone alerts",
      copy: "Define virtual boundaries in labeled video and train models to detect entry into those zones. Evaluate performance at night and in poor weather before deployment, and keep alerts linked to camera IDs and model versions.",
      image: "/images/solutions/security-surveillance/intrusion.jpg",
      alt: "Intrusion and threat detection",
    },
    {
      title: "Access-oriented vision",
      copy: "Use face or license-plate recognition to support facility access where site policy permits it. Keep datasets, labeling rules, and evaluation sets under access control so deployment follows site requirements.",
      image: "/images/solutions/security-surveillance/access.jpg",
      alt: "Secure access control",
    },
    {
      title: "Crowd and anomaly cues",
      copy: "Monitor crowd density and unusual movement in covered venues. Train on representative crowd footage, evaluate false alarms in busy scenes, and send operators alerts they can confirm.",
      image: "/images/solutions/security-surveillance/crowd.jpg",
      alt: "Crowd and anomaly detection",
    },
  ],
});
