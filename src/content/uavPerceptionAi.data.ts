import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-7",
  kicker: "UAV / Aviation · Computer Vision · Tracking &amp; Re-Identification",
  title: "AI Perception for Autonomous Aviation",
  intro:
    "DeepEdge developed a computer vision perception stack for autonomous aviation, combining runway localization, airborne object detection, mapping, tracking and re-identification for GPS-denied environments.",
  image: "/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif",
  imageAlt: "AI perception for autonomous aviation",
  challengeLead:
    "The autonomous aviation system required AI perception capabilities for operating in challenging environments.",
  challenges: [
    "Runway detection and localization for autonomous alignment and landing across diverse terrain.",
    "Real-time detection and classification of airborne threats and ground hazards for obstacle avoidance.",
    "Autonomous navigation using camera imagery and onboard maps for geo-location in GPS-denied environments.",
  ],
  solutions: [
    {
      title: "Runway Localization",
      copy: "Developed a computer vision model for runway localization to support autonomous runway positioning and landing.",
    },
    {
      title: "Airborne Object Detection",
      copy: "Developed an object detection model for identifying airborne objects and supporting autonomous perception.",
    },
    {
      title: "Satellite-to-Real-World Mapping",
      copy: "Developed a visual mapping approach to match real-world camera imagery with satellite-based information.",
    },
    {
      title: "Tracking &amp; Re-Identification",
      copy: "Implemented tracking to follow detected objects and re-identification to recognize objects when they reappear.",
    },
    {
      title: "Aviation Path Visualization",
      copy: "Developed a web application for visualizing aviation paths and location information.",
    },
  ],
  pipeline: [
    "Camera Imagery",
    "Runway Localization",
    "Airborne Object Detection",
    "Visual Mapping",
    "Object Tracking",
    "Re-Identification",
    "Location &amp; Path Visualization",
  ],
  stack: [
    "Python",
    "PyTorch",
    "OpenCV",
    "DeepLab V3+",
    "YOLO11",
    "ResNet 50",
    "Custom Computer Vision Models",
    "Object Tracking",
    "Re-Identification",
    "DeepEdge Annotation &amp; Training Platform",
    "Aviation Path Visualization Web Application",
  ],
  capabilities: [
    {
      title: "Computer Vision",
      copy: "Visual perception for runway and airborne-object detection.",
    },
    {
      title: "Runway Localization",
      copy: "AI-based runway detection and positioning.",
    },
    {
      title: "Object Detection",
      copy: "Detection of airborne objects and relevant visual targets.",
    },
    {
      title: "Visual Mapping",
      copy: "Matching camera imagery with satellite-based information.",
    },
    {
      title: "Object Tracking",
      copy: "Tracking detected objects through the visual scene.",
    },
    {
      title: "Re-Identification",
      copy: "Recognizing objects when they reappear within the monitored environment.",
    },
    {
      title: "Autonomous Navigation",
      copy: "Computer vision capabilities supporting navigation in GPS-denied environments.",
    },
  ],
  lifecycleTitle: "From Perception to Autonomous Navigation",
  lifecycle: ["Data", "Annotate", "Train", "Evaluate", "Track", "Deploy"],
  lifecycleCopy:
    "DeepEdge combines computer vision models, tracking and re-identification to develop perception systems for autonomous aviation applications.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Autonomous Systems",
  ctaCopy:
    "DeepEdge develops computer vision and edge AI solutions for autonomous machines, aviation and other real-world applications.",
});
