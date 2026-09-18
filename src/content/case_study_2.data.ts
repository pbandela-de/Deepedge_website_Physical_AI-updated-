import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light cshub-hero">
  <div class="de-inner">
    <h1>Computer vision case studies</h1>
    <p class="cshub-lede">AI solutions built to solve real-world challenges: precision agriculture, robotic perception, embedded monitoring, and autonomous aviation. Each study covers the computer vision and edge AI work DeepEdge delivered, from imagery and models through deployment constraints.</p>
    <p class="cshub-related">Related pages: <a href="/construction-2/">Construction computer vision</a>, <a href="/manufacturing/">Manufacturing</a>, <a href="/blog/">Insights from the edge</a></p>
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
      <article class="cshub-row cshub-row-lead" id="cs-tab-1" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/precision-weed-detection-agriculture/">
          <img src="/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif" alt="Precision weed detection in agriculture">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/precision-weed-detection-agriculture/">Precision Weed Detection in Agriculture</a></h2>
          <p>DeepEdge developed a computer vision solution that identifies crops and weeds from agricultural field imagery, enabling AI-powered precision weeding and integration with autonomous farming equipment.</p>
          <a href="/case-studies/precision-weed-detection-agriculture/" class="de-btn de-btn-primary">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-2" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/drone-red-rice-detection/">
          <img src="/wp-content/uploads/2026/07/edge-ai-industries-16-9-ratio.jpg" alt="AI-powered red rice detection">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/drone-red-rice-detection/">AI-Powered Red Rice Detection</a></h2>
          <p>DeepEdge developed a drone-based computer vision solution using RGB and multispectral imagery to identify red rice across agricultural fields and provide geospatial intelligence for field-level intervention.</p>
          <a href="/case-studies/drone-red-rice-detection/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-3" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/corn-plant-counting-yield-forecasting/">
          <img src="/wp-content/uploads/2026/07/photo-1551288049-bebda4e38f71.webp" alt="AI plant counting for yield forecasting">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/corn-plant-counting-yield-forecasting/">AI Plant Counting for Yield Forecasting</a></h2>
          <p>DeepEdge developed a computer vision workflow to automate corn plant counting and support yield forecasting across different agricultural environments, growth stages and field conditions.</p>
          <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-4" data-cshub-domain="agriculture" role="listitem">
        <a class="cshub-media" href="/case-studies/citrus-disease-detection/">
          <img src="/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif" alt="AI-powered citrus disease detection">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Agriculture</p>
          <h2><a href="/case-studies/citrus-disease-detection/">AI-Powered Citrus Disease Detection</a></h2>
          <p>DeepEdge developed an AI-powered visual inspection solution for detecting citrus diseases and monitoring plant health using imagery collected from multiple agricultural sources.</p>
          <a href="/case-studies/citrus-disease-detection/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-5" data-cshub-domain="robotics" role="listitem">
        <a class="cshub-media" href="/case-studies/eyelash-extension-robotics/">
          <img src="/wp-content/uploads/2026/07/16964.jpg" alt="Computer vision for eyelash extension robotics">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Robotics</p>
          <h2><a href="/case-studies/eyelash-extension-robotics/">Computer Vision for Eyelash Extension Robotics</a></h2>
          <p>DeepEdge developed a multi-model computer vision and reinforcement learning system to enable precise perception and robotic control for an automated eyelash extension system.</p>
          <a href="/case-studies/eyelash-extension-robotics/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-6" data-cshub-domain="embedded" role="listitem">
        <a class="cshub-media" href="/case-studies/smart-baby-monitoring/">
          <img src="/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif" alt="AI-powered smart baby monitoring">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Embedded AI</p>
          <h2><a href="/case-studies/smart-baby-monitoring/">AI-Powered Smart Baby Monitoring</a></h2>
          <p>DeepEdge developed an embedded AI solution combining computer vision and audio intelligence for real-time baby detection, sound classification and wake-word detection on low-power edge hardware.</p>
          <a href="/case-studies/smart-baby-monitoring/" class="cshub-more">Read more</a>
        </div>
      </article>
      <article class="cshub-row" id="cs-tab-7" data-cshub-domain="aviation" role="listitem">
        <a class="cshub-media" href="/case-studies/uav-perception-ai/">
          <img src="/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif" alt="AI perception for autonomous aviation">
        </a>
        <div class="cshub-copy">
          <p class="cshub-domain">Aviation</p>
          <h2><a href="/case-studies/uav-perception-ai/">AI Perception for Autonomous Aviation</a></h2>
          <p>DeepEdge developed a computer vision perception stack for autonomous aviation, combining runway localization, airborne object detection, navigation and object tracking for GPS-denied environments.</p>
          <a href="/case-studies/uav-perception-ai/" class="cshub-more">Read more</a>
        </div>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-section de-light de-pad cshub-cta">
  <div class="de-inner cshub-cta-inner">
    <h2>Build the next computer vision system with DeepEdge</h2>
    <p>Talk with the team about dataset work, model development, edge deployment, or a production perception stack for your environment.</p>
    <div class="cshub-cta-actions">
      <a href="#contact-form" class="de-btn de-btn-primary">Discuss a project</a>
      <a href="/#platform" class="de-btn de-btn-white">Explore the platform</a>
    </div>
  </div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
