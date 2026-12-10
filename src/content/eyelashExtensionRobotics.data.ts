import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-5",
  kicker: "Robotics · Multi-model CV · Reinforcement learning",
  title: "Computer vision for eyelash extension robotics",
  intro:
    "A multi-model computer vision and reinforcement learning system for an automated eyelash extension robot: stereo perception, chained vision predictions, and Actor-Critic control for prong positioning.",
  image: "/wp-content/uploads/2026/07/16964.jpg",
  imageAlt: "Computer vision for eyelash extension robotics",
  challenges: [
    "The application required multiple supervised vision models working together.",
    "Real-time visual perception had to meet precision requirements for robotic contact.",
    "The vision pipeline was multi-step and chained across detection tasks.",
    "Robotic positioning needed reinforcement-learning-based control, not open-loop motion alone.",
  ],
  solutions: [
    {
      title: "Supervised vision models",
      copy: "Models covered eyelid detection, IsoTarget, IsoLash, stereo matching, tip detection, glue detection, and related vision tasks.",
    },
    {
      title: "Chained vision pipeline",
      copy: "Raw images flowed through a sequence of model predictions into control inputs.",
    },
    {
      title: "Stereo vision",
      copy: "A dual-camera setup combined camera A and camera B predictions for stereo matching and IsoLash processing.",
    },
    {
      title: "Reinforcement learning control",
      copy: "An Actor-Critic policy-gradient approach controlled robotic prong positioning.",
    },
    {
      title: "Reward design",
      copy: "Rewards used isolation value thresholds and collision avoidance criteria.",
    },
  ],
  pipeline: [
    "Dual-Camera Input",
    "Image Processing",
    "Vision Models",
    "Stereo Matching",
    "Object / Feature Detection",
    "Reinforcement Learning",
    "Robotic Positioning",
  ],
  stack: [
    "Python",
    "PyTorch",
    "OpenCV",
    "Custom CNN Models",
    "Keypoint Detection",
    "Stereo Dual-Camera Vision",
    "Actor-Critic Reinforcement Learning",
    "Policy-Gradient RL",
    "DeepEdge Label &amp; Train",
  ],
  capabilities: [
    {
      title: "Computer vision",
      copy: "Perception for eyelid, eyelash, tip, and glue detection.",
    },
    {
      title: "Multi-model pipeline",
      copy: "Multiple supervised models coordinated across the robotic vision path.",
    },
    {
      title: "Stereo vision",
      copy: "Dual-camera processing and prediction fusion.",
    },
    {
      title: "Keypoint detection",
      copy: "Feature detection for precise robotic operations.",
    },
    {
      title: "Reinforcement learning",
      copy: "Actor-Critic policy-gradient control for positioning.",
    },
    {
      title: "Perception-to-control",
      copy: "Integration of vision outputs with robotic control.",
    },
  ],
  lifecycleTitle: "Lifecycle used on this engagement",
  lifecycle: ["Data", "Annotate", "Train", "Perceive", "Control", "Deploy"],
  lifecycleCopy:
    "Annotation and Train for multi-model vision, then perception and RL control into Deploy on the robot.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Building a similar robotics perception path?",
  ctaCopy:
    "Discuss multi-model CV, stereo pipelines, and control integration for robotic applications.",
});
