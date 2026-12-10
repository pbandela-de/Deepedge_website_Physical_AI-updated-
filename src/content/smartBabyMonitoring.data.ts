import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-6",
  kicker: "Smart camera · Vision + audio · Ambarella CV28",
  title: "Smart baby monitoring on embedded hardware",
  intro:
    "An embedded multimodal AI path combining computer vision and audio on Ambarella CV28: baby detection, sound classification, and wake-word detection with quantization and sparsification for real-time inference.",
  image: "/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif",
  imageAlt: "Smart baby monitoring on embedded hardware",
  challenges: [
    "Baby detection and sound classification had to meet product performance targets.",
    "Inference needed to run in real time on embedded hardware.",
    "The target silicon was the resource-constrained Ambarella CV28.",
    "The Deploy architecture needed to stay portable across related device variants.",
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
      copy: "A MobileNetV3-based audio model covered cry, laugh, cough, talking, babbling, and silence.",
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
      title: "Edge Deploy",
      copy: "Inference on low-power embedded hardware.",
    },
    {
      title: "Model optimization",
      copy: "Quantization and sparsification for constrained Deploy.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "Video/audio dataset work through Train, then quantization/sparsification and Deploy on Ambarella CV28.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar embedded multimodal path?",
  ctaCopy:
    "Discuss vision + audio Train, CV28 optimization, and C/C++ Deploy for smart-camera products.",
});
