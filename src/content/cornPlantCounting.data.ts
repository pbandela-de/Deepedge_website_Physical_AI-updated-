import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-3",
  kicker: "Agtech · Plant Density Estimation · Edge + Cloud AI",
  title: "AI Plant Counting for Yield Forecasting",
  intro:
    "DeepEdge developed a computer vision workflow to automate corn plant counting and support yield forecasting across different agricultural environments, growth stages and field conditions.",
  image: "/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp",
  imageAlt: "AI plant counting for yield forecasting",
  challenges: [
    "Manual plant counting was slow, subjective and expensive at scale.",
    "Plant counting was difficult to standardize across different geographies and growth stages.",
    "High intra-field variation challenged model generalization.",
    "There were no tools for regional yield variability forecasting.",
  ],
  solutions: [
    {
      title: "Data Pipeline",
      copy: "Data was imported from cloud storage, processed, curated and labelled using the DeepEdge platform.",
    },
    {
      title: "AI Model Training",
      copy: "Adaptive image resolutions and preprocessing filters were used to prepare agricultural imagery for model development.",
    },
    {
      title: "Validation &amp; QA",
      copy: "The labeling strategy was iteratively refined using the DeepEdge analytics dashboard.",
    },
    {
      title: "Edge + Cloud Deployment",
      copy: "Models were deployed using cloud-native and TensorRT pipelines.",
    },
    {
      title: "Lifecycle Management",
      copy: "The solution incorporated AI lifecycle management with performance benchmarking and hybrid deployment.",
    },
  ],
  pipeline: [
    "Cloud Data",
    "Data Processing",
    "Curation &amp; Annotation",
    "Image Preprocessing",
    "Model Training",
    "Validation &amp; QA",
    "Edge + Cloud Deployment",
    "Plant Counting &amp; Yield Forecasting",
  ],
  stack: [
    "Python",
    "PyTorch",
    "TensorRT",
    "Cloud-Native Deployment",
    "Edge + Cloud Hybrid Deployment",
    "DeepEdge AI Platform",
    "DeepEdge Analytics Dashboard",
    "Adaptive Image Resolution",
    "Iterative Dataset QA",
  ],
  capabilities: [
    {
      title: "Computer Vision",
      copy: "Automated corn plant counting from agricultural imagery.",
    },
    {
      title: "AI Data Pipeline",
      copy: "Data ingestion, processing, curation and annotation for agricultural AI.",
    },
    {
      title: "Model Development",
      copy: "Custom computer vision model development for plant density estimation.",
    },
    {
      title: "Dataset QA",
      copy: "Iterative labeling and dataset quality improvement using analytics.",
    },
    {
      title: "Edge + Cloud AI",
      copy: "Hybrid deployment using cloud-native and edge AI pipelines.",
    },
    {
      title: "AI Lifecycle Management",
      copy: "Performance benchmarking and management across the AI development lifecycle.",
    },
  ],
  lifecycleTitle: "From Agricultural Data to Yield Intelligence",
  lifecycle: ["Data", "Curate", "Label", "Train", "Validate", "Deploy"],
  lifecycleCopy:
    "DeepEdge brings agricultural data preparation, annotation, model development, validation and hybrid deployment together to build AI solutions for plant density estimation and yield forecasting.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Precision Agriculture",
  ctaCopy:
    "DeepEdge develops computer vision and edge AI solutions for real-world agricultural applications.",
});
