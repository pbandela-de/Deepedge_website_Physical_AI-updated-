import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "enterprise-ai-agents",
  pill: "AGENTIC WORKFLOWS",
  titleHtml: "Move lifecycle work forward without skipping review",
  introTitle: "Move lifecycle work forward without skipping review",
  introCopy:
    "DeepEdge agents can assist with repeated steps such as preparing labels, setting up training, and packaging models. Agents propose actions. Teams approve them against the same project records.",
  capabilitiesSubtitle:
    "Workflow agents, operations integration, and governed paths. Agents cannot skip evaluation or deployment approval.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Enterprise AI agents",
  },
  capabilities: [
    {
      title: "Workflow agents",
      copy: "Assist labeling preparation, training setup, and deployment packaging with defined tools.",
      image: "/images/solutions/enterprise-ai-agents/workflow.jpg",
      alt: "Intelligent enterprise agents",
    },
    {
      title: "Operations integration",
      copy: "Send agent outputs into Data, Label, Train, Evaluate, or Deploy.",
      image: "/images/solutions/enterprise-ai-agents/integration.jpg",
      alt: "Agents across enterprise operations",
    },
    {
      title: "Governed paths",
      copy: "Keep version history, review, and access control. Agents cannot skip evaluation or deployment approval.",
      image: "/images/solutions/enterprise-ai-agents/governed.jpg",
      alt: "Agentic workflows",
    },
  ],
});
