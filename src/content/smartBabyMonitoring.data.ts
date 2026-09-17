import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-6",
  kicker: "Smart Camera · Consumer AI · Vision + Audio · Edge AI",
  title: "AI-Powered Smart Baby Monitoring",
  intro:
    "DeepEdge developed an embedded AI solution combining computer vision and audio intelligence for smart baby monitoring on low-power edge hardware.",
  image: "/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif",
  imageAlt: "AI-powered smart baby monitoring",
  challenges: [
    "The system required high-performance baby detection and sound classification models.",
    "The AI models needed to operate in real time on embedded hardware.",
    "The target platform was the resource-constrained Ambarella CV28 processor.",
    "The solution required a flexible, device-agnostic deployment architecture.",
  ],
  solutions: [
    {
      title: "Data Preparation",
      copy: "Video and audio datasets were prepared for baby detection, sound classification and wake-word detection.",
    },
    {
      title: "Baby Detection",
      copy: "A YOLOv5s-based computer vision model was developed for baby detection.",
    },
    {
      title: "Sound Classification",
      copy: "A MobileNetV3-based audio classification model was developed for sound classes including cry, laugh, cough, talking, babbling and silence.",
    },
    {
      title: "Wake Word Detection",
      copy: "A MobileNetV3-based model was developed for wake-word detection.",
    },
    {
      title: "Edge AI Optimization",
      copy: "The models were optimized using quantization and sparsification for deployment on the target embedded hardware.",
    },
    {
      title: "Production Pipeline",
      copy: "A complete C/C++ production pipeline was developed for the embedded AI system.",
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
      title: "Computer Vision",
      copy: "Baby detection using an object detection model.",
    },
    {
      title: "Audio AI",
      copy: "Classification of baby-related sounds across multiple sound classes.",
    },
    {
      title: "Wake Word Detection",
      copy: "AI-based wake-word detection for smart monitoring applications.",
    },
    {
      title: "Multimodal AI",
      copy: "Combining vision and audio intelligence in a single embedded AI application.",
    },
    {
      title: "Edge AI",
      copy: "Running AI models on low-power embedded hardware.",
    },
    {
      title: "Model Optimization",
      copy: "Quantization and sparsification for resource-constrained deployment.",
    },
  ],
  lifecycleTitle: "From Data to Embedded AI",
  lifecycle: ["Data", "Label", "Train", "Optimize", "Deploy"],
  lifecycleCopy:
    "DeepEdge combines video and audio data preparation, AI model development, optimization and embedded deployment to build multimodal AI solutions for smart devices.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Smart Devices",
  ctaCopy:
    "DeepEdge develops computer vision, audio AI and edge AI solutions for real-world smart devices and embedded applications.",
});
