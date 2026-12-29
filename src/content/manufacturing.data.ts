import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "manufacturing",
  pill: "MANUFACTURING",
  titleHtml: "Computer vision for<br>manufacturing quality teams",
  introTitle: "Inspect product, equipment, and PPE from line cameras",
  introCopy:
    "DeepEdge helps manufacturing teams inspect products, monitor equipment, and check worker safety using cameras and audio on the production line. Models are evaluated against line speed and plant conditions before deployment.",
  capabilitiesSubtitle:
    "Each workflow connects labeled production data with training, evaluation, and deployment on the hardware used in the plant.",
  hero: {
    kind: "image",
    src: "/images/shared/photo-1581091226825-a6a2a5aee158.avif",
    alt: "Smart manufacturing with vision AI",
  },
  capabilities: [
    {
      title: "Automated quality control",
      copy: "Build labeled defect datasets from line-camera images and train models to detect scrap and inconsistent products. Check latency against line speed before deployment, and keep dataset versions tied to product changeovers.",
      image: "/images/solutions/manufacturing/quality-control.jpg",
      alt: "Automated quality control on a production line",
    },
    {
      title: "Predictive maintenance signals",
      copy: "Use visual or acoustic data to identify changes in equipment condition, giving maintenance teams earlier signs of problems. Evaluate the model on the edge hardware installed on the factory floor.",
      image: "/images/solutions/manufacturing/maintenance.jpg",
      alt: "Predictive maintenance for manufacturing equipment",
    },
    {
      title: "Worker safety monitoring",
      copy: "Label missing protective equipment and unsafe postures in plant video, then train models that operators can review. Evaluate performance across camera angles and cases where workers are partly hidden.",
      image: "/images/solutions/manufacturing/worker-safety.jpg",
      alt: "Worker safety monitoring in manufacturing",
    },
  ],
});
