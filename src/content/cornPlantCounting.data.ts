import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-3",
  kicker: "Agriculture · Plant density · Edge and cloud deployment",
  title: "Corn plant counting for yield forecasting",
  intro:
    "Manual counting was slow and hard to standardize across geographies and growth stages. DeepEdge automated corn plant counting from agricultural images, with dataset quality checks, model training, and deployment across edge and cloud systems.",
  image: "/images/case-studies/case-corn-counting.jpg",
  imageAlt: "Young corn plants in soil with red corn detection boxes",
  challenges: [
    "Manual plant counting was slow and hard to standardize at scale.",
    "Counting needed consistency across geographies and growth stages.",
    "High intra-field variation challenged model generalization.",
    "Regional yield variability lacked a repeatable measurement path.",
  ],
  solutions: [
    {
      title: "Data pipeline",
      copy: "Data was imported from cloud storage, then processed, curated, and labeled on the DeepEdge platform.",
    },
    {
      title: "Training preparation",
      copy: "Adaptive image resolutions and preprocessing filters prepared the agricultural images for model development.",
    },
    {
      title: "Validation and QA",
      copy: "The labeling approach was refined through repeated review using dataset analytics before dataset versions were approved.",
    },
    {
      title: "Edge and cloud deployment",
      copy: "Models were deployed through cloud-native pipelines or TensorRT pipelines, depending on the target runtime.",
    },
    {
      title: "Lifecycle operations",
      copy: "Performance benchmarking and operation across edge and cloud deployment continued after the first release.",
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
      copy: "Ingestion, processing, curation, and annotation of agricultural images for training.",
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
      title: "Edge and cloud deployment",
      copy: "Deployment through cloud-native and edge inference pipelines.",
    },
    {
      title: "Lifecycle management",
      copy: "Benchmarking and operation from data preparation through deployment.",
    },
  ],
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Data", "Curate", "Label", "Train", "Validate", "Deploy"],
  lifecycleCopy:
    "The project covered data preparation, labeling, training, validation, and deployment on edge and cloud systems.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Describe the crop, imagery, counting requirements, and deployment environment",
  ctaCopy:
    "Describe the crop, imagery, counting requirements, and deployment environment.",
});
