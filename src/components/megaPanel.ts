function industryCard(opts: {
  href: string;
  icon: string;
  title: string;
  description: string;
}) {
  return (
    `<a href="${opts.href}" class="deepedge-mm-industry-card" >` +
    `<span class="deepedge-mm-industry-icon"><i class="${opts.icon}" aria-hidden="true"></i></span>` +
    `<span class="deepedge-mm-industry-content">` +
    `<strong class="deepedge-mm-industry-title"> ${opts.title} </strong>` +
    `<small class="deepedge-mm-industry-description"> ${opts.description} </small>` +
    `</span></a>`
  );
}

function category(opts: {
  icon: string;
  title: string;
  open?: boolean;
  cards: ReturnType<typeof industryCard>[];
}) {
  const openClass = opts.open ? " deepedge-mm-is-open" : "";
  const expanded = opts.open ? "true" : "false";
  return (
    `<div class="deepedge-mm-category${openClass}">` +
    `<button type="button" class="deepedge-mm-category-head" aria-expanded="${expanded}">` +
    `<span class="deepedge-mm-category-icon"><i class="${opts.icon}"></i></span>` +
    `<div><h4 class="deepedge-mm-category-title"> ${opts.title} </h4></div>` +
    `<span class="deepedge-mm-category-chevron"><i class="fa-solid fa-chevron-down"></i></span>` +
    `</button>` +
    `<div class="deepedge-mm-industry-grid">${opts.cards.join("")}</div>` +
    `</div>`
  );
}

function customDevCards() {
  return (
    `<div class="deepedge-mm-industry-grid deepedge-mm-industry-grid--pane">` +
    industryCard({
      href: "/services/",
      icon: "fa-solid fa-user-gear",
      title: "Custom AI Engineering",
      description:
        "Build and deploy AI solutions tailored to your data, models, workflows and edge hardware.",
    }) +
    industryCard({
      href: "/services/data-annotation/",
      icon: "fa-solid fa-tags",
      title: "Data Annotation &amp; Labeling",
      description:
        "Human-in-the-loop data annotation services for high-quality AI training datasets.",
    }) +
    industryCard({
      href: "/hardware/",
      icon: "fa-solid fa-microchip",
      title: "Hardware",
      description: "Edge AI hardware evaluation and benchmarking.",
    }) +
    `</div>` +
    `<a href="/#pmProcess" class="deepedge-mm-process-link">See the engineering process</a>`
  );
}

/** Matches homepage Industry Showcase (`deepedgeData` in home_aug.data.ts). */
export const megaPanelHtml =
  `<div id="deepedge-solutions-megamenu-v1" class="deepedge-mm-mega">` +
  `<div class="deepedge-mm-mega-left">` +
  `<button type="button" class="deepedge-mm-main-tab deepedge-mm-is-active" data-mm-pane="prebuilt">` +
  `<span class="deepedge-mm-main-tab-icon"><i class="fa-solid fa-screwdriver-wrench"></i></span>` +
  `<span> Pre-built solutions </span></button>` +
  `<button type="button" class="deepedge-mm-main-tab" data-mm-pane="custom">` +
  `<span class="deepedge-mm-main-tab-icon"><i class="fa-solid fa-wrench"></i></span>` +
  `<span> Custom AI Development </span></button></div>` +
  `<div class="deepedge-mm-mega-right">` +
  `<div class="deepedge-mm-mega-content" data-mm-content="prebuilt">` +
  category({
    open: true,
    icon: "fa-regular fa-eye",
    title: "Computer Vision",
    cards: [
      industryCard({
        href: "/construction-2/",
        icon: "fa-solid fa-helmet-safety",
        title: "Construction",
        description:
          "Detect hazards, protect workers and improve site visibility.",
      }),
      industryCard({
        href: "/manufacturing/",
        icon: "fa-solid fa-industry",
        title: "Manufacturing",
        description:
          "Automate visual inspection and improve production quality.",
      }),
      industryCard({
        href: "/smart-cities/",
        icon: "fa-solid fa-city",
        title: "Smart Cities",
        description:
          "Improve urban monitoring, mobility and public services.",
      }),
      industryCard({
        href: "/security-surveillance/",
        icon: "fa-solid fa-shield-halved",
        title: "Security &amp; Surveillance",
        description:
          "Detect threats and automate intelligent video monitoring.",
      }),
      industryCard({
        href: "/media-entertainment/",
        icon: "fa-solid fa-film",
        title: "Media &amp; Entertainment",
        description:
          "Analyze visual content and automate media workflows.",
      }),
    ],
  }) +
  category({
    icon: "fa-solid fa-microphone-lines",
    title: "Audio Intelligence",
    cards: [
      industryCard({
        href: "/voice-intelligence/",
        icon: "fa-solid fa-headset",
        title: "Voice Intelligence",
        description:
          "Understand conversations, intent and voice interactions.",
      }),
      industryCard({
        href: "/industrial-acoustic-monitoring/",
        icon: "fa-solid fa-wave-square",
        title: "Industrial Acoustic Monitoring",
        description:
          "Detect equipment anomalies through intelligent sound analysis.",
      }),
    ],
  }) +
  category({
    icon: "fa-solid fa-clock",
    title: "Time Series",
    cards: [
      industryCard({
        href: "/predictive-analytics/",
        icon: "fa-solid fa-chart-line",
        title: "Predictive Analytics",
        description: "Forecast trends and detect operational anomalies.",
      }),
    ],
  }) +
  category({
    icon: "fa-solid fa-robot",
    title: "Agentic AI",
    cards: [
      industryCard({
        href: "/enterprise-ai-agents/",
        icon: "fa-solid fa-building",
        title: "Enterprise AI Agents",
        description:
          "Deploy intelligent agents across enterprise operations.",
      }),
    ],
  }) +
  `</div>` +
  `<div class="deepedge-mm-mega-content" data-mm-content="custom" hidden>` +
  customDevCards() +
  `</div></div></div>`;
