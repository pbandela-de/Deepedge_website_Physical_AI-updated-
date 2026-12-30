import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-4",
  kicker: "Agriculture · Visual inspection · Multi-source deployment",
  title: "Citrus disease detection from multi-source imagery",
  intro:
    "Manual checks could not keep up with field scale, and remote farms had limited connectivity. DeepEdge built inspection models for citrus disease and pest symptoms from handheld, SSD, CCTV, ATV, and drone imagery, with agronomist review in labeling and edge deployment plus synchronization for offline conditions.",
  image: "/images/case-studies/case-citrus-disease.jpg",
  imageAlt: "Citrus fruit on a tree with green healthy fruit boxes and red disease boxes",
  challenges: [
    "Manual checks could not keep up with field scale.",
    "Image volumes from several camera sources were hard to manage.",
    "Automated visual inspection of plants, fruit, and disease signs was missing.",
    "Variable connectivity on remote farms required deployment options that could work offline.",
  ],
  solutions: [
    {
      title: "Multi-source ingestion",
      copy: "Images were collected from handheld devices, SSD storage, and CCTV cameras, with offline synchronization and metadata tagging.",
    },
    {
      title: "Annotation with agronomist input",
      copy: "A custom annotation pipeline labeled disease symptoms with agronomist review in the loop.",
    },
    {
      title: "Vision model development",
      copy: "Vision models used augmentation and class balancing, then were deployed on edge hardware.",
    },
    {
      title: "Analytics dashboards",
      copy: "Dashboards tracked growth, disease onset, fruit maturity, and field trends.",
    },
    {
      title: "Offline-oriented deployment",
      copy: "Secure synchronization supported farms with limited connectivity, and the design allowed later additions such as fruit counting, pest detection, and quality grading.",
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
      copy: "Vision models trained with augmentation and class balancing.",
    },
    {
      title: "Edge deployment",
      copy: "Deployment of vision models on edge hardware.",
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
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Collect", "Process", "Label", "Train", "Deploy", "Monitor"],
  lifecycleCopy:
    "The project moved from image collection and annotation through training and edge deployment to dashboards for monitoring crop health.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Describe the crops, image sources, symptoms, and connectivity limits",
  ctaCopy:
    "Describe the crops, image sources, symptoms, and connectivity limits.",
});
