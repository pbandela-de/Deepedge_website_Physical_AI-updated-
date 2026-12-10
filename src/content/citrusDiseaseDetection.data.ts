import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-4",
  kicker: "Agriculture · Visual inspection · Multi-source Deploy",
  title: "Citrus disease detection from multi-source imagery",
  intro:
    "A visual inspection path for citrus plant health: detect disease and pest symptoms from ATV, handheld, drone, and CCTV imagery, with edge Deploy and offline-friendly sync for remote farms.",
  image: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
  imageAlt: "Citrus disease detection from multi-source imagery",
  challenges: [
    "Manual identification of citrus disease and pest symptoms did not keep pace with field scale.",
    "Large image volumes from ATV-mounted, handheld, and drone cameras were hard to manage.",
    "Automated visual inspection of plants, fruit, and disease signs was missing.",
    "Variable connectivity on remote farms required flexible Deploy options.",
  ],
  solutions: [
    {
      title: "Multi-source ingestion",
      copy: "Data was collected from handheld, SSD, and CCTV sources with offline synchronization and metadata tagging.",
    },
    {
      title: "Annotation with agronomist input",
      copy: "A custom annotation pipeline labeled disease symptoms with agronomist review in the loop.",
    },
    {
      title: "Vision model development",
      copy: "Vision models used augmentation and class balancing, then Deployed on edge hardware.",
    },
    {
      title: "Analytics dashboards",
      copy: "Dashboards tracked growth, disease onset, fruit maturity, and field trends.",
    },
    {
      title: "Offline-oriented Deploy",
      copy: "Secure sync supported limited-connectivity farms; architecture left room for fruit counting, pest detection, and quality grading extensions.",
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
      title: "Computer vision",
      copy: "Visual detection of citrus diseases and pest symptoms.",
    },
    {
      title: "Data pipeline",
      copy: "Ingestion, preparation, and annotation of multi-source agricultural imagery.",
    },
    {
      title: "Custom model development",
      copy: "Vision models with augmentation and class balancing for Train.",
    },
    {
      title: "Edge Deploy",
      copy: "Deploy of vision models on edge hardware.",
    },
    {
      title: "Multi-source vision",
      copy: "Processing imagery from ATV, handheld, drone, and CCTV sources.",
    },
    {
      title: "Agricultural analytics",
      copy: "Dashboards for growth, disease onset, fruit maturity, and field trends.",
    },
    {
      title: "Offline-oriented sync",
      copy: "Synchronization designed for farms with variable connectivity.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Collect", "Process", "Label", "Train", "Deploy", "Monitor"],
  lifecycleCopy:
    "Multi-source field capture into Label and Train, edge Deploy, and monitoring dashboards for crop health.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar crop health inspection path?",
  ctaCopy:
    "Discuss multi-source datasets, Label workflows, edge Deploy, and offline-friendly operations for agriculture.",
});
