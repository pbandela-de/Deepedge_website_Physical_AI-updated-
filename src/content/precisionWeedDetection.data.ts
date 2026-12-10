import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-1",
  kicker: "Agriculture · Computer vision · Edge Deploy",
  title: "Precision weed detection in agriculture",
  intro:
    "A computer vision path for autonomous farming: distinguish carrot crops from multiple weed species in field imagery, then Deploy on NVIDIA Jetson for robotic sprayer and weeder integration.",
  image: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  imageAlt: "Precision weed detection in agriculture",
  challenges: [
    "Non-selective pesticide spraying raised cost and environmental impact.",
    "Herbicide overuse increased operating cost without targeting weeds precisely.",
    "Weed competition reduced usable crop yield.",
    "Manual weed identification did not scale with field labor constraints.",
  ],
  solutions: [
    {
      title: "Field data acquisition",
      copy: "Tractor-mounted cameras captured high-resolution RGB images across varied field conditions.",
    },
    {
      title: "Annotation on DeepEdge Label",
      copy: "Field imagery was prepared and annotated on the DeepEdge platform to produce training-ready dataset versions.",
    },
    {
      title: "Custom CNN development",
      copy: "Custom CNNs were trained to distinguish carrot crops from multiple weed species under field variation.",
    },
    {
      title: "Edge optimization",
      copy: "Models were quantized and optimized for NVIDIA Jetson inference budgets.",
    },
    {
      title: "Deploy and integration",
      copy: "The runtime path was deployed and integrated with robotic sprayer and weeder systems.",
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
    "DeepEdge Platform",
    "RGB Tractor-Mounted Camera Pipeline",
  ],
  capabilities: [
    { title: "Computer vision", copy: "Crop and weed identification from agricultural imagery." },
    { title: "Data annotation", copy: "Agricultural image annotation and dataset preparation for Train." },
    {
      title: "Custom model development",
      copy: "Custom CNN development for crop and weed identification.",
    },
    { title: "Edge Deploy", copy: "Model optimization and Deploy on NVIDIA Jetson." },
    {
      title: "Equipment integration",
      copy: "Weed detection outputs integrated with robotic farming equipment.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "Data acquisition, Label, Train, hardware-aware optimization, and Deploy on Jetson for the sprayer/weeder path.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar agriculture CV path?",
  ctaCopy:
    "Discuss dataset work, model development, Jetson optimization, and Deploy integration for precision agriculture.",
});
