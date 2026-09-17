import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/construction-2/#cs-tab-5",
  kicker: "Robotics · Computer Vision · Reinforcement Learning",
  title: "Computer Vision for Eyelash Extension Robotics",
  intro:
    "DeepEdge developed a multi-model computer vision and reinforcement learning system for an automated eyelash extension robot, combining visual perception, stereo vision and robotic control.",
  image: "/wp-content/uploads/2026/07/16964.jpg",
  imageAlt: "Computer vision for eyelash extension robotics",
  challenges: [
    "The system required multiple supervised learning models.",
    "The application required precise real-time visual perception.",
    "The solution involved a complex multi-step computer vision pipeline.",
    "Robotic positioning required reinforcement-learning-based control.",
  ],
  solutions: [
    {
      title: "Multiple Computer Vision Models",
      copy: "Developed supervised models for eyelid detection, IsoTarget, IsoLash, stereo matching, tip detection, glue detection and other vision tasks.",
    },
    {
      title: "End-to-End Vision Pipeline",
      copy: "Built a pipeline that processes raw images through a sequence of chained model predictions.",
    },
    {
      title: "Stereo Vision",
      copy: "Used a dual-camera setup combining camera A and camera B predictions for stereo matching and IsoLash processing.",
    },
    {
      title: "Reinforcement Learning Control",
      copy: "Implemented an Actor-Critic policy-gradient approach for robotic prong positioning.",
    },
    {
      title: "Reward System",
      copy: "Developed a reward system based on isolation value thresholds and collision avoidance.",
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
    "DeepEdge Annotation &amp; Training Platform",
  ],
  capabilities: [
    {
      title: "Computer Vision",
      copy: "Visual perception for eyelid, eyelash, tip and glue detection.",
    },
    {
      title: "Multi-Model AI",
      copy: "Multiple supervised models working together across the robotic vision pipeline.",
    },
    {
      title: "Stereo Vision",
      copy: "Dual-camera image processing and prediction fusion.",
    },
    {
      title: "Keypoint Detection",
      copy: "Precise visual feature detection for robotic operations.",
    },
    {
      title: "Reinforcement Learning",
      copy: "Actor-Critic policy-gradient control for robotic positioning.",
    },
    {
      title: "Robotic Vision",
      copy: "Integration of perception and control for automated robotic operations.",
    },
  ],
  lifecycleTitle: "From Vision to Robotic Control",
  lifecycle: ["Data", "Annotate", "Train", "Perceive", "Control", "Deploy"],
  lifecycleCopy:
    "DeepEdge combines computer vision, stereo perception and reinforcement learning to develop AI systems for complex robotic applications.",
  ctaEyebrow: "Build with DeepEdge",
  ctaTitle: "Build AI for Robotics",
  ctaCopy:
    "DeepEdge develops computer vision, edge AI and intelligent automation solutions for real-world robotic applications.",
});
