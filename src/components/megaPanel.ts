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
  useCases: { href: string; title: string }[];
};

type ModalityId = "vision" | "audio" | "time" | "agentic";

/** Mirrors homepage Industry Showcase (`deepedgeData` in home_aug.data.ts). */
const PREBUILT_BY_MODALITY: Record<ModalityId, IndustryDef[]> = {
  vision: [
    {
      id: "construction",
      href: "/construction-2/",
      icon: "fa-solid fa-helmet-safety",
      title: "Construction",
      useCases: [
        {
          href: "/construction-2/#construction-capabilities",
          title: "Safety Monitoring",
        },
        {
          href: "/construction-2/#construction-capabilities",
          title: "Progress Tracking",
        },
        {
          href: "/construction-2/#construction-capabilities",
          title: "Quality Control",
        },
      ],
    },
    {
      id: "manufacturing",
      href: "/manufacturing/",
      icon: "fa-solid fa-industry",
      title: "Manufacturing",
      useCases: [
        {
          href: "/manufacturing/#manufacturing-capabilities",
          title: "Automated Quality Control",
        },
        {
          href: "/manufacturing/#manufacturing-capabilities",
          title: "Predictive Maintenance",
        },
        {
          href: "/manufacturing/#manufacturing-capabilities",
          title: "Worker Safety Monitoring",
        },
      ],
    },
    {
      id: "smart-cities",
      href: "/smart-cities/",
      icon: "fa-solid fa-city",
      title: "Smart Cities",
      useCases: [
        {
          href: "/smart-cities/#smart-cities-capabilities",
          title: "Intelligent Traffic Management",
        },
        {
          href: "/smart-cities/#smart-cities-capabilities",
          title: "Public Safety Monitoring",
        },
        {
          href: "/smart-cities/#smart-cities-capabilities",
          title: "Smart Parking Management",
        },
      ],
    },
    {
      id: "security",
      href: "/security-surveillance/",
      icon: "fa-solid fa-shield-halved",
      title: "Security &amp; Surveillance",
      useCases: [
        {
          href: "/security-surveillance/#security-surveillance-capabilities",
          title: "Intrusion &amp; Threat Detection",
        },
        {
          href: "/security-surveillance/#security-surveillance-capabilities",
          title: "Secure Access Control",
        },
        {
          href: "/security-surveillance/#security-surveillance-capabilities",
          title: "Crowd &amp; Anomaly Detection",
        },
      ],
    },
    {
      id: "media",
      href: "/media-entertainment/",
      icon: "fa-solid fa-film",
      title: "Media &amp; Entertainment",
      useCases: [
        {
          href: "/media-entertainment/#media-entertainment-capabilities",
          title: "Automated Content Moderation",
        },
        {
          href: "/media-entertainment/#media-entertainment-capabilities",
          title: "Live Sports &amp; Event Analysis",
        },
        {
          href: "/media-entertainment/#media-entertainment-capabilities",
          title: "Intelligent Video Tagging",
        },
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
        {
          href: "/voice-intelligence/#voice-intelligence-capabilities",
          title: "Conversation Understanding",
        },
        {
          href: "/voice-intelligence/#voice-intelligence-capabilities",
          title: "Intent Recognition",
        },
        {
          href: "/voice-intelligence/#voice-intelligence-capabilities",
          title: "Edge Voice Processing",
        },
      ],
    },
    {
      id: "industrial-acoustic-monitoring",
      href: "/industrial-acoustic-monitoring/",
      icon: "fa-solid fa-wave-square",
      title: "Industrial Acoustic Monitoring",
      useCases: [
        {
          href: "/industrial-acoustic-monitoring/#industrial-acoustic-monitoring-capabilities",
          title: "Predictive Maintenance",
        },
        {
          href: "/industrial-acoustic-monitoring/#industrial-acoustic-monitoring-capabilities",
          title: "Equipment Monitoring",
        },
        {
          href: "/industrial-acoustic-monitoring/#industrial-acoustic-monitoring-capabilities",
          title: "Process Optimization",
        },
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
        {
          href: "/predictive-analytics/#predictive-analytics-capabilities",
          title: "Trend Forecasting",
        },
        {
          href: "/predictive-analytics/#predictive-analytics-capabilities",
          title: "Anomaly Detection",
        },
        {
          href: "/predictive-analytics/#predictive-analytics-capabilities",
          title: "Operational Analytics",
        },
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
        {
          href: "/enterprise-ai-agents/#enterprise-ai-agents-capabilities",
          title: "Intelligent Agents",
        },
        {
          href: "/enterprise-ai-agents/#enterprise-ai-agents-capabilities",
          title: "Enterprise Operations",
        },
        {
          href: "/enterprise-ai-agents/#enterprise-ai-agents-capabilities",
          title: "Agentic Workflows",
        },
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
  { id: "agentic", icon: "fa-solid fa-robot", title: "Agentic" },
];

const DEFAULT_MODALITY: ModalityId = "vision";

function modalitySelectBtn(opts: {
  id: ModalityId;
  icon: string;
  title: string;
  active?: boolean;
}) {
  const activeClass = opts.active ? " deepedge-mm-is-active" : "";
  return (
    `<button type="button" class="deepedge-mm-list-link deepedge-mm-modality-btn${activeClass}" data-mm-modality="${opts.id}" aria-pressed="${opts.active ? "true" : "false"}">` +
    `<span class="deepedge-mm-list-icon" aria-hidden="true"><i class="${opts.icon}"></i></span>` +
    `<span class="deepedge-mm-list-label">${opts.title}</span></button>`
  );
}

function industrySelectBtn(opts: IndustryDef & { active?: boolean }) {
  const activeClass = opts.active ? " deepedge-mm-is-active" : "";
  return (
    `<button type="button" class="deepedge-mm-industry-btn${activeClass}" data-mm-industry="${opts.id}" aria-pressed="${opts.active ? "true" : "false"}">` +
    `<span class="deepedge-mm-list-icon" aria-hidden="true"><i class="${opts.icon}"></i></span>` +
    `<span class="deepedge-mm-list-label">${opts.title}</span></button>`
  );
}

function useCasePane(opts: IndustryDef & { active?: boolean }) {
  const hidden = opts.active ? "" : " hidden";
  const cases = opts.useCases
    .map(
      (uc) =>
        `<a href="${uc.href}" class="deepedge-mm-usecase-link">${uc.title}</a>`
    )
    .join("");
  return (
    `<div class="deepedge-mm-usecase-pane"${hidden} data-mm-industry-pane="${opts.id}">` +
    `<div class="deepedge-mm-usecase-pane-head">` +
    `<span class="deepedge-mm-usecase-pane-label">${opts.title}</span>` +
    `<a href="${opts.href}" class="deepedge-mm-usecase-pane-view">View page</a>` +
    `</div>` +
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

/** Pre-built pane: Modality | By Industry | Use Cases (modality-scoped). */
function prebuiltColumns() {
  const modalityBtns = MODALITY_META.map((mod) =>
    modalitySelectBtn({
      ...mod,
      active: mod.id === DEFAULT_MODALITY,
    })
  );

  const industryGroups = MODALITY_META.map((mod) => {
    const industries = PREBUILT_BY_MODALITY[mod.id];
    const defaultId = industries[0].id;
    const hidden = mod.id === DEFAULT_MODALITY ? "" : " hidden";
    const btns = industries.map((ind) =>
      industrySelectBtn({ ...ind, active: ind.id === defaultId })
    );
    return (
      `<div class="deepedge-mm-column-list" role="group" aria-label="${mod.title} industries" data-mm-modality-industries="${mod.id}"${hidden}>` +
      btns.join("") +
      `</div>`
    );
  });

  const useCaseGroups = MODALITY_META.map((mod) => {
    const industries = PREBUILT_BY_MODALITY[mod.id];
    const defaultId = industries[0].id;
    const hidden = mod.id === DEFAULT_MODALITY ? "" : " hidden";
    const panes = industries.map((ind) =>
      useCasePane({ ...ind, active: ind.id === defaultId })
    );
    return (
      `<div data-mm-modality-usecases="${mod.id}"${hidden}>` +
      panes.join("") +
      `</div>`
    );
  });

  return (
    `<div class="deepedge-mm-columns deepedge-mm-columns--prebuilt">` +
    `<div class="deepedge-mm-column deepedge-mm-column--modality">` +
    `<h4 class="deepedge-mm-column-title">Modality</h4>` +
    `<div class="deepedge-mm-column-list" role="group" aria-label="Modalities">` +
    modalityBtns.join("") +
    `</div>` +
    `<a href="/#industry-showcase" class="deepedge-mm-showcase-link" data-mm-showcase data-de-target="${DEFAULT_MODALITY}">Explore Industry Showcase</a>` +
    `</div>` +
    `<div class="deepedge-mm-column deepedge-mm-column--industries">` +
    `<h4 class="deepedge-mm-column-title">By Industry</h4>` +
    industryGroups.join("") +
    `</div>` +
    `<div class="deepedge-mm-column deepedge-mm-column--usecases">` +
    `<h4 class="deepedge-mm-column-title">Use Cases</h4>` +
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
  `<span> Custom AI Development </span></button></div>` +
  `<div class="deepedge-mm-mega-right">` +
  `<div class="deepedge-mm-mega-content" data-mm-content="prebuilt">` +
  prebuiltColumns() +
  `</div>` +
  `<div class="deepedge-mm-mega-content" data-mm-content="custom" hidden>` +
  customDevCards() +
  `</div></div></div>`;
