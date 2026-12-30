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

type IndustryDef = {
  id: string;
  href: string;
  icon: string;
  title: string;
  /** Each links to the industry page's capabilities section. */
  useCases: string[];
};

type ModalityId = "vision" | "audio" | "time" | "agentic";

/** Mirrors homepage Industry Showcase (`deepedgeData` in home_aug.data.ts). */
const PREBUILT_BY_MODALITY: Record<ModalityId, IndustryDef[]> = {
  vision: [
    {
      id: "construction",
      href: "/construction/",
      icon: "fa-solid fa-helmet-safety",
      title: "Construction",
      useCases: [
        "Safety monitoring",
        "Progress tracking",
        "Quality control",
      ],
    },
    {
      id: "manufacturing",
      href: "/manufacturing/",
      icon: "fa-solid fa-industry",
      title: "Manufacturing",
      useCases: [
        "Automated Quality Control",
        "Predictive Maintenance",
        "Worker Safety Monitoring",
      ],
    },
    {
      id: "smart-cities",
      href: "/smart-cities/",
      icon: "fa-solid fa-city",
      title: "Smart cities",
      useCases: [
        "Intelligent Traffic Management",
        "Public Safety Monitoring",
        "Smart Parking Management",
      ],
    },
    {
      id: "security",
      href: "/security-surveillance/",
      icon: "fa-solid fa-shield-halved",
      title: "Security and surveillance",
      useCases: [
        "Intrusion &amp; Threat Detection",
        "Secure Access Control",
        "Crowd &amp; Anomaly Detection",
      ],
    },
    {
      id: "media",
      href: "/media-entertainment/",
      icon: "fa-solid fa-film",
      title: "Media and entertainment",
      useCases: [
        "Automated Content Moderation",
        "Live Sports &amp; Event Analysis",
        "Intelligent Video Tagging",
      ],
    },
  ],
  audio: [
    {
      id: "voice-intelligence",
      href: "/voice-intelligence/",
      icon: "fa-solid fa-headset",
      title: "Voice Intelligence",
      useCases: [
        "Conversation Understanding",
        "Intent Recognition",
        "Edge Voice Processing",
      ],
    },
    {
      id: "industrial-acoustic-monitoring",
      href: "/industrial-acoustic-monitoring/",
      icon: "fa-solid fa-wave-square",
      title: "Industrial Acoustic Monitoring",
      useCases: [
        "Predictive Maintenance",
        "Equipment Monitoring",
        "Process Optimization",
      ],
    },
  ],
  time: [
    {
      id: "predictive-analytics",
      href: "/predictive-analytics/",
      icon: "fa-solid fa-chart-line",
      title: "Predictive Analytics",
      useCases: [
        "Trend Forecasting",
        "Anomaly Detection",
        "Operational Analytics",
      ],
    },
  ],
  agentic: [
    {
      id: "enterprise-ai-agents",
      href: "/enterprise-ai-agents/",
      icon: "fa-solid fa-robot",
      title: "Enterprise AI Agents",
      useCases: [
        "Intelligent Agents",
        "Enterprise Operations",
        "Agentic Workflows",
      ],
    },
  ],
};

const MODALITY_META: {
  id: ModalityId;
  icon: string;
  title: string;
}[] = [
  { id: "vision", icon: "fa-regular fa-eye", title: "Vision" },
  { id: "audio", icon: "fa-solid fa-microphone-lines", title: "Audio" },
  { id: "time", icon: "fa-solid fa-clock", title: "Time series" },
  { id: "agentic", icon: "fa-solid fa-robot", title: "Agentic workflows" },
];

const DEFAULT_MODALITY: ModalityId = "vision";

/** Modality and industry pickers share markup; `attr` tells them apart. */
function selectBtn(
  className: string,
  attr: string,
  opts: { id: string; icon: string; title: string },
  active: boolean
) {
  const activeClass = active ? " deepedge-mm-is-active" : "";
  return (
    `<button type="button" class="${className}${activeClass}" ${attr}="${opts.id}" aria-pressed="${active}">` +
    `<span class="deepedge-mm-list-icon" aria-hidden="true"><i class="${opts.icon}"></i></span>` +
    `<span class="deepedge-mm-list-label">${opts.title}</span></button>`
  );
}

