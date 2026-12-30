import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "manufacturing",
  pill: "MANUFACTURING",
  titleHtml: "Inspect product, equipment, and PPE from the line",
  introTitle: "Inspect product, equipment, and PPE from the line",
  introCopy:
    "Inspect products, monitor equipment, and check worker safety with cameras and audio on the production line. Evaluate models against line speed and plant conditions before deployment.",
  capabilitiesSubtitle:
    "Quality control, maintenance signals, and worker safety, checked against line speed and plant conditions.",
  hero: {
    kind: "image",
    src: "/images/shared/photo-1581091226825-a6a2a5aee158.avif",
    alt: "Smart manufacturing with vision AI",
  },
  capabilities: [
    {
      title: "Quality control",
      copy: "Detect scrap and inconsistent products. Check latency against line speed, and keep dataset versions tied to product changeovers.",
      image: "/images/solutions/manufacturing/quality-control.jpg",
      alt: "Automated quality control on a production line",
    },
    {
      title: "Maintenance signals",
      copy: "Use visual or acoustic change to give maintenance teams earlier signs of equipment problems. Evaluate on the edge hardware on the floor.",
      image: "/images/solutions/manufacturing/maintenance.jpg",
      alt: "Predictive maintenance for manufacturing equipment",
    },
    {
      title: "Worker safety",
      copy: "Detect missing PPE and unsafe postures. Evaluate across camera angles and partial occlusion.",
      image: "/images/solutions/manufacturing/worker-safety.jpg",
      alt: "Worker safety monitoring in manufacturing",
    },
  ],
});
