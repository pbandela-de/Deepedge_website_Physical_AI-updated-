/** Page SEO. Titles are sized for the layout template " | DeepEdge.ai"
 *  except pages that set an absolute title. Descriptions state the
 *  outcome and a CTA. OG images stay the first content image per page. */

import type { Metadata } from "next";

/** absoluteTitle, when set, bypasses the layout title template. */
export interface PageSeo { title: string; absoluteTitle?: string; description: string; ogImage: string }

const PAGE_SEO: Record<string, PageSeo> = {
  'about': {
    title: "Physical AI Platform and Engineering",
    description:
      "DeepEdge is a Physical AI platform and engineering team in Pleasanton, building and deploying models for cameras, sensors, and edge devices. Talk to us.",
    ogImage: "/images/shared/og-logo.png",
  },
  'careers/apply': {
    title: "Apply for Physical AI Engineering Roles",
    description:
      "Enter the role, your contact details, and your resume to apply for a DeepEdge engineering opening in Physical AI platform development or customer delivery.",
    ogImage: "/images/shared/og-logo.png",
  },
  'blog': {
    title: "Physical AI Engineering Notes and Guides",
    description:
      "Read DeepEdge engineering articles on edge inference, computer vision, data labeling, audio monitoring, and time-series forecasting for Physical AI teams.",
    ogImage: "/images/home/photo-1518432031352-d6fc5c10da5a.avif",
  },
  'careers': {
    title: "Careers Building the Physical AI Lifecycle",
    description:
      "Join DeepEdge engineers working on data, labeling, training, evaluation, deployment, and device testing in Pleasanton and distributed teams. See roles.",
    ogImage: "/images/shared/og-logo.png",
  },
  'case-studies/precision-weed-detection-agriculture': {
    title: "Precision Weed Detection on NVIDIA Jetson",
    description:
      "See how DeepEdge trained models to distinguish crops from weeds in tractor images and deployed them on NVIDIA Jetson for robotic sprayers and weeders.",
    ogImage: "/images/case-studies/og-agriculture.avif",
  },
  'case-studies/corn-plant-counting-yield-forecasting': {
    title: "Corn Plant Counting for Yield Forecasts",
    description:
      "See how DeepEdge automated corn plant counting with dataset quality checks, model training, and edge and cloud deployment to support yield forecasts.",
    ogImage: "/images/shared/photo-1551288049-bebda4e38f71.webp",
  },
  'case-studies/citrus-disease-detection': {
    title: "Citrus Disease Detection with Edge Vision",
    description:
      "See how DeepEdge built inspection models for citrus disease and pest symptoms using images from several sources, with edge deployment for remote farms.",
    ogImage: "/images/shared/photo-1581091226825-a6a2a5aee158.avif",
  },
  'case-studies/eyelash-extension-robotics': {
    title: "Vision and RL for Eyelash Extension Robotics",
    description:
      "See how DeepEdge built vision models, stereo vision, and reinforcement learning to guide perception and prong positioning for an eyelash extension robot.",
    ogImage: "/images/shared/16964.jpg",
  },
  'case-studies/smart-baby-monitoring': {
    title: "Smart Baby Monitoring on Ambarella CV28",
    description:
      "See how DeepEdge developed vision and audio models for smart baby monitoring and optimized them for real-time inference on Ambarella CV28 hardware.",
    ogImage: "/images/case-studies/og-baby-monitoring.avif",
  },
  'case-studies/uav-perception-ai': {
    title: "UAV Perception for Autonomous Aviation",
    description:
      "See how DeepEdge developed runway localization, detection, visual mapping, tracking, and re-identification for UAV navigation when GPS is unreliable.",
    ogImage: "/images/case-studies/og-uav.avif",
  },
  'case-studies': {
    title: "Physical AI Case Studies from Field to Deploy",
    absoluteTitle: "Physical AI Case Studies from Field to Deploy | DeepEdge.ai",
    description:
      "Browse DeepEdge Physical AI case studies in agriculture, robotics, embedded devices, and aviation, from the field problem to a model running in production.",
    ogImage: "/images/case-studies/og-agriculture.avif",
  },
  'construction': {
    title: "Computer Vision for Construction Sites",
    description:
      "Detect missing protective equipment, hazards, progress, and quality issues from construction cameras using DeepEdge computer vision. Book a technical demo.",
    ogImage: "/images/shared/316.jpg",
  },
  'cookie-policy': {
    title: "Cookie Policy for the DeepEdge Website",
    description:
      "Read how DeepEdge.ai, Inc. uses cookies and similar technologies on the DeepEdge platform and website, and how you can manage cookie preferences.",
    ogImage: "/images/shared/og-logo.png",
  },
  'data': {
    title: "Dataset Management for Computer Vision | DeepEdge.ai",
    absoluteTitle: "Dataset Management for Computer Vision | DeepEdge.ai",
    description:
      "Version image and video datasets in DeepEdge Data. Import from local storage or Amazon S3, load VOC, COCO, or YOLO labels, and reuse versions for training.",
    ogImage: "/images/platform/data/hero.png",
  },
  'deploy': {
    title: "Cloud and Edge Model Deployment Platform",
    description:
      "Package approved models for cloud, edge, embedded, and on-premises targets with DeepEdge Deploy. Version releases, monitor services, and roll back updates.",
    ogImage: "/images/shared/unsplash/photo-1558494949-ef010cbdcc31.jpg",
  },
  'device-farm': {
    title: "Edge Device Farm for Model Benchmarks",
    description:
      "Benchmark evaluated models on physical edge devices in DeepEdge Device Farm. Compare chipsets by frame rate, latency, power, temperature, and memory use.",
    ogImage: "/images/shared/unsplash/photo-1520919971261-fe0be1461d0b.jpg",
  },
  'enterprise-ai-agents': {
    title: "Governed Agents for Physical AI Workflows",
    description:
      "Use DeepEdge agents to assist labeling, training setup, and deployment packaging, while your team reviews proposed changes before release. Book a demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'evaluate': {
    title: "Evaluate Models Before Cloud or Edge Deploy",
    description:
      "Score trained models, compare candidates, inspect errors, and measure latency, frames per second, and memory on target hardware with DeepEdge Evaluate.",
    ogImage: "/images/shared/unsplash/photo-1496181133206-80ce9b88a853.jpg",
  },
  'industrial-acoustic-monitoring': {
    title: "Industrial Acoustic Monitoring at the Edge",
    description:
      "Detect machinery fault cues from changes in equipment sound with DeepEdge audio models, and check them against plant noise before deployment. Book a demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'label': {
    title: "Multi-Modal Annotation for Physical AI",
    description:
      "Annotate image, video, audio, LiDAR, and multimodal datasets in DeepEdge Label using model pre-labels, human review, object tracking, and quality checks.",
    ogImage: "/images/shared/og-logo.png",
  },
  'manufacturing': {
    title: "Computer Vision for Manufacturing Lines",
    description:
      "Inspect product defects, equipment condition, and protective equipment from production line cameras with DeepEdge computer vision. Book a technical demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'market': {
    title: "Market for Reusable Physical AI Assets",
    description:
      "Publish and reuse models, datasets, annotation templates, training pipelines, evaluation assets, and deployment blueprints in DeepEdge Market. Book a demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'media-entertainment': {
    title: "Computer Vision for Media and Entertainment",
    description:
      "Flag content for moderation, find key moments in event footage, and tag video libraries for search with DeepEdge computer vision. Book a technical demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'predictive-analytics': {
    title: "Time-Series Models for Operations Teams",
    description:
      "Forecast trends and detect anomalies in sensor, IoT, and plant data with DeepEdge time-series models validated in time order. Book a technical demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'pricing': {
    title: "Physical AI Platform Pricing Plans",
    description:
      "Compare DeepEdge Free, Starter, Pro, and Enterprise plans, including resources, platform capabilities, compute, and enterprise services for Physical AI.",
    ogImage: "/images/shared/og-logo.png",
  },
  'privacy-policy': {
    title: "Privacy Policy for DeepEdge Platform Use",
    description:
      "Read how DeepEdge.ai, Inc. collects, uses, and protects personal information on the DeepEdge platform and website, including contact and account data.",
    ogImage: "/images/shared/og-logo.png",
  },
  'security-surveillance': {
    title: "Computer Vision for Security Operations",
    description:
      "Detect entry into restricted zones, support facility access checks, and identify unusual crowd activity from surveillance video with DeepEdge. Book a demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'smart-cities': {
    title: "Computer Vision for Urban Camera Networks",
    description:
      "Turn city camera footage into traffic counts, incident alerts, and parking occupancy estimates with DeepEdge computer vision models. Book a technical demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'terms': {
    title: "Terms and Conditions for DeepEdge Use",
    description:
      "Read the DeepEdge AI Platform Subscription Agreement and Terms of Use covering platform access, engineering services, and related DeepEdge offerings.",
    ogImage: "/images/shared/og-logo.png",
  },
  'train': {
    title: "Train Models on Labeled Dataset Versions",
    description:
      "Train vision, audio, time-series, and multimodal models on labeled datasets in DeepEdge Train, with experiment tracking and fine-tuning. Book a demo.",
    ogImage: "/images/shared/og-logo.png",
  },
  'hardware': {
    title: "Evaluate Models on Target Edge Hardware",
    description:
      "Measure latency, frame rate, memory, power, and temperature on NVIDIA Jetson, Ambarella, Qualcomm, and Intel devices before deployment. Request a test.",
    ogImage: "/images/shared/unsplash/photo-1518770660439-4636190af475.jpg",
  },
  'services': {
    title: "Custom AI Engineering for Physical AI",
    description:
      "Work with DeepEdge engineers on datasets, annotation, model development, optimization, and deployment. You keep ownership of the models and custom code.",
    ogImage: "/images/shared/og-logo.png",
  },
  'services/data-annotation': {
    title: "Managed Data Annotation for Physical AI",
    description:
      "Get human-reviewed labels delivered as training-ready datasets for image, video, audio, LiDAR, and multimodal Physical AI data. Discuss annotation scope.",
    ogImage: "/images/shared/og-logo.png",
  },
  'voice-intelligence': {
    title: "Audio AI for Voice Processing at the Edge",
    description:
      "Build conversation understanding, intent recognition, and on-device voice models with DeepEdge when latency or privacy requires processing on the device.",
    ogImage: "/images/shared/og-logo.png",
  },
  agent: {
    title: "DeepEdge Agent for Deployable Physical AI Pipelines",
    description:
      "Describe the vision system you need. DeepEdge Agent scopes a deployable pipeline that sees the scene, understands what is happening, and acts. Talk to engineers.",
    ogImage: "/images/shared/og-logo.png",
  },
};

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://deepedge.ai').replace(/\/$/, '');
}

/** Office-internal first deploy stays out of search indexes until ALLOW_INDEXING=true. */
export function allowIndexing(): boolean {
  return process.env.ALLOW_INDEXING === "true";
}

/** Metadata for a PAGE_SEO entry; the key is also the route path. */
export function pageMetadata(key: string, keywords?: string[]): Metadata {
  const { title, absoluteTitle, description, ogImage } = PAGE_SEO[key];
  const url = `${siteUrl()}/${key}/`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: ogImage }] },
  };
}
