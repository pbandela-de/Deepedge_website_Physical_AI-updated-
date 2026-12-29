/**
 * Pricing page content.
 * Only the Free plan has a published price. Starter, Pro, and Enterprise
 * use custom pricing until subscription prices are approved.
 */

export type BillingPeriod = "monthly" | "annual";

/**
 * Annual billing may offer savings of 15–20%.
 * Keep discountApproved false until that discount is commercially approved.
 * Only then set discountLabel, for example "Save 15% with annual billing."
 */
export const annualBilling = {
  discountApproved: false,
  discountLabel: "",
};

export type PricingPlan = {
  id: "free" | "starter" | "pro" | "enterprise";
  name: string;
  label: string;
  badge?: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  priceSuffix?: string;
  pricePlaceholder?: boolean;
  /** Short highlights for the plan card. The comparison table keeps the full details. */
  highlights: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    label: "Get Started",
    description:
      "Explore the DeepEdge platform and build your first image and video AI workflows.",
    monthlyPrice: "$0",
    annualPrice: "$0",
    priceSuffix: "/ month",
    highlights: [
      "1 workspace user",
      "2 projects",
      "1 GB dataset storage",
      "Image and video data and labeling",
      "500 AI-assisted labeling images",
      "2 GPU hours",
      "1 active endpoint",
    ],
    cta: "Start for Free",
    href: "#contact-form",
  },
  {
    id: "starter",
    name: "Starter",
    label: "Build",
    description:
      "Collaborate with a small team to label data, train models, and deploy to the cloud.",
    monthlyPrice: "Custom pricing",
    annualPrice: "Custom pricing",
    pricePlaceholder: true,
    highlights: [
      "Everything in Free",
      "3 workspace users",
      "5 projects",
      "10 GB dataset storage",
      "30,000 AI-assisted labeling images",
      "5 GPU hours",
      "Task collaboration and review workflows",
      "SAM interactive labeling",
    ],
    cta: "Talk to Sales",
    href: "#contact-form",
  },
  {
    id: "pro",
    name: "Pro",
    label: "Scale",
    badge: "MOST POPULAR",
    description:
      "Build and deploy multimodal Physical AI models to cloud and edge devices.",
    monthlyPrice: "Custom pricing",
    annualPrice: "Custom pricing",
    pricePlaceholder: true,
    highlights: [
      "Everything in Starter",
      "5 workspace users",
      "100 GB dataset storage",
      "100,000 AI-assisted labeling images",
      "50 GPU hours",
      "Audio, LiDAR, time-series, and multimodal AI",
      "Custom models and hyperparameter tuning",
      "Limited Device Farm access",
      "Edge deployment and private Market",
    ],
    cta: "Talk to Sales",
    href: "#contact-form",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    label: "Enterprise",
    description:
      "Scale Physical AI across your organization with advanced security and control.",
    monthlyPrice: "Custom pricing",
    annualPrice: "Custom pricing",
    pricePlaceholder: true,
    highlights: [
      "Everything in Pro",
      "Unlimited workspace users",
      "Unlimited projects",
      "Unlimited AI-assisted labeling",
      "Custom GPU allocation",
      "Full Device Farm access",
      "Private cloud/on-prem deployment",
      "SSO, audit logs, and access controls",
      "Enterprise SLA and support",
    ],
    cta: "Talk to Sales",
    href: "#contact-form",
  },
];

export const comparisonPlans = [
  "Free",
  "Starter",
  "Pro",
  "Enterprise",
] as const;

export type ComparisonRow = {
  feature: string;
  values: [string, string, string, string];
};

export type ComparisonCategory = {
  id: string;
  name: string;
  rows: ComparisonRow[];
};

