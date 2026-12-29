import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "enterprise-ai-agents",
  pill: "AGENTIC WORKFLOWS",
  titleHtml: "Governed AI agents for<br>Physical AI delivery teams",
  introTitle: "Move lifecycle work forward without skipping review",
  introCopy:
    "DeepEdge agent workflows can assist with repeated steps such as preparing labels, setting up training, and packaging models for deployment. Agents propose actions, and teams approve them using the same project records.",
  capabilitiesSubtitle:
    "Agent-assisted changes remain subject to versioning, review, access control, and the approval required before deployment.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Enterprise AI agents",
  },
  capabilities: [
    {
      title: "Workflow agents",
      copy: "Agents can assist with labeling preparation, training setup, and deployment packaging using defined tools. The agent proposes each step, and the team approves it against project and asset records.",
      image: "/images/solutions/enterprise-ai-agents/workflow.jpg",
      alt: "Intelligent enterprise agents",
    },
    {
      title: "Operations integration",
      copy: "Connect agent actions to platform projects so their outputs go into Data, Label, Train, Evaluate, or Deploy. This keeps handoffs within the model development workflow.",
      image: "/images/solutions/enterprise-ai-agents/integration.jpg",
      alt: "Agents across enterprise operations",
    },
    {
      title: "Governed agentic paths",
      copy: "Keep version history, review, and access control on changes made with agent assistance. Evaluation and deployment approvals still apply, so agents cannot skip release requirements.",
      image: "/images/solutions/enterprise-ai-agents/governed.jpg",
      alt: "Agentic workflows",
    },
  ],
});
