/** Page SEO (Phase 4). Titles rebranded from WP staging titles;
 *  descriptions extracted from page content (WP had none); OG images are
 *  the first content image per page with logo fallback. */

export interface PageSeo { title: string; description: string; ogImage: string }

export const PAGE_SEO: Record<string, PageSeo> = {
  '2356-2': {
    title: "2356",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/images/unsplash/photo-1551288049-bebda4e38f71.jpg",
  },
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
  'blog-page-pramod': {
    title: "Object Tracking and Re-Identification in the Wild",
    description: "From high-speed hit detection in a gaming arena to 3-pixel drones in wartime infrared feeds — how we engineer tracking systems that hold their identity",
    ogImage: "/wp-content/uploads/2026/08/Gaming-arena.jpg",
  },
  'blog-post-page': {
    title: "The Future is at the Edge: Why On-Device AI is the Next Big Leap",
    description: "Why Edge AI is moving intelligence onto devices instead of relying only on the cloud.",
    ogImage: "/wp-content/uploads/2026/07/photo-1518432031352-d6fc5c10da5a.avif",
  },
  'careers': {
    title: "Careers",
    description: "We're building the platform that powers the world's most advanced AI. Here's what makes working here",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'case-study-2': {
    title: "Case Study-2",
    description: "Discover how engineering teams use DeepEdge to solve real-world AI challenges, validate models against operational constraints, and deploy",
    ogImage: "/images/unsplash/photo-1748347084012-075796185d56.jpg",
  },
  'case-study-3': {
    title: "Case Study",
    description: "Turning field imagery into actionable intelligence with computer",
    ogImage: "/wp-content/uploads/2026/08/raw-field-data.png",
  },
  'case-study-new-design': {
    title: "Case Study New Design",
    description: "DeepEdge.ai — edge AI platform for vision, audio and time-series intelligence.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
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
    title: "Data",
    description: "DeepData by DeepEdge AI centralizes enterprise edge AI dataset management, metadata search, strict versioning, and governance into a single platform built for production-scale machine learning.",
    ogImage: "/images/unsplash/photo-1496181133206-80ce9b88a853.jpg",
  },
  'deploy': {
    title: "Deploy",
    description: "DeepEdge AI streamlines the deployment of AI models across cloud, edge, embedded, and on-premise environments. Package, optimize, version, monitor, and",
    ogImage: "/images/unsplash/photo-1558494949-ef010cbdcc31.jpg",
  },
  'design-backup': {
    title: "Design Backup",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'design2': {
    title: "Design2",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'device-farm': {
    title: "Device Farm",
    description: "Collect, organize, annotate, validate, and version visual datasets from one unified",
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
  'home-aug': {
    title: "Home Aug",
    description: "Transform images and video into actionable intelligence with an end-to-end computer vision platform. From data preparation to edge ML pipeline",
    ogImage: "/images/unsplash/photo-1551288049-bebda4e38f71.jpg",
  },
  'industrial-acoustic-monitoring': {
    title: "Industrial Acoustic Monitoring",
    description: "STEP 01 01 Process Identification Identify objectives, scope, key players and important work areas before initiating the",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'label': {
    title: "Label",
    description: "High-quality annotations are the foundation of successful AI models. DeepEdge AI combines intelligent automation, collaborative workflows, and",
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
  'mega-menu': {
    title: "Mega Menu",
    description: "DeepEdge.ai — edge AI platform for vision, audio and time-series intelligence.",
    ogImage: "/wp-content/uploads/2026/08/Deepedge-Logo-1024x341.png",
  },
  'new-design': {
    title: "Design1",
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
    description: "Accelerate AI development with scalable model training pipelines, experiment tracking, distributed computing, hyperparameter optimization, and automated",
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