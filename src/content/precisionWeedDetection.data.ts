import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-1",
  kicker: "Agriculture · Computer vision · Edge deployment",
  title: "Precision weed detection on NVIDIA Jetson",
  intro:
    "Non-selective spraying raised cost and environmental impact. Manual weed identification did not scale. DeepEdge trained custom CNNs to distinguish carrot crops from weeds in tractor-camera RGB images, optimized them for NVIDIA Jetson, and integrated detections with robotic sprayers and weeders.",
  image: "/images/case-studies/case-weed-detection.jpg",
  imageAlt: "Crop rows in a field with green crop detections and magenta weed detections",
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
      copy: "Field images were prepared and annotated on the DeepEdge platform to produce dataset versions ready for training.",
    },
    {
      title: "Custom CNN development",
      copy: "Custom convolutional neural networks were trained to distinguish carrot crops from several weed species under changing field conditions.",
    },
    {
      title: "Edge optimization",
      copy: "Models were quantized and optimized for NVIDIA Jetson inference budgets.",
    },
    {
      title: "Deployment and integration",
      copy: "The deployed model was integrated with robotic sprayer and weeder systems so detections could guide targeted treatment.",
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
    { title: "Data annotation", copy: "Agricultural image annotation and dataset preparation for model training." },
    {
      title: "Custom model development",
      copy: "Custom CNN development for crop and weed identification.",
    },
    { title: "Edge deployment", copy: "Model optimization and deployment on NVIDIA Jetson." },
    {
      title: "Equipment integration",
      copy: "Weed detection outputs integrated with robotic farming equipment.",
    },
  ],
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "The project covered field data, annotation, training, model optimization, and deployment on NVIDIA Jetson.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Describe the crop, weeds, camera setup, and equipment",
  ctaCopy:
    "Describe the crop, weeds, camera setup, and equipment.",
});
