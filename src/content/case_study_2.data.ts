import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light cshub-hero">
  <div class="de-inner">
    <h1>Physical AI case studies</h1>
    <p class="cshub-lede">Selected engagements across agriculture, robotics, embedded devices, and aviation. Each study summarizes problem constraints, what was built, the pipeline, stack, and lifecycle stages from Data through Deploy.</p>
    <p class="cshub-related">Related: <a href="/#platform">Platform</a>, <a href="/services/">Custom AI Engineering</a>, <a href="/hardware/">Hardware</a>, <a href="/blog/">Insights</a></p>
    <a href="#case-studies-index" class="de-btn de-btn-primary">Browse studies</a>
  </div>
</section>`,
    `<section class="de-section de-white de-pad cshub-index" id="case-studies-index">
  <div class="de-inner cshub-layout">
    <aside class="cshub-rail">
      <p class="cshub-rail-title" id="cshub-filter-label">Domain</p>
      <div class="cshub-filters" role="group" aria-labelledby="cshub-filter-label">
        <button type="button" class="cshub-filter is-active" data-cshub-filter="all" aria-pressed="true">All studies</button>
        <button type="button" class="cshub-filter" data-cshub-filter="agriculture" aria-pressed="false">Agriculture</button>
        <button type="button" class="cshub-filter" data-cshub-filter="robotics" aria-pressed="false">Robotics</button>
        <button type="button" class="cshub-filter" data-cshub-filter="embedded" aria-pressed="false">Embedded AI</button>
        <button type="button" class="cshub-filter" data-cshub-filter="aviation" aria-pressed="false">Aviation</button>
      </div>
    </aside>
    <div class="cshub-list" role="list">
      <article class="cshub-row" id="cs-tab-1" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/precision-weed-detection-agriculture/">
          <img src="/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif" alt="Precision weed detection in agriculture">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/precision-weed-detection-agriculture/">Precision weed detection in agriculture</a></h2>
          <p>Custom CNNs for crop vs weed identification from tractor RGB imagery, optimized and Deployed on NVIDIA Jetson for robotic sprayer and weeder integration.</p>
          <a href="/case-studies/precision-weed-detection-agriculture/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-2" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/drone-red-rice-detection/">
          <img src="/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg" alt="Red rice detection from drone imagery">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/drone-red-rice-detection/">Red rice detection from drone imagery</a></h2>
          <p>RGB and multispectral drone capture into a multimodal CNN, with geotagged heatmaps and field workflow integration.</p>
          <a href="/case-studies/drone-red-rice-detection/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-3" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/corn-plant-counting-yield-forecasting/">
          <img src="/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp" alt="Corn plant counting for yield forecasting">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/corn-plant-counting-yield-forecasting/">Corn plant counting for yield forecasting</a></h2>
          <p>Automated corn plant counting with dataset QA, Train, and hybrid edge/cloud Deploy to support yield forecasting.</p>
          <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-4" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/citrus-disease-detection/">
          <img src="/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif" alt="Citrus disease detection from multi-source imagery">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/citrus-disease-detection/">Citrus disease detection from multi-source imagery</a></h2>
          <p>Multi-source visual inspection for citrus disease and pest symptoms, with edge Deploy and offline-oriented sync for remote farms.</p>
          <a href="/case-studies/citrus-disease-detection/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-5" data-cshub-domain="robotics" role="listitem">
        <a class="cshub-media" href="/case-studies/eyelash-extension-robotics/">
          <img src="/wp-content/uploads/2026/07/16964.jpg" alt="Computer vision for eyelash extension robotics">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Robotics</p>
          <h2><a href="/case-studies/eyelash-extension-robotics/">Computer vision for eyelash extension robotics</a></h2>
          <p>Multi-model stereo vision and Actor-Critic reinforcement learning for perception and robotic prong positioning.</p>
          <a href="/case-studies/eyelash-extension-robotics/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-6" data-cshub-domain="embedded" role="listitem">
        <a class="cshub-media" href="/case-studies/smart-baby-monitoring/">
          <img src="/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif" alt="Smart baby monitoring on embedded hardware">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Embedded AI</p>
          <h2><a href="/case-studies/smart-baby-monitoring/">Smart baby monitoring on embedded hardware</a></h2>
          <p>Vision + audio models (YOLOv5s, MobileNetV3) optimized with quantization and sparsification for Ambarella CV28 Deploy.</p>
          <a href="/case-studies/smart-baby-monitoring/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-7" data-cshub-domain="aviation" role="listitem">
        <a class="cshub-media" href="/case-studies/uav-perception-ai/">
          <img src="/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif" alt="UAV perception for autonomous aviation">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Aviation</p>
          <h2><a href="/case-studies/uav-perception-ai/">UAV perception for autonomous aviation</a></h2>
          <p>Runway localization, airborne object detection, visual mapping, tracking, and re-identification for GPS-denied conditions.</p>
          <a href="/case-studies/uav-perception-ai/" class="cshub-more">Read more</a>
        </div>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-section de-light de-pad cshub-cta">
  <div class="de-inner cshub-cta-inner">
    <h2>Need a similar Physical AI path?</h2>
    <p>Discuss dataset work, Label, Train, Evaluate, hardware-aware optimization, and Deploy for your environment—or engage a Custom AI Engineering POD.</p>
    <div class="cshub-cta-actions">
      <a href="#contact-form" class="de-btn de-btn-primary">Discuss Engineering Scope</a>
      <a href="/#platform" class="de-btn de-btn-white">Explore the platform</a>
    </div>
  </div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
