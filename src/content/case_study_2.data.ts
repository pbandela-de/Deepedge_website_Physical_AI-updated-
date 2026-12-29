import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light">
<div class="de-data-hero">
    <div class="de-inner">
        <div class="de-data-hero-grid">
            <div class="cshub-hero-copy">
                <span class="de-module">CASE STUDIES</span>
                <h1>Physical AI case studies from field problem to deployment</h1>
                <p class="de-hero-copy">Explore DeepEdge projects in agriculture, robotics, embedded devices, and aviation, from the problem in the field to a model running in production.</p>
                <div class="de-hero-buttons">
                    <a href="#case-studies-index" class="de-btn de-btn-primary">Browse Physical AI studies</a>
                </div>
            </div>
            <div class="de-window-wrap">
                <div class="de-window de-image-window">
                    <img class="de-hero-image" src="/images/case-studies/case-weed-detection.jpg" alt="Crop rows in a field with green crop detections and magenta weed detections" width="1024" height="516" fetchpriority="high" />
                </div>
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-cap-section cshub-index" id="case-studies-index">
<div class="de-inner">
    <div class="cshub-filters" role="group" aria-label="Domain">
        <button type="button" class="cshub-filter is-active" data-cshub-filter="all" aria-pressed="true">All studies</button>
        <button type="button" class="cshub-filter" data-cshub-filter="agriculture" aria-pressed="false">Agriculture</button>
        <button type="button" class="cshub-filter" data-cshub-filter="robotics" aria-pressed="false">Robotics</button>
        <button type="button" class="cshub-filter" data-cshub-filter="embedded" aria-pressed="false">Embedded AI</button>
        <button type="button" class="cshub-filter" data-cshub-filter="aviation" aria-pressed="false">Aviation</button>
    </div>
    <div class="de-cap-grid cshub-grid" role="list">
        <article class="de-cap-card cshub-row" id="cs-tab-1" data-cshub-domain="agriculture" role="listitem">
            <a class="cshub-media" href="/case-studies/precision-weed-detection-agriculture/">
                <img src="/images/case-studies/case-weed-detection.jpg" alt="Crop rows in a field with green crop detections and magenta weed detections" width="1024" height="516" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Agriculture</p>
                <h3><a href="/case-studies/precision-weed-detection-agriculture/">Precision weed detection in agriculture</a></h3>
                <p>Custom CNNs distinguish carrot crops from weeds in RGB images from tractor-mounted cameras. The models were optimized for NVIDIA Jetson and integrated with robotic sprayers and weeders.</p>
                <a href="/case-studies/precision-weed-detection-agriculture/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
        <article class="de-cap-card cshub-row" id="cs-tab-3" data-cshub-domain="agriculture" role="listitem">
            <a class="cshub-media" href="/case-studies/corn-plant-counting-yield-forecasting/">
                <img src="/images/case-studies/case-corn-counting.jpg" alt="Young corn plants in soil with red corn detection boxes" width="971" height="708" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Agriculture</p>
                <h3><a href="/case-studies/corn-plant-counting-yield-forecasting/">Corn plant counting for yield forecasting</a></h3>
                <p>Automated corn plant counting uses dataset quality checks, model training, and deployment across edge and cloud systems to support yield forecasts.</p>
                <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
        <article class="de-cap-card cshub-row" id="cs-tab-4" data-cshub-domain="agriculture" role="listitem">
            <a class="cshub-media" href="/case-studies/citrus-disease-detection/">
                <img src="/images/case-studies/case-citrus-disease.jpg" alt="Citrus fruit on a tree with green healthy fruit boxes and red disease boxes" width="768" height="1024" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Agriculture</p>
                <h3><a href="/case-studies/citrus-disease-detection/">Citrus disease detection from multi-source imagery</a></h3>
                <p>Images from several sources support detection of citrus disease and pest symptoms, with edge deployment and synchronization for farms with limited connectivity.</p>
                <a href="/case-studies/citrus-disease-detection/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
        <article class="de-cap-card cshub-row" id="cs-tab-5" data-cshub-domain="robotics" role="listitem">
            <a class="cshub-media" href="/case-studies/eyelash-extension-robotics/">
                <img src="/images/case-studies/case-eyelash-robotics.jpg" alt="Robotic applicator placing an eyelash extension on a closed eye" width="640" height="400" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Robotics</p>
                <h3><a href="/case-studies/eyelash-extension-robotics/">Computer vision for eyelash extension robotics</a></h3>
                <p>Multiple vision models and stereo cameras provide perception, while reinforcement learning controls the position of the robotic prongs.</p>
                <a href="/case-studies/eyelash-extension-robotics/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
        <article class="de-cap-card cshub-row" id="cs-tab-6" data-cshub-domain="embedded" role="listitem">
            <a class="cshub-media" href="/case-studies/smart-baby-monitoring/">
                <img src="/images/case-studies/case-baby-monitoring.png" alt="Sleeping baby in a crib with a blue baby detection box" width="640" height="400" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Embedded AI</p>
                <h3><a href="/case-studies/smart-baby-monitoring/">Smart baby monitoring on embedded hardware</a></h3>
                <p>Vision and audio models were optimized with quantization and sparsification to run on Ambarella CV28 embedded hardware.</p>
                <a href="/case-studies/smart-baby-monitoring/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
        <article class="de-cap-card cshub-row" id="cs-tab-7" data-cshub-domain="aviation" role="listitem">
            <a class="cshub-media" href="/case-studies/uav-perception-ai/">
                <img src="/images/case-studies/case-uav-perception.png" alt="Aerial runway view with runway and airplane detection boxes" width="640" height="400" />
            </a>
            <div class="cshub-copy">
                <p class="cshub-domain">Aviation</p>
                <h3><a href="/case-studies/uav-perception-ai/">UAV perception for autonomous aviation</a></h3>
                <p>Runway localization, airborne object detection, visual mapping, tracking, and re-identification support navigation when GPS is unreliable.</p>
                <a href="/case-studies/uav-perception-ai/" class="de-btn de-btn-primary">Read the case study</a>
            </div>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Need a similar path?</h2>
            <p>Describe the problem you need to solve, and DeepEdge can discuss an engineering approach based on projects like these.</p>
            <div class="de-final-buttons">
                <a href="#contact-form" class="de-btn de-btn-primary">Discuss engineering scope</a>
            </div>
        </div>
    </div>
</div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
