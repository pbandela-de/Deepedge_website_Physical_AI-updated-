/** Page SEO (Phase 4). Titles rebranded from WP staging titles;
 *  descriptions extracted from page content (WP had none); OG images are
 *  the first content image per page with logo fallback. */

export interface PageSeo { title: string; description: string; ogImage: string }

export const PAGE_SEO: Record<string, PageSeo> = {
  'about-us': {
    title: "About Us",
    description: "From a conceptual whitepaper to a global infrastructure, our journey has been defined by a relentless focus on solving the hardest problems at the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'application-form': {
    title: "Application Form",
    description: "Back to Careers Careers Apply to DeepEdge AI Tell us about yourself and the role you're interested in. Complete the application below and attach your",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'blog': {
    title: "Insights from the Edge",
    description: "Explore Edge AI, computer vision, and intelligent systems analysis from the DeepEdge team.",
    ogImage: "/wp-content/uploads/2026/07/photo-1518432031352-d6fc5c10da5a.avif",
  },
  'careers': {
    title: "Careers",
    description: "We're building the platform that powers the world's most advanced AI. Here's what makes working here",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'case-studies/precision-weed-detection-agriculture': {
    title: "AI Weed Detection for Precision Agriculture | DeepEdge",
    description:
      "Explore DeepEdge's AI weed detection solution using computer vision, custom CNN models and edge AI for precision agriculture.",
    ogImage: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  },
  'case-studies/drone-red-rice-detection': {
    title: "AI Red Rice Detection Using Multispectral Imaging | DeepEdge",
    description:
      "Explore DeepEdge's AI-powered red rice detection solution using drone imagery, multispectral imaging and multimodal computer vision.",
    ogImage: "/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg",
  },
  'case-studies/corn-plant-counting-yield-forecasting': {
    title: "AI Plant Counting & Yield Forecasting | DeepEdge",
    description:
      "Explore DeepEdge's AI plant counting solution for corn using computer vision, dataset development and edge-cloud AI for yield forecasting.",
    ogImage: "/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp",
  },
  'case-studies/citrus-disease-detection': {
    title: "AI Citrus Disease Detection | Computer Vision for Agriculture | DeepEdge",
    description:
      "Explore DeepEdge's AI-powered citrus disease detection solution using computer vision, multi-source imagery and edge AI for agricultural monitoring.",
    ogImage: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
  },
  'case-studies/eyelash-extension-robotics': {
    title: "Computer Vision for Eyelash Extension Robotics | DeepEdge",
    description:
      "Explore DeepEdge's computer vision and reinforcement learning solution for automated eyelash extension robotics.",
    ogImage: "/wp-content/uploads/2026/07/16964.jpg",
  },
  'case-studies/smart-baby-monitoring': {
    title: "AI Baby Monitoring with Computer Vision & Audio AI | DeepEdge",
    description:
      "Explore DeepEdge's AI-powered smart baby monitoring solution combining computer vision, audio AI and edge deployment on embedded hardware.",
    ogImage: "/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif",
  },
  'case-studies/uav-perception-ai': {
    title: "AI Perception for Autonomous Aviation | Computer Vision | DeepEdge",
    description:
      "Explore DeepEdge's AI perception solution for autonomous aviation, combining computer vision, runway localization, object detection, tracking and re-identification.",
    ogImage: "/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif",
  },
  'case-study-2': {
    title: "Computer Vision Case Studies | Edge AI",
    description:
      "Read DeepEdge computer vision case studies: AI weed detection, red rice detection, plant counting, citrus disease detection, robotics, baby monitoring, and UAV perception.",
    ogImage: "/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif",
  },
  'case-study-3': {
    title: "Case Study",
    description: "Turning field imagery into actionable intelligence with computer",
    ogImage: "/wp-content/uploads/2026/08/raw-field-data.png",
  },
  'construction-2': {
    title: "Construction",
    description:
      "Transform construction operations with computer vision: hazard detection, worker protection, progress tracking, and quality control.",
    ogImage: "/wp-content/uploads/2026/07/316.jpg",
  },
  'cookie-policy': {
    title: "Cookie policy",
    description: "Depending on the part of the Platform you use, DeepEdge may use the following categories of cookies or similar",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'data': {
    title: "AI Data Management Platform for Computer Vision | DeepEdge AI",
    description: "Manage AI datasets with DeepEdge. Import images and videos, organize dataset versions, import annotations, review dataset analytics, and prepare data for model training and evaluation.",
    ogImage: "/images/platfrom-section/Detailed pages of platform/data-herosection.png",
  },
  'deploy': {
    title: "Deploy",
    description: "DeepEdge AI streamlines the deployment of AI models across cloud, edge, embedded, and on-premise environments. Package, optimize, version, monitor, and",
    ogImage: "/images/unsplash/photo-1558494949-ef010cbdcc31.jpg",
  },
  'device-farm': {
    title: "Device Farm",
    description: "Test, benchmark, and optimize AI models on real edge devices. Remotely access physical hardware, compare chipsets, and validate production readiness.",
    ogImage: "/images/unsplash/photo-1520919971261-fe0be1461d0b.jpg",
  },
  'enterprise-ai-agents': {
    title: "Enterprise AI Agents",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'evaluate': {
    title: "Evaluate",
    description: "Validate, Benchmark, and Optimize AI Models with Complete",
    ogImage: "/images/unsplash/photo-1496181133206-80ce9b88a853.jpg",
  },
  'industrial-acoustic-monitoring': {
    title: "Industrial Acoustic Monitoring",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'label': {
    title: "AI-Powered Annotation | DeepEdge Label",
    description: "High-quality annotations are the foundation of successful AI models. DeepEdge AI combines intelligent automation, collaborative workflows, and enterprise-quality controls across Computer Vision, Audio, LiDAR, Video, and Multimodal datasets.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'manufacturing': {
    title: "Manufacturing",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'market': {
    title: "Market",
    description: "DeepEdge AI Marketplace brings together enterprise-ready models, datasets, annotation templates, training pipelines, evaluation benchmarks, deployment",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'media-entertainment': {
    title: "Media & Entertainment",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'predictive-analytics': {
    title: "Predictive Analytics",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'pricing': {
    title: "Pricing",
    description: "From individual developers to large-scale enterprise deployments, we have a solution to power your AI initiatives. Explore our offerings to find the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'privacy-policy': {
    title: "Privacy Policy",
    description: "This Privacy Policy (“Policy”) provides a detailed elaboration on how DeepEdge.ai, Inc. (“DeepEdge,” “we,” “us,” or “our”) collects, utilizes, and",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'security-surveillance': {
    title: "Security & Surveillance",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'smart-cities': {
    title: "Smart Cities",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'terms-conditions': {
    title: "Terms & Conditions",
    description: "Effective Date: The date on which the User clicks “I Agree” or otherwise accepts this",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'train': {
    title: "Train",
    description: "Train smarter and build production-ready AI models with scalable training workflows, experiment tracking, hyperparameter optimization, and hardware-aware development for the edge.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'hardware': {
    title: "Edge AI Hardware Evaluation & Benchmarking",
    description:
      "Evaluate, benchmark and optimize AI models across NVIDIA Jetson, Ambarella CVflow, Qualcomm, Intel, ARM and other edge hardware for real-world AI deployment.",
    ogImage: "/images/unsplash/photo-1518770660439-4636190af475.jpg",
  },
  'services': {
    title: "Custom AI Development & Engineering Services",
    description:
      "Build, Optimize and Deploy AI Systems for the Real World",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'services/data-annotation': {
    title: "Data Annotation & Labeling Services for AI",
    description:
      "Managed human-in-the-loop annotation services for high-quality AI training data",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'voice-intelligence': {
    title: "Voice Intelligence",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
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