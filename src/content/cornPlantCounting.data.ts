import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-3",
  kicker: "Agriculture · Plant density · Edge + cloud Deploy",
  title: "Corn plant counting for yield forecasting",
  intro:
    "A computer vision workflow to automate corn plant counting and support yield forecasting across geographies, growth stages, and field conditions—with hybrid edge and cloud Deploy.",
  image: "/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp",
  imageAlt: "Corn plant counting for yield forecasting",
  challenges: [
    "Manual plant counting was slow and hard to standardize at scale.",
    "Counting needed consistency across geographies and growth stages.",
    "High intra-field variation challenged model generalization.",
    "Regional yield variability lacked a repeatable measurement path.",
  ],
  solutions: [
    {
      title: "Data pipeline",
      copy: "Data was imported from cloud storage, processed, curated, and labeled on the DeepEdge platform.",
    },
    {
      title: "Train preparation",
      copy: "Adaptive image resolutions and preprocessing filters prepared agricultural imagery for model development.",
    },
    {
      title: "Validation and QA",
      copy: "Labeling strategy was refined iteratively using platform analytics before promoting dataset versions.",
    },
    {
      title: "Edge + cloud Deploy",
      copy: "Models were deployed using cloud-native and TensorRT pipelines depending on the runtime target.",
    },
    {
      title: "Lifecycle operations",
      copy: "Performance benchmarking and hybrid Deploy kept the path operable after the first release.",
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
    "DeepEdge Platform",
    "Analytics Dashboard",
    "Adaptive Image Resolution",
    "Iterative Dataset QA",
  ],
  capabilities: [
    {
      title: "Computer vision",
      copy: "Automated corn plant counting from agricultural imagery.",
    },
    {
      title: "Data pipeline",
      copy: "Ingestion, processing, curation, and annotation for agricultural Train.",
    },
    {
      title: "Model development",
      copy: "Custom CV development for plant density estimation.",
    },
    {
      title: "Dataset QA",
      copy: "Iterative labeling and dataset quality improvement using analytics.",
    },
    {
      title: "Edge + cloud Deploy",
      copy: "Hybrid Deploy using cloud-native and edge inference pipelines.",
    },
    {
      title: "Lifecycle management",
      copy: "Benchmarking and operations across Data through Deploy.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Data", "Curate", "Label", "Train", "Validate", "Deploy"],
  lifecycleCopy:
    "Agricultural data preparation, Label, Train, validation, and hybrid edge/cloud Deploy for plant density and yield support.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar counting and forecast path?",
  ctaCopy:
    "Discuss dataset QA, Train configs, and hybrid Deploy for agricultural density estimation.",
});
