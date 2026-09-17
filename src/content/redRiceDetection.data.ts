import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-2",
  kicker: "Agtech · Multispectral Imaging · Field-Scale AI",
  title: "AI-Powered Red Rice Detection",
  intro:
    "DeepEdge developed a drone-based AI solution using RGB and multispectral imagery to detect red rice across agricultural fields and provide field-level intelligence for agricultural operations.",
  image: "/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg",
  imageAlt: "AI-powered red rice detection",
  challenges: [
    "Red rice was visually indistinguishable from cultivated rice during early growth stages.",
    "Manual detection resulted in low accuracy and high labor requirements.",
    "Red rice contamination affected seed purity and overall yield.",
    "Scaling detection across large agricultural areas was operationally difficult.",
  ],
  solutions: [
    {
      title: "Drone Imaging",
      copy: "DJI Mavic 3M drones captured RGB and multispectral imagery across agricultural fields.",
    },
    {
      title: "Data Processing",
      copy: "The captured imagery was processed into orthomosaics using DJI Pilot 2 and prepared for annotation using the DeepEdge platform.",
    },
    {
      title: "AI Model Development",
      copy: "A CNN with multimodal fusion was developed to identify red rice using RGB and multispectral information.",
    },
    {
      title: "Field Visualization",
      copy: "The solution provided geotagged heatmaps, risk scores and intervention guidance through a web dashboard.",
    },
    {
      title: "System Integration",
      copy: "The solution was designed to work with existing agricultural FMIS platforms and workflows.",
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
    "DeepEdge AI Platform",
    "CNN with Multimodal Fusion",
    "DJI Pilot 2",
    "Orthomosaic Processing",
    "Web Dashboard",
    "Geotagged Heatmaps",
  ],
  capabilities: [
    {
      title: "Multispectral Computer Vision",
      copy: "Analysis of RGB and multispectral agricultural imagery.",
    },
    {
      title: "Multimodal AI",
      copy: "Combining RGB and multispectral information for red rice detection.",
    },
    {
      title: "AI Data Annotation",
      copy: "Preparation and annotation of agricultural imagery for model development.",
    },
    {
      title: "Field-Scale AI",
      copy: "Processing and analyzing agricultural imagery across large field areas.",
    },
    {
      title: "Geospatial Visualization",
      copy: "Geotagged heatmaps and risk information for field-level analysis.",
    },
    {
      title: "Agricultural Workflow Integration",
      copy: "Integration with existing agricultural information management workflows.",
    },
  ],
  lifecycleTitle: "From Drone Data to Field Intelligence",
  lifecycle: ["Capture", "Process", "Label", "Train", "Detect", "Visualize"],
  lifecycleCopy:
    "DeepEdge combines drone imagery, dataset development, multimodal AI and field-level visualization to transform agricultural imagery into actionable intelligence.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Precision Agriculture",
  ctaCopy:
    "DeepEdge develops computer vision, multimodal AI and edge-to-cloud solutions for real-world agricultural applications.",
});
