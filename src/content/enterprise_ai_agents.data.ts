import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "enterprise-ai-agents",
  pill: "AGENTIC WORKFLOWS",
  titleHtml: "Agentic workflows<br>on Physical AI paths",
  introTitle: "Agents that move work across lifecycle assets under control",
  introCopy:
    "Agentic workflows on DeepEdge sit on the same lifecycle assets teams already use—datasets, models, Evaluate outputs, and Deploy configs. Scope is governed tool use and multi-step assistance across Data through Deploy, with versioning and access control on every change.",
  capabilitiesSubtitle:
    "Where agents help teams advance Physical AI work without bypassing review.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Enterprise AI agents",
  },
  capabilities: [
    {
      title: "Workflow agents",
      copy: "Assist with repeatable steps across labeling prep, training setup, or Deploy packaging under defined tools. Agents propose; teams approve against the same project and asset records.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Intelligent enterprise agents",
    },
    {
      title: "Operations integration",
      copy: "Connect agent steps to platform projects so outputs land in Data, Label, Train, Evaluate, or Deploy—not in a side channel. Keeps operational handoffs inside the lifecycle path.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Agents across enterprise operations",
    },
    {
      title: "Governed agentic paths",
      copy: "Keep versioning, review, and access control on agent-assisted changes. Evaluate and Deploy gates still apply; agents do not skip model approval or rollout policy.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Agentic workflows",
    },
  ],
});
