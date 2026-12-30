import type { MigratedPageData } from "@/components/WidgetPage";
export type SolutionCapability = {
  title: string;
  copy: string;
  image: string;
  alt: string;
};

export type SolutionHeroMedia =
  | { kind: "video"; src: string; poster: string }
  | { kind: "image"; src: string; alt: string };

const SOLUTION_PILL_ICON: Record<string, string> = {
  construction: "fas fa-helmet-safety",
  manufacturing: "fas fa-industry",
  "smart-cities": "fas fa-city",
  "security-surveillance": "fas fa-shield-halved",
  "media-entertainment": "fas fa-film",
  "voice-intelligence": "fas fa-headset",
  "industrial-acoustic-monitoring": "fas fa-wave-square",
  "predictive-analytics": "fas fa-chart-line",
  "enterprise-ai-agents": "fas fa-robot",
};

export type SolutionRelatedStudy = {
  href: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
};

export type SolutionPageContent = {
  slug: string;
  pill: string;
  titleHtml: string;
  introTitle: string;
  introCopy: string;
  capabilitiesSubtitle: string;
  capabilities: SolutionCapability[];
  hero: SolutionHeroMedia;
  relatedStudy?: SolutionRelatedStudy;
};

function relatedStudyHtml(study: SolutionRelatedStudy | undefined): string {
  if (!study) {
    return `<p class="cs-intro">Browse published DeepEdge case studies from the field problem to a model in production.</p>
    <p><a href="/case-studies/" class="de-btn de-btn-primary">Browse case studies</a></p>`;
  }
  return `<div class="cs-cases">
      <div class="cs-panels">
        <div class="cs-panel active">
          <div class="cs-panel-media"><img src="${study.image}" alt="${study.alt}"></div>
          <div class="cs-panel-copy">
            <h3>${study.title}</h3>
            <p>${study.copy}</p>
            <a href="${study.href}" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
      </div>
    </div>`;
}

function heroMediaHtml(hero: SolutionHeroMedia): string {
  if (hero.kind === "video") {
    return `<video class="c2-hero-video" autoplay muted loop playsinline poster="${hero.poster}">
      <source src="${hero.src}" type="video/mp4">
    </video>`;
  }
  return `<img src="${hero.src}" alt="${hero.alt}">`;
}

function capabilitiesHtml(items: SolutionCapability[]): string {
  return items
    .map((item, i) => {
      const reverse = i % 2 === 1 ? " reverse" : "";
      return `<div class="vf-show${reverse}">
        <div class="vf-show-image">
          <img src="${item.image}" alt="${item.alt}">
        </div>
        <div class="vf-show-copy">
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </div>
      </div>`;
    })
    .join("\n      ");
}

export function solutionPageData(page: SolutionPageContent): MigratedPageData {
  const capId = `${page.slug}-capabilities`;
  const casesId = `${page.slug}-case-studies`;
  return {
    widgets: [
      `<section class="c2-hero">
  <div class="c2-hero-photo">
    ${heroMediaHtml(page.hero)}
    <div class="c2-hero-fade" aria-hidden="true"></div>
    <div class="c2-hero-overlay">
      <div class="de-inner">
        <a class="c2-back" href="/#industry-showcase"><i class="fas fa-arrow-left" aria-hidden="true"></i><span>Back to Solutions</span></a>
        <div class="c2-hero-copy">
          <span class="c2-pill">${
            SOLUTION_PILL_ICON[page.slug]
              ? `<i class="${SOLUTION_PILL_ICON[page.slug]}" aria-hidden="true"></i>`
              : ""
          }${page.pill}</span>
          <h1>${page.titleHtml}</h1>
          <a href="#contact-form" class="de-btn de-btn-primary">Book a technical demo <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  </div>
  <div class="c2-hero-intro">
    <div class="de-inner">
      <h2>${page.introTitle}</h2>
      <p>${page.introCopy}</p>
    </div>
  </div>
</section>`,
      `<section class="de-section de-light de-pad" id="${capId}">
  <div class="de-inner">
    <div class="c2-section-head">
      <p class="c2-label">CAPABILITIES</p>
      <h2 class="de-title">Use cases for this solution</h2>
      <p class="de-subtitle">${page.capabilitiesSubtitle}</p>
    </div>
    <div class="vf-showcase">
      ${capabilitiesHtml(page.capabilities)}
    </div>
  </div>
</section>`,
      `<section class="de-section de-white de-pad c2-cases-section" id="${casesId}">
  <div class="de-inner">
    <div class="c2-section-head">
      <p class="c2-label">CASE STUDY</p>
      <h2 class="de-title">Related DeepEdge case studies</h2>
      <p class="cs-intro">${
        page.relatedStudy
          ? "Closest published proof for this solution."
          : "These projects show how DeepEdge work moves from the field to a model in production."
      }</p>
    </div>
    ${relatedStudyHtml(page.relatedStudy)}
  </div>
</section>`,
    ],
    scripts: [],
    supplement: "",
  };
}
