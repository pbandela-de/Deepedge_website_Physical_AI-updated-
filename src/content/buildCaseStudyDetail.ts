import type { MigratedPageData } from "@/components/WidgetPage";

export type CaseStudyDetailContent = {
  backHref: string;
  kicker: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  challengeLead?: string;
  solutions: { title: string; copy: string }[];
  pipeline: string[];
  stack: string[];
  capabilities: { title: string; copy: string }[];
  lifecycleTitle: string;
  lifecycle: string[];
  lifecycleCopy: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaCopy: string;
};

function pipelineHtml(steps: string[]) {
  return steps
    .flatMap((title, i) => {
      const node = `<div class="de-architecture-node">
                <div class="de-node-title">${title}</div>
            </div>`;
      if (i === steps.length - 1) return [node];
      return [node, `<div class="de-architecture-arrow" aria-hidden="true"></div>`];
    })
    .join("\n            ");
}

export function buildCaseStudyDetail(c: CaseStudyDetailContent): MigratedPageData {
  const lifeClass = c.lifecycle.length > 5 ? " de-weed-life-wide" : "";
  return {
    widgets: [
      `<section class="de-section de-light de-weed-intro">
    <div class="de-inner de-weed-intro-grid">
        <div class="de-weed-intro-copy">
            <a href="${c.backHref}" class="de-back">
                <span aria-hidden="true">←</span>
                <span>Back to Case Studies</span>
            </a>
            <p class="de-weed-kicker">${c.kicker}</p>
            <h1>${c.title}</h1>
            <p class="de-weed-lede">${c.intro}</p>
        </div>
        <div class="de-weed-media">
            <img src="${c.image}" alt="${c.imageAlt}">
        </div>
    </div>
</section>`,
      `<section class="de-section de-weed-challenge">
    <div class="de-inner">
        <h2 class="de-title de-weed-center">The Challenge</h2>
        ${c.challengeLead ? `<p class="de-weed-challenge-lead">${c.challengeLead}</p>` : ""}
        <div class="de-weed-challenge-grid">
            ${c.challenges
              .map(
                (item) => `<article class="de-weed-challenge-card">
                <span class="de-weed-info" aria-hidden="true"><i class="fas fa-circle-info"></i></span>
                <p>${item}</p>
            </article>`
              )
              .join("\n            ")}
        </div>
    </div>
</section>`,
      `<section class="de-section de-white de-weed-solution">
    <div class="de-inner">
        <h2 class="de-title de-weed-center">Solution Developed</h2>
        <div class="de-weed-steps">
            ${c.solutions
              .map(
                (step, i) => `<article class="de-weed-step">
                <span class="de-weed-step-num">${i + 1}</span>
                <h3>${step.title}</h3>
                <p>${step.copy}</p>
            </article>`
              )
              .join("\n            ")}
        </div>
    </div>
</section>`,
      `<section class="de-deployment-section de-weed-pipeline">
    <div class="de-deployment-inner">
        <h2 class="de-approach-title">AI Solution Pipeline</h2>
        <div class="de-architecture-box">
            ${pipelineHtml(c.pipeline)}
        </div>
    </div>
</section>`,
      `<section class="de-section de-light de-weed-split">
    <div class="de-inner de-weed-split-grid">
        <div>
            <h2 class="de-title">AI Capabilities</h2>
            <div class="de-weed-caps">
                ${c.capabilities
                  .map(
                    (cap) => `<article>
                    <h3>${cap.title}</h3>
                    <p>${cap.copy}</p>
                </article>`
                  )
                  .join("\n                ")}
            </div>
        </div>
        <aside class="de-weed-stack">
            <h2>Technology Stack</h2>
            <div class="de-tags">
                ${c.stack.map((tag) => `<span class="de-tag">${tag}</span>`).join("\n                ")}
            </div>
        </aside>
    </div>
</section>`,
      `<section class="de-section de-light de-padding${lifeClass}">
    <div class="de-inner de-life-section-system">
        <div class="de-center">
            <h2 class="de-title">${c.lifecycleTitle}</h2>
            <p class="de-subtitle">${c.lifecycleCopy}</p>
        </div>
        <div class="de-life">
            ${c.lifecycle
              .map(
                (step) =>
                  `<div class="de-life-item"><div class="de-life-card"><strong>${step}</strong></div></div>`
              )
              .join("\n            ")}
        </div>
    </div>
</section>`,
      `<section class="de-section de-light de-final-section">
    <div class="de-final-wrap">
        <div class="de-inner">
            <div class="de-final-cta">
                <div class="de-approach-label">${c.ctaEyebrow}</div>
                <h2>${c.ctaTitle}</h2>
                <p>${c.ctaCopy}</p>
                <div class="de-final-buttons">
                    <a href="#contact-form" class="de-button de-button-white">Talk to Our AI Engineering Team</a>
                </div>
            </div>
        </div>
    </div>
</section>`,
    ],
    scripts: [],
    supplement: "",
  };
}
