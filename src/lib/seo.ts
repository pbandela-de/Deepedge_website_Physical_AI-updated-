/** Page SEO (Phase 4). Titles rebranded from WP staging titles;
 *  descriptions extracted from page content (WP had none); OG images are
 *  the first content image per page with logo fallback. */

export interface PageSeo { title: string; description: string; ogImage: string }

export const PAGE_SEO: Record<string, PageSeo> = {
  'about': {
    title: "About DeepEdge | Physical AI Platform & Engineering",
    description:
      "DeepEdge is a Physical AI platform and engineering company—Data, Label, Train, Evaluate, Deploy, Device Farm, and Market—based in Pleasanton, California.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'careers/apply': {
    title: "Apply to DeepEdge | Careers",
    description:
      "Submit a role title, contact details, and resume for DeepEdge engineering openings in Physical AI platform and delivery work.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'blog': {
    title: "Physical AI Notes | DeepEdge Blog",
    description:
      "Articles on edge inference, computer vision, labeling, audio AI, and related Physical AI engineering topics from the DeepEdge team.",
    ogImage: "/wp-content/uploads/2026/07/photo-1518432031352-d6fc5c10da5a.avif",
  },
  'careers': {
    title: "Careers | Build the Physical AI Lifecycle | DeepEdge",
    description:
      "Open roles for engineers working on Data, Label, Train, Evaluate, Deploy, and Physical AI customer engagements—Pleasanton, CA and distributed collaborators.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'case-studies/precision-weed-detection-agriculture': {
    title: "Precision Weed Detection | NVIDIA Jetson Deploy | DeepEdge",
    description:
      "Custom CNNs for crop vs weed identification from tractor RGB imagery, optimized and Deployed on NVIDIA Jetson for robotic sprayer and weeder integration.",
    ogImage: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  },
  'case-studies/drone-red-rice-detection': {
    title: "Red Rice Detection from Drone Imagery | DeepEdge",
    description:
      "RGB and multispectral drone capture into a multimodal CNN, with geotagged heatmaps and agricultural workflow integration.",
    ogImage: "/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg",
  },
  'case-studies/corn-plant-counting-yield-forecasting': {
    title: "Corn Plant Counting for Yield Forecasting | DeepEdge",
    description:
      "Automated corn plant counting with dataset QA, Train, and hybrid edge/cloud Deploy to support yield forecasting.",
    ogImage: "/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp",
  },
  'case-studies/citrus-disease-detection': {
    title: "Citrus Disease Detection | Multi-Source Edge CV | DeepEdge",
    description:
      "Multi-source visual inspection for citrus disease and pest symptoms, with edge Deploy and offline-oriented sync for remote farms.",
    ogImage: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
  },
  'case-studies/eyelash-extension-robotics': {
    title: "CV & RL for Eyelash Extension Robotics | DeepEdge",
    description:
      "Multi-model stereo vision and Actor-Critic reinforcement learning for perception and robotic prong positioning.",
    ogImage: "/wp-content/uploads/2026/07/16964.jpg",
  },
  'case-studies/smart-baby-monitoring': {
    title: "Smart Baby Monitoring on Ambarella CV28 | DeepEdge",
    description:
      "Vision and audio models with quantization and sparsification for real-time Deploy on Ambarella CV28 embedded hardware.",
    ogImage: "/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif",
  },
  'case-studies/uav-perception-ai': {
    title: "UAV Perception for Autonomous Aviation | DeepEdge",
    description:
      "Runway localization, airborne object detection, visual mapping, tracking, and re-identification for GPS-denied conditions.",
    ogImage: "/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif",
  },
  'case-studies': {
    title: "Physical AI Case Studies | DeepEdge",
    description:
      "Case studies across agriculture, robotics, embedded devices, and aviation—problem constraints, pipelines, stacks, and lifecycle stages from Data through Deploy.",
    ogImage: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  },
  'construction': {
    title: "Computer Vision for Construction Sites | DeepEdge",
    description:
      "PPE, hazards, visual progress, and quality checks from site cameras—Physical AI paths through Data, Label, Train, Evaluate, and Deploy.",
    ogImage: "/wp-content/uploads/2026/07/316.jpg",
  },
  'cookie-policy': {
    title: "Cookie Policy | DeepEdge",
    description:
      "How DeepEdge.ai, Inc. uses cookies and similar technologies on the DeepEdge platform and website.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'data': {
    title: "Dataset Management for Computer Vision | DeepEdge Data",
    description:
      "Create, import, version, and review image and video datasets in DeepEdge. Pull from local disk or Amazon S3, import VOC/COCO/YOLO labels, and hand off versions to Label, Train, and Evaluate.",
    ogImage: "/images/platfrom-section/Detailed pages of platform/data-herosection.png",
  },
  'deploy': {
    title: "Deploy",
    description:
      "Package Evaluate-approved models for cloud, edge, embedded, and on-prem. Version artifacts, roll out with canary or blue/green options, monitor endpoints, and roll back when needed.",
    ogImage: "/images/unsplash/photo-1558494949-ef010cbdcc31.jpg",
  },
  'device-farm': {
    title: "Device Farm",
    description:
      "Benchmark Evaluate-approved models on real edge devices. Remote access, multi-chipset comparisons, and FPS, latency, power, thermal, and memory profiles before Deploy.",
    ogImage: "/images/unsplash/photo-1520919971261-fe0be1461d0b.jpg",
  },
  'enterprise-ai-agents': {
    title: "Agentic Workflows on Physical AI Paths | DeepEdge",
    description:
      "Governed agents that assist across Data through Deploy—versioning, review, and access control on lifecycle assets.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'evaluate': {
    title: "Evaluate",
    description:
      "Score Train checkpoints on validation sets, compare candidates, inspect errors, and measure latency, FPS, and memory on target hardware before Deploy.",
    ogImage: "/images/unsplash/photo-1496181133206-80ce9b88a853.jpg",
  },
  'industrial-acoustic-monitoring': {
    title: "Industrial Acoustic Monitoring | DeepEdge",
    description:
      "Machinery sound for fault cues and equipment health—audio paths through Label, Train, Evaluate, and edge Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'label': {
    title: "Multi-Modal Annotation Workspace | DeepEdge Label",
    description:
      "Annotate image, video, audio, LiDAR, and multimodal datasets in DeepEdge Label. Model pre-labels, human review, tracking tools, and QC before Train.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'manufacturing': {
    title: "Computer Vision for Manufacturing | DeepEdge",
    description:
      "Defect detection, equipment condition cues, and PPE checks from line cameras—Physical AI paths for plant Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'market': {
    title: "Market",
    description:
      "Discover and publish models, datasets, Label templates, Train pipelines, Evaluate assets, and Deploy blueprints so teams reuse lifecycle work under versioning and access control.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'media-entertainment': {
    title: "Computer Vision for Media Workflows | DeepEdge",
    description:
      "Content moderation, event analysis, and searchable video tagging—Physical AI paths from Data through Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'predictive-analytics': {
    title: "Time-Series Models for Operations | DeepEdge",
    description:
      "Trend forecasting and anomaly detection on sensor streams—with walk-forward Evaluate before Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'pricing': {
    title: "Pricing | Platform & Engineering Plans | DeepEdge",
    description:
      "Developer trial, enterprise platform access, and Custom AI Engineering (Platform & Falcon) for Physical AI paths from Data through Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'privacy-policy': {
    title: "Privacy Policy | DeepEdge",
    description:
      "How DeepEdge.ai, Inc. collects, uses, and protects personal information on the DeepEdge platform and website.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'security-surveillance': {
    title: "Computer Vision for Security Operations | DeepEdge",
    description:
      "Intrusion zones, access-oriented vision, and crowd or anomaly cues—Physical AI paths for multi-camera security ops.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'smart-cities': {
    title: "Computer Vision for Urban Operations | DeepEdge",
    description:
      "Traffic flow, public-space incident cues, and parking occupancy from city cameras—Physical AI paths with edge Deploy options.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'terms': {
    title: "Terms & Conditions | DeepEdge",
    description:
      "DeepEdge AI Platform Subscription Agreement and Terms of Use for platform and related services.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'train': {
    title: "Train",
    description:
      "Train on labeled Data versions with experiment tracking, hyperparameter search, fine-tuning, and hardware-aware options before Evaluate and Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'hardware': {
    title: "Evaluate Models on Target Edge Hardware | DeepEdge",
    description:
      "Hardware-aware evaluation across NVIDIA Jetson, Ambarella CVflow, Qualcomm, Intel, ARM, and related edge classes—latency, FPS, memory, power, and thermal checks before Deploy.",
    ogImage: "/images/unsplash/photo-1518770660439-4636190af475.jpg",
  },
  'services': {
    title: "Custom AI Engineering for Physical AI | DeepEdge",
    description:
      "Engage a DeepEdge POD for dataset creation, annotation, model development, edge optimization, and Deploy across the Physical AI lifecycle.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'services/data-annotation': {
    title: "Managed Data Annotation for Physical AI | DeepEdge",
    description:
      "Human-in-the-loop labeling delivered as training-ready dataset versions for image, video, audio, LiDAR, and multimodal Physical AI workloads.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'voice-intelligence': {
    title: "Audio AI for Voice at the Edge | DeepEdge",
    description:
      "Conversation understanding, intent recognition, and on-device voice when latency or privacy require edge Deploy.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
};

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://deepedge.ai').replace(/\/$/, '');
}

/** Office-internal first deploy stays out of search indexes until ALLOW_INDEXING=true. */
export function allowIndexing(): boolean {
  return process.env.ALLOW_INDEXING === "true";
}