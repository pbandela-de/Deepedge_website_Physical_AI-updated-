import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-7",
  kicker: "Aviation · Perception · Tracking &amp; re-identification",
  title: "UAV perception when GPS is unreliable",
  intro:
    "The aircraft needed onboard perception for runway localization, airborne and ground hazards, and camera-and-map geo-location. DeepEdge developed runway localization, airborne object detection, satellite-to-scene mapping, tracking, re-identification, and a web application for path review.",
  image: "/images/case-studies/case-uav-perception.png",
  imageAlt: "Aerial runway view with runway and airplane detection boxes",
  challengeLead:
    "Onboard perception was needed when GPS was unreliable.",
  challenges: [
    "Runway detection and localization for autonomous alignment and landing across varied terrain.",
    "Detect airborne threats and ground hazards.",
    "Camera-and-map geo-location for navigation in GPS-denied environments.",
  ],
  solutions: [
    {
      title: "Runway localization",
      copy: "A computer vision model located runways to support autonomous positioning and alignment for landing.",
    },
    {
      title: "Airborne object detection",
      copy: "An object detection model identified airborne objects for perception and collision-avoidance workflows.",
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
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Data", "Annotate", "Train", "Evaluate", "Track", "Deploy"],
  lifecycleCopy:
    "The project covered annotation, training, evaluation, object tracking, and deployment of aviation perception models.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Describe the aircraft, camera inputs, perception tasks, and navigation constraints",
  ctaCopy:
    "Describe the aircraft, camera inputs, perception tasks, and navigation constraints.",
});
