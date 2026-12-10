import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-2",
  kicker: "Agriculture · Multispectral · Field-scale CV",
  title: "Red rice detection from drone imagery",
  intro:
    "A drone-based CV path using RGB and multispectral imagery to detect red rice across fields and surface geotagged field intelligence for operations.",
  image: "/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg",
  imageAlt: "Red rice detection from drone imagery",
  challenges: [
    "Red rice was hard to separate from cultivated rice visually in early growth stages.",
    "Manual detection was labor-heavy and inconsistent at field scale.",
    "Contamination affected seed purity and yield outcomes.",
    "Scaling inspection across large acreage exceeded manual survey capacity.",
  ],
  solutions: [
    {
      title: "Drone capture",
      copy: "DJI Mavic 3M drones captured RGB and multispectral imagery across agricultural fields.",
    },
    {
      title: "Processing and Label handoff",
      copy: "Imagery was processed into orthomosaics (DJI Pilot 2) and prepared for annotation on the DeepEdge platform.",
    },
    {
      title: "Multimodal CNN",
      copy: "A CNN with multimodal fusion used RGB and multispectral inputs to identify red rice.",
    },
    {
      title: "Field visualization",
      copy: "Outputs included geotagged heatmaps, risk scores, and intervention guidance in a web dashboard.",
    },
    {
      title: "Workflow integration",
      copy: "The path was designed to fit existing agricultural FMIS platforms and field workflows.",
    },
  ],
  pipeline: [
    "Drone RGB + Multispectral Imaging",
    "Data Processing",
    "Dataset Annotation",
    "Multimodal CNN",
    "AI Detection",
    "Geotagged Heatmaps",
    "Risk Assessment",
    "Agricultural Workflow Integration",
  ],
  stack: [
    "DJI Mavic 3M",
    "RGB + Multispectral Imaging",
    "DeepEdge Platform",
    "CNN with Multimodal Fusion",
    "DJI Pilot 2",
    "Orthomosaic Processing",
    "Web Dashboard",
    "Geotagged Heatmaps",
  ],
  capabilities: [
    {
      title: "Multispectral computer vision",
      copy: "Analysis of RGB and multispectral agricultural imagery.",
    },
    {
      title: "Multimodal model path",
      copy: "Combining RGB and multispectral inputs for red rice detection.",
    },
    {
      title: "Data annotation",
      copy: "Preparation and annotation of agricultural imagery for Train.",
    },
    {
      title: "Field-scale processing",
      copy: "Processing agricultural imagery across large field areas.",
    },
    {
      title: "Geospatial visualization",
      copy: "Geotagged heatmaps and risk views for field-level decisions.",
    },
    {
      title: "FMIS integration",
      copy: "Fit with existing agricultural information management workflows.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Capture", "Process", "Label", "Train", "Detect", "Visualize"],
  lifecycleCopy:
    "Drone capture and processing into Label and Train, then detection outputs into geospatial visualization for field operations.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar multispectral CV path?",
  ctaCopy:
    "Discuss drone imagery pipelines, multimodal Train, and field visualization for agricultural detection workloads.",
});
