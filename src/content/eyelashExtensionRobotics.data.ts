import { buildCaseStudyDetail } from "@/content/buildCaseStudyDetail";

export const data = buildCaseStudyDetail({
  backHref: "/case-studies/#cs-tab-5",
  kicker: "Robotics · Multi-model CV · Reinforcement learning",
  title: "Computer vision for eyelash extension robotics",
  intro:
    "The robot needed several vision models, real-time perception precise enough for robotic contact, and reinforcement-learning control of the prongs. DeepEdge built a chained vision pipeline with stereo cameras and an Actor-Critic policy-gradient controller, with rewards based on isolation thresholds and collision avoidance.",
  image: "/images/case-studies/case-eyelash-robotics.jpg",
  imageAlt: "Robotic applicator placing an eyelash extension on a closed eye",
  challenges: [
    "The application required multiple supervised vision models working together.",
    "Real-time visual perception had to meet precision requirements for robotic contact.",
    "The vision pipeline was multi-step and chained across detection tasks.",
    "Positioning needed reinforcement-learning control.",
  ],
  solutions: [
    {
      title: "Supervised vision models",
      copy: "The models handled eyelid detection, IsoTarget, IsoLash, stereo matching, tip detection, glue detection, and related vision tasks.",
    },
    {
      title: "Chained vision pipeline",
      copy: "Raw images flowed through a sequence of model predictions into control inputs.",
    },
    {
      title: "Stereo vision",
      copy: "A dual-camera setup combined predictions from both cameras for stereo matching and IsoLash processing.",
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
  lifecycleTitle: "Development stages used in this project",
  lifecycle: ["Data", "Annotate", "Train", "Perceive", "Control", "Deploy"],
  lifecycleCopy:
    "The project covered annotation, training, visual perception, robotic control, and deployment.",
  ctaEyebrow: "Physical AI engineering",
  ctaTitle: "Describe the perception tasks, camera setup, and control requirements",
  ctaCopy:
    "Describe the perception tasks, camera setup, and control requirements.",
});
