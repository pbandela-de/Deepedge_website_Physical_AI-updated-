import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-4",
  kicker: "Agtech · Visual Inspection · Multi-Farm Monitoring",
  title: "AI-Powered Citrus Disease Detection",
  intro:
    "DeepEdge developed an AI-powered visual inspection solution for monitoring citrus plant health and detecting disease and pest symptoms across agricultural environments.",
  image: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
  imageAlt: "AI-powered citrus disease detection",
  challenges: [
    "Timely identification of citrus diseases and pest infestations was difficult to perform manually.",
    "Large-scale image data from ATV-mounted, handheld and drone cameras was difficult to manage.",
    "There were no scalable tools for automated visual inspection of plants, fruits and diseases.",
    "Variable connectivity across remote farms required flexible deployment options.",
  ],
  solutions: [
    {
      title: "Multi-Source Data Ingestion",
      copy: "Data was collected from handheld, SSD and CCTV sources with offline synchronization and metadata tagging.",
    },
    {
      title: "Efficient Annotation",
      copy: "A custom annotation pipeline was developed for labeling disease symptoms with agronomist input.",
    },
    {
      title: "Computer Vision Model Development",
      copy: "Vision models were developed using data augmentation and class balancing and deployed on edge hardware.",
    },
    {
      title: "Analytics &amp; Dashboards",
      copy: "Interactive dashboards were developed to track growth, disease onset, fruit maturity and field trends.",
    },
    {
      title: "Offline-First Deployment",
      copy: "The solution incorporated secure synchronization for agricultural environments with limited connectivity and was designed to support additional applications such as fruit counting, pest detection and quality grading.",
    },
  ],
  pipeline: [
    "ATV / Handheld / Drone / CCTV",
    "Data Ingestion",
    "Dataset Annotation",
    "Model Training",
    "Augmentation &amp; Class Balancing",
    "Edge Deployment",
    "Disease Detection",
    "Analytics Dashboard",
  ],
  stack: [
    "Python",
    "PyTorch",
    "OpenCV",
    "NVIDIA Jetson",
    "Custom Vision Models",
    "Data Augmentation",
    "Class Balancing",
    "ATV / Handheld / Drone / CCTV Integration",
    "Interactive Web Analytics Dashboards",
  ],
  capabilities: [
    {
      title: "Computer Vision",
      copy: "Visual detection of citrus diseases and pest symptoms.",
    },
    {
      title: "AI Data Pipeline",
      copy: "Ingestion, preparation and annotation of agricultural imagery from multiple sources.",
    },
    {
      title: "Custom AI Model Development",
      copy: "Vision model development using augmentation and class-balancing techniques.",
    },
    {
      title: "Edge AI",
      copy: "Deployment of vision models on edge hardware.",
    },
    {
      title: "Multi-Source Vision",
      copy: "Processing imagery from ATV, handheld, drone and CCTV sources.",
    },
    {
      title: "Agricultural Analytics",
      copy: "Visual dashboards for monitoring growth, disease onset, fruit maturity and field trends.",
    },
    {
      title: "Offline-First AI",
      copy: "Data synchronization designed for agricultural environments with variable connectivity.",
    },
  ],
  lifecycleTitle: "From Field Data to Crop Intelligence",
  lifecycle: ["Collect", "Process", "Label", "Train", "Deploy", "Monitor"],
  lifecycleCopy:
    "DeepEdge combines multi-source agricultural data, annotation, computer vision model development, edge deployment and analytics to support AI-powered crop health monitoring.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Precision Agriculture",
  ctaCopy:
    "DeepEdge develops computer vision and edge AI solutions for real-world agricultural applications.",
});