export const comparisonCategories: ComparisonCategory[] = [
  {
    id: "workspace",
    name: "Workspace & Usage",
    rows: [
      {
        feature: "Workspace users",
        values: ["1", "3", "5", "Unlimited"],
      },
      {
        feature: "Projects",
        values: ["2", "5", "15", "Unlimited"],
      },
      {
        feature: "Dataset storage",
        values: ["1 GB", "10 GB", "100 GB", "Custom"],
      },
      {
        feature: "GPU hours",
        values: ["2", "5", "50", "Custom"],
      },
    ],
  },
  {
    id: "data-management",
    name: "Data",
    rows: [
      {
        feature: "Image and video import",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Local upload and Amazon S3 import",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Project-to-project data import",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Dataset versioning",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Video frame extraction",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Dataset analytics",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Import existing annotations",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Labeled dataset export",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
    ],
  },
  {
    id: "data-labeling",
    name: "Label",
    rows: [
      {
        feature: "Image and video labeling",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Audio, LiDAR, and multimodal labeling",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Custom annotation types",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "AI-assisted labeling (images)",
        values: ["500", "30K", "100K", "Unlimited"],
      },
      {
        feature: "Human review of labels",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Task collaboration and assignment",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Review workflows and annotation guidelines",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "SAM interactive labeling",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Model-assisted refinement",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Labeling performance metrics",
        values: ["No", "Basic", "Advanced", "Advanced"],
      },
      {
        feature: "Consensus labeling and active learning",
        values: ["No", "No", "Yes", "Yes"],
      },
    ],
  },
  {
    id: "model-training",
    name: "Train",
    rows: [
      {
        feature: "Computer vision training",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Audio, time-series, and multimodal training",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Model architecture",
        values: ["Standard", "Standard", "Custom", "Custom"],
      },
      {
        feature: "Transfer learning and fine-tuning",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Experiment tracking",
        values: ["Basic", "Basic", "Advanced", "Advanced"],
      },
      {
        feature: "Model registry and versioning",
        values: ["Basic", "Basic", "Advanced", "Advanced"],
      },
      {
        feature: "Hyperparameter tuning",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Automated training pipelines",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Model compression and quantization-aware training",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Multi-GPU and distributed training",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Offline and air-gapped training",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Concurrent training jobs",
        values: ["1", "1", "5", "Custom"],
      },
    ],
  },
  {
    id: "model-evaluation",
    name: "Evaluate",
    rows: [
      {
        feature: "Evaluation runs",
        values: ["10/month", "50/month", "100/month", "Unlimited"],
      },
      {
        feature: "Batch evaluation",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Model comparison",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Error analysis and confusion matrix",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Prediction visualization",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Dataset slice analysis",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Threshold analysis and regression testing",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "PDF and HTML evaluation reports",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Real-time evaluation",
        values: ["No", "No", "Limited", "Yes"],
      },
    ],
  },
  {
    id: "device-farm",
    name: "Device Farm",
    rows: [
      {
        feature: "Evaluation on physical edge devices",
        values: ["No", "No", "Limited", "Yes"],
      },
      {
        feature: "Remote device access",
        values: ["No", "No", "Limited", "Yes"],
      },
      {
        feature: "Latency, power, thermal, and memory benchmarks",
        values: ["No", "No", "Limited", "Yes"],
      },
      {
        feature: "Multi-device parallel evaluation",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Device reservations",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Private device farm and custom hardware",
        values: ["No", "No", "No", "Yes"],
      },
    ],
  },
  {
    id: "deployment-device-management",
    name: "Deploy",
    rows: [
      {
        feature: "Cloud deployment",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Active endpoints",
        values: ["1", "1", "3", "Unlimited"],
      },
      {
        feature: "Inference requests",
        values: ["1K/month", "10K/month", "500K/month", "Custom"],
      },
      {
        feature: "Compute usage",
        values: ["Included", "Included", "Included", "Custom"],
      },
      {
        feature: "CI/CD deployment pipelines",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Edge deployment",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Deployment rollback",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Canary and blue-green releases",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Embedded deployment",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Private cloud and on-premises deployment",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Device fleet management",
        values: ["No", "No", "Limited", "Full"],
      },
    ],
  },
  {
    id: "market",
    name: "Market",
    rows: [
      {
        feature: "Browse and download public assets",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Private Market and organization sharing",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Publish and version reusable assets",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Asset approval workflows",
        values: ["No", "No", "No", "Yes"],
      },
    ],
  },
  {
    id: "observability",
    name: "Monitoring",
    rows: [
      {
        feature: "Alerts and notifications",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Observability dashboard",
        values: ["Basic", "Basic", "Advanced", "Advanced"],
      },
      {
        feature: "Logs and traces",
        values: ["No", "No", "Yes", "Yes"],
      },
      {
        feature: "Drift detection",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Log storage",
        values: ["500 MB", "1 GB", "10 GB", "Custom"],
      },
      {
        feature: "Log retention",
        values: ["7 days", "30 days", "30 days", "Custom"],
      },
    ],
  },
  {
    id: "security",
    name: "Security & Governance",
    rows: [
      {
        feature: "Project-level access",
        values: ["Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Role-based access control",
        values: ["No", "Yes", "Yes", "Yes"],
      },
      {
        feature: "SSO",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Audit logs",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Training, evaluation, and deployment approvals",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Dedicated infrastructure",
        values: ["No", "No", "No", "Yes"],
      },
      {
        feature: "Enterprise SLA and support",
        values: ["No", "No", "No", "Yes"],
      },
    ],
  },
];

export const computeCards = [
  {
    title: "GPU Compute",
    items: [
      "Selectable GPU configurations.",
      "Allocated GPU hours.",
      "Scalable training workloads.",
    ],
  },
  {
    title: "Storage",
    items: [
      "Dataset storage.",
      "Model artifacts.",
      "Annotation data.",
      "Logs and traces.",
    ],
  },
  {
    title: "Inference",
    items: [
      "Endpoint capacity.",
      "Inference request limits.",
      "Compute allocation.",
    ],
  },
  {
    title: "Enterprise Infrastructure",
    items: [
      "Dedicated GPU resources.",
      "Private cloud deployment.",
      "On-premise infrastructure.",
      "Custom resource allocation.",
    ],
  },
];

export const pricingFaqs = [
  {
    question: "What is included in the DeepEdge Free plan?",
    answer:
      "The Free plan costs $0 per month and includes 1 workspace user, 2 projects, and 1 GB of dataset storage. It supports image and video data, labeling, standard model training, batch evaluation, and 1 active cloud endpoint.",
  },
  {
    question: "Which plans include Device Farm?",
    answer:
      "Pro includes limited access to Device Farm for evaluating models on physical edge devices. Enterprise includes full access, including parallel evaluation across multiple devices, device reservations, and private device farms.",
  },
  {
    question: "Can I share assets through DeepEdge Market?",
    answer:
      "Every plan can browse and download public Market assets. Pro and Enterprise include a private Market for publishing, versioning, and sharing assets within your organization.",
  },
  {
    question: "Can I upgrade my subscription?",
    answer:
      "DeepEdge offers Free, Starter, Pro, and Enterprise plans. Contact the DeepEdge team to discuss moving to another plan and the terms that apply to the change.",
  },
  {
    question: "What happens when I exceed my GPU allocation?",
    answer:
      "Contact the DeepEdge team to discuss options if you need compute beyond your plan’s GPU allocation.",
  },
  {
    question: "Are GPU hours included in my subscription?",
    answer:
      "Yes. GPU hours are included with each plan, and the allocation for each plan is shown on its plan card.",
  },
  {
    question: "How can I import my data?",
    answer:
      "Every plan supports local uploads, Amazon S3 imports, and imports from other DeepEdge projects. All plans support image and video workflows. Pro and Enterprise add audio, LiDAR, time-series, and multimodal workflows.",
  },
  {
    question: "Does DeepEdge support private cloud deployments?",
    answer:
      "Private cloud and on-prem deployment is listed with the Enterprise plan. On-Premise / Private Deployment is also available as an enterprise service add-on. Contact sales to discuss the deployment option for your organization.",
  },
  {
    question: "Can I deploy models on edge devices?",
    answer:
      "Every plan includes cloud deployment. Pro and Enterprise include edge deployment and rollback. Enterprise also includes embedded, private cloud, and on-premises deployment.",
  },
  {
    question: "Can I purchase additional labeling capacity?",
    answer:
      "Managed Labeling is available as a commercial add-on. Contact sales to discuss additional labeling capacity.",
  },
  {
    question: "Do unused GPU hours roll over?",
    answer:
      "Rollover terms for unused GPU hours are confirmed by the DeepEdge team. Contact sales for the terms that apply to your plan.",
  },
  {
    question: "Can I request a custom Enterprise configuration?",
    answer: "Yes. Contact sales to request a custom Enterprise configuration.",
  },
];