function useCasePane(opts: IndustryDef, active: boolean) {
  const hidden = active ? "" : " hidden";
  const href = `${opts.href}#${opts.href.slice(1, -1)}-capabilities`;
  const cases = opts.useCases
    .map(
      (title) =>
        `<a href="${href}" class="deepedge-mm-usecase-link">${title}</a>`
    )
    .join("");
  return (
    `<div class="deepedge-mm-usecase-pane"${hidden} data-mm-industry-pane="${opts.id}">` +
    `<div class="deepedge-mm-usecase-list">${cases}</div>` +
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
        "Engineering support for data, labeling, training, evaluation, deployment, and device testing.",
    }) +
    industryCard({
      href: "/services/data-annotation/",
      icon: "fa-solid fa-tags",
      title: "Data annotation and labeling",
      description:
        "Human-reviewed annotation delivered as dataset versions ready for training.",
    }) +
    industryCard({
      href: "/hardware/",
      icon: "fa-solid fa-microchip",
      title: "Hardware evaluation",
      description:
        "Measure model performance on target hardware before choosing deployment devices.",
    }) +
    `</div>` +
    `<a href="/#pmProcess" class="deepedge-mm-process-link">See the engineering process</a>`
  );
}

/** Pre-built pane: By Industry | Modality | Use Cases (modality-scoped). */
function prebuiltColumns() {
  const modalityBtns = MODALITY_META.map((mod) =>
    selectBtn(
      "deepedge-mm-list-link deepedge-mm-modality-btn",
      "data-mm-modality",
      mod,
      mod.id === DEFAULT_MODALITY
    )
  );

  const industryGroups = MODALITY_META.map((mod) => {
    const industries = PREBUILT_BY_MODALITY[mod.id];
    const hidden = mod.id === DEFAULT_MODALITY ? "" : " hidden";
    const btns = industries.map((ind, i) =>
      selectBtn("deepedge-mm-industry-btn", "data-mm-industry", ind, i === 0)
    );
    return (
      `<div class="deepedge-mm-column-list" role="group" aria-label="${mod.title} industries" data-mm-modality-industries="${mod.id}"${hidden}>` +
      btns.join("") +
      `</div>`
    );
  });

  const useCaseGroups = MODALITY_META.map((mod) => {
    const industries = PREBUILT_BY_MODALITY[mod.id];
    const hidden = mod.id === DEFAULT_MODALITY ? "" : " hidden";
    const panes = industries.map((ind, i) => useCasePane(ind, i === 0)
    );
    return (
      `<div data-mm-modality-usecases="${mod.id}"${hidden}>` +
      panes.join("") +
      `</div>`
    );
  });

  return (
    `<div class="deepedge-mm-columns deepedge-mm-columns--prebuilt">` +
    `<div class="deepedge-mm-column deepedge-mm-column--industries">` +
    `<h4 class="deepedge-mm-column-title">By industry</h4>` +
    industryGroups.join("") +
    `<a href="/#industry-showcase" class="deepedge-mm-showcase-link" data-mm-showcase data-de-target="${DEFAULT_MODALITY}">Explore Industry Showcase</a>` +
    `</div>` +
    `<div class="deepedge-mm-column deepedge-mm-column--modality">` +
    `<h4 class="deepedge-mm-column-title">By modality</h4>` +
    `<div class="deepedge-mm-column-list" role="group" aria-label="Modalities">` +
    modalityBtns.join("") +
    `</div>` +
    `</div>` +
    `<div class="deepedge-mm-column deepedge-mm-column--usecases">` +
    `<h4 class="deepedge-mm-column-title">Use cases</h4>` +
    useCaseGroups.join("") +
    `</div></div>`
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
  `<span> Engineering </span></button></div>` +
  `<div class="deepedge-mm-mega-right">` +
  `<div class="deepedge-mm-mega-content" data-mm-content="prebuilt">` +
  prebuiltColumns() +
  `</div>` +
  `<div class="deepedge-mm-mega-content" data-mm-content="custom" hidden>` +
  customDevCards() +
  `</div></div></div>`;
