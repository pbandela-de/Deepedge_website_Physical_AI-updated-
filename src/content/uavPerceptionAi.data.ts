import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-7",
  kicker: "Aviation · Perception · Tracking &amp; re-identification",
  title: "UAV perception for autonomous aviation",
  intro:
    "A computer vision perception stack for autonomous aviation: runway localization, airborne object detection, visual mapping, tracking, and re-identification for GPS-denied operating conditions.",
  image: "/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif",
  imageAlt: "UAV perception for autonomous aviation",
  challengeLead:
    "The aviation system needed onboard perception that could support alignment, hazard awareness, and navigation when GPS was unreliable.",
  challenges: [
    "Runway detection and localization for autonomous alignment and landing across varied terrain.",
    "Real-time detection and classification of airborne threats and ground hazards for obstacle avoidance.",
    "Camera-and-map geo-location for navigation in GPS-denied environments.",
  ],
  solutions: [
    {
      title: "Runway localization",
      copy: "A computer vision model localized runways to support autonomous positioning and landing alignment.",
    },
    {
      title: "Airborne object detection",
      copy: "An object detection model identified airborne objects for perception and avoidance workflows.",
    },
    {
      title: "Satellite-to-scene mapping",
      copy: "Visual mapping matched camera imagery with satellite-based reference information.",
    },
    {
      title: "Tracking and re-identification",
      copy: "Tracking followed detections over time; re-identification recovered objects after temporary loss.",
    },
    {
      title: "Path visualization",
      copy: "A web application visualized aviation paths and location information for review.",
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
    "DeepEdge Label &amp; Train",
    "Aviation Path Visualization Web Application",
  ],
  capabilities: [
    {
      title: "Computer vision",
      copy: "Perception for runway and airborne-object detection.",
    },
    {
      title: "Runway localization",
      copy: "Runway detection and positioning from camera imagery.",
    },
    {
      title: "Object detection",
      copy: "Detection of airborne objects and related visual targets.",
    },
    {
      title: "Visual mapping",
      copy: "Matching camera imagery with satellite-based references.",
    },
    {
      title: "Object tracking",
      copy: "Tracking detections through the visual scene.",
    },
    {
      title: "Re-identification",
      copy: "Recognizing objects when they reappear after temporary loss.",
    },
    {
      title: "GPS-denied support",
      copy: "Vision capabilities that support navigation when GPS is unavailable.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Data", "Annotate", "Train", "Evaluate", "Track", "Deploy"],
  lifecycleCopy:
    "Annotation and Train for perception models, Evaluate for operating conditions, then tracking and Deploy for the aviation stack.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar autonomous perception path?",
  ctaCopy:
    "Discuss runway/object models, tracking, and Deploy constraints for autonomous aviation and UAV perception.",
});
