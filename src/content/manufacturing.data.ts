import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "manufacturing",
  pill: "MANUFACTURING",
  titleHtml: "Computer vision for<br>production lines",
  introTitle: "Inspect product, equipment, and PPE from line cameras",
  introCopy:
    "Manufacturing lines need models that keep up with takt time, lighting shift, and plant Deploy constraints. DeepEdge supports Physical AI paths for defect detection, equipment condition cues, and PPE checks—from dataset versioning and Label through Train, Evaluate, and Deploy onto edge or plant systems.",
  capabilitiesSubtitle:
    "Line and plant vision paths sized for constrained Deploy targets.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
    alt: "Smart manufacturing with vision AI",
  },
  capabilities: [
    {
      title: "Automated quality control",
      copy: "Build labeled defect datasets from line cameras, Train detectors for scrap and inconsistency classes, and Evaluate latency against line speed before Deploy. Keep Data versions tied to product changeovers so models stay auditable.",
      image: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
      alt: "Automated quality control on a production line",
    },
    {
      title: "Predictive maintenance signals",
      copy: "Combine visual or acoustic inputs with Train/Evaluate discipline so maintenance teams get condition cues earlier. Pair with Device Farm or hardware-aware Evaluate when the Deploy target is a fixed edge node on the floor.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Predictive maintenance for manufacturing equipment",
    },
    {
      title: "Worker safety monitoring",
      copy: "Label PPE and unsafe posture classes on plant footage, Train models that operators can review, and Deploy under site policy—with Evaluate coverage for camera angles and occlusion typical of the floor.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Worker safety monitoring in manufacturing",
    },
  ],
});
