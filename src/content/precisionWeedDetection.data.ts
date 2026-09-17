import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-1",
  kicker: "Agtech · Precision Farming · Edge AI",
  title: "Precision Weed Detection in Agriculture",
  intro:
    "DeepEdge developed a computer vision solution for autonomous farming applications, enabling agricultural equipment to identify crops and multiple weed species from field imagery.",
  image: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  imageAlt: "Precision weed detection in agriculture",
  challenges: [
    "Non-selective pesticide spraying was expensive and environmentally harmful.",
    "Excessive herbicide usage increased operational costs.",
    "Weed competition reduced crop yields.",
    "Manual weed identification required significant labor.",
  ],
  solutions: [
    {
      title: "Smart Data Acquisition",
      copy: "Tractor-mounted cameras captured high-resolution RGB images across varied agricultural field conditions.",
    },
    {
      title: "Efficient Data Annotation",
      copy: "The captured field imagery was prepared and annotated using the DeepEdge platform to create training data for the computer vision models.",
    },
    {
      title: "Custom Computer Vision Model",
      copy: "Custom CNN models were developed to distinguish carrot crops from multiple weed species.",
    },
    {
      title: "Edge AI Optimization",
      copy: "The models were quantized and optimized for deployment on NVIDIA Jetson hardware.",
    },
    {
      title: "Deployment &amp; Integration",
      copy: "The solution was deployed using the DeepEdge runtime and integrated with robotic sprayer and weeder systems.",
    },
  ],
  pipeline: [
    "Tractor-Mounted RGB Camera",
    "Data Collection",
    "Dataset Annotation",
    "Custom CNN Model",
    "Model Optimization",
    "NVIDIA Jetson",
    "Weed Detection",
    "Robotic Sprayer / Weeder",
  ],
  stack: [
    "Python",
    "PyTorch",
    "OpenCV",
    "NVIDIA Jetson",
    "TensorRT",
    "Custom CNN",
    "DeepEdge AI Platform",
    "RGB Tractor-Mounted Camera Pipeline",
  ],
  capabilities: [
    { title: "Computer Vision", copy: "Crop and weed identification from agricultural imagery." },
    { title: "AI Data Annotation", copy: "Agricultural image annotation and dataset preparation." },
    {
      title: "Custom AI Model Development",
      copy: "Custom CNN development for crop and weed identification.",
    },
    { title: "Edge AI", copy: "Model optimization and deployment on NVIDIA Jetson." },
    {
      title: "Autonomous Agriculture",
      copy: "Integration of AI-based weed detection with robotic farming equipment.",
    },
  ],
  lifecycleTitle: "From Data to Deployment",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "DeepEdge brings data preparation, annotation, custom model development, optimization and deployment together to build AI solutions for real-world agricultural applications.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Precision Agriculture",
  ctaCopy:
    "DeepEdge develops computer vision and edge AI solutions for real-world agricultural applications.",
});
