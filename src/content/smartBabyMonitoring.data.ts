import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-6",
  kicker: "Smart camera · Vision + audio · Ambarella CV28",
  title: "Smart baby monitoring on embedded hardware",
  intro:
    "DeepEdge developed vision and audio models for smart baby monitoring and optimized them for real-time inference on Ambarella CV28 embedded hardware.",
  image: "/images/case-studies/case-baby-monitoring.png",
  imageAlt: "Sleeping baby in a crib with a blue baby detection box",
  challenges: [
    "Baby detection and sound classification had to meet product performance targets.",
    "Inference needed to run in real time on embedded hardware.",
    "The target device was the resource-constrained Ambarella CV28.",
    "The deployment architecture needed to stay portable across related device variants.",
  ],
  solutions: [
    {
      title: "Dataset preparation",
      copy: "Video and audio datasets were prepared for baby detection, sound classification, and wake-word detection.",
    },
    {
      title: "Baby detection",
      copy: "A YOLOv5s-based vision model handled baby detection.",
    },
    {
      title: "Sound classification",
      copy: "MobileNetV3 classified cry, laugh, cough, talking, babbling, and silence.",
    },
    {
      title: "Wake-word detection",
      copy: "A MobileNetV3-based model handled wake-word detection.",
    },
    {
      title: "Edge optimization",
      copy: "Quantization and sparsification prepared models for CV28 budgets.",
    },
    {
      title: "Production pipeline",
      copy: "A C/C++ production pipeline ran the embedded inference path.",
    },
  ],
  pipeline: [
    "Video + Audio Data",
    "Dataset Preparation",
    "AI Model Development",
    "Vision + Audio Models",
    "Model Optimization",
    "Ambarella CV28",
    "Real-Time Inference",
    "Smart Baby Monitoring",
  ],
  stack: [
    "Python",
    "C++",
    "PyTorch",
    "ONNX",
    "OpenCV",
    "Ambarella CV28",
    "YOLOv5s",
    "MobileNetV3",
    "Quantization",
    "Sparsification",
    "Hardware Acceleration Tools",
  ],
  capabilities: [
    {
      title: "Computer vision",
      copy: "Baby detection with an object detection model.",
    },
    {
      title: "Audio AI",
      copy: "Classification of baby-related sound classes.",
    },
    {
      title: "Wake-word detection",
      copy: "Wake-word detection for the monitoring product path.",
    },
    {
      title: "Multimodal AI",
      copy: "Vision and audio models in one embedded application.",
    },
    {
      title: "Edge deployment",
      copy: "Inference on low-power embedded hardware.",
    },
    {
      title: "Model optimization",
      copy: "Quantization and sparsification for deployment on resource-constrained hardware.",
    },
  ],
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "The project covered dataset preparation, training, optimization, and deployment on Ambarella CV28.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Need similar vision and audio models on embedded hardware?",
  ctaCopy:
    "Describe the vision and audio tasks, target hardware, and performance requirements for your embedded device.",
});
