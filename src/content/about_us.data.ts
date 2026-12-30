import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-about de-about-intro" aria-labelledby="de-about-intro-title">
  <div class="de-about-inner">
    <div class="de-about-intro-head">
      <p class="de-about-eyebrow">About DeepEdge</p>
      <h1 id="de-about-intro-title" class="de-about-title de-about-title-lg">
        A platform and an engineering team for models that have to run on <span>devices</span>
      </h1>
      <p class="de-about-kicker">DeepEdge helps product and enterprise teams build, evaluate, and deploy computer vision, audio, and time-series models for connected and embedded systems.</p>
      <div class="de-about-editorial">
        <p>The company is headquartered in Pleasanton, California, and supports models for cameras, drones, robots, sensors, and edge devices.</p>
        <p>The platform covers Data, Label, Train, Evaluate, Deploy, Device Farm, and Market. Engineering teams are available when the work needs delivery support. DeepEdge works with NVIDIA, Intel, Qualcomm, and Ambarella hardware. Customers keep ownership of the datasets, models, and custom code created for their projects.</p>
      </div>
    </div>
    <div class="de-about-intro-media">
      <img class="de-about-image" src="/images/about/intro-new.webp" alt="Robotic arms operating on an automated factory production line" width="1400" height="1050" fetchpriority="high" decoding="async" />
    </div>
  </div>
</section>`,
    `<section class="de-about de-about-dna" aria-labelledby="de-about-dna-title">
  <div class="de-about-inner">
    <p class="de-about-eyebrow">Mission &amp; focus</p>
    <h2 id="de-about-dna-title" class="de-about-title de-about-title-lg">
      Mission and <span>focus</span>
    </h2>
    <p class="de-about-lead">
      Help teams manage the full Physical AI workflow, from data through deployment and device testing, and base deployment decisions on field data, evaluation metrics, and edge-device limits.
    </p>
    <div class="de-about-split">
      <article class="de-about-photo-card de-about-photo-mission">
        <div class="de-about-photo-overlay"></div>
        <div class="de-about-photo-body">
          <i class="fas fa-dot-circle" aria-hidden="true"></i>
          <h3>Our Mission</h3>
          <p>Help teams manage the full Physical AI workflow, from data through deployment and device testing, so they can build models for the hardware their products use.</p>
        </div>
      </article>
      <article class="de-about-photo-card de-about-photo-vision">
        <div class="de-about-photo-overlay"></div>
        <div class="de-about-photo-body">
          <i class="fas fa-eye" aria-hidden="true"></i>
          <h3>Our Focus</h3>
          <p>Base deployment decisions on field data, evaluation metrics, and edge-device limits, rather than accuracy measured only in a lab.</p>
        </div>
      </article>
    </div>
  </div>
</section>`,
    `<section id="deHorizontalHistory">
  <div class="de-history-container">
    <div class="de-history-heading">
      <div class="de-history-eyebrow">Company path</div>
      <h2 class="de-history-title">
        From edge AI work to
        <span>Physical AI delivery</span>
      </h2>
      <p class="de-history-description">
        DeepEdge grew from early work on edge inference into a platform and engineering practice covering the full model development lifecycle.
      </p>
    </div>
    <div class="de-history-timeline">
      <div class="de-main-line"></div>
      <article class="de-history-item de-history-top">
        <div class="de-history-card de-history-card-2019">
          <div class="de-card-overlay"></div>
          <div class="de-card-inner">
            <div class="de-card-year">2019</div>
            <h3>Company founded</h3>
            <p>
              Founded to run AI close to cameras, sensors, and embedded systems, where the data is generated.
            </p>
          </div>
        </div>
        <div class="de-timeline-marker">
          <span class="de-card-connector"></span>
          <span class="de-marker-box">19</span>
        </div>
      </article>
      <article class="de-history-item de-history-bottom">
        <div class="de-timeline-marker">
          <span class="de-marker-box">21</span>
          <span class="de-card-connector"></span>
        </div>
        <div class="de-history-card de-history-card-2021">
          <div class="de-card-overlay"></div>
          <div class="de-card-inner">
            <div class="de-card-year">2021</div>
            <h3>Platform foundations</h3>
            <p>
              Platform foundations for computer vision models on resource-limited edge devices.
            </p>
          </div>
        </div>
      </article>
      <article class="de-history-item de-history-top">
        <div class="de-history-card de-history-card-2023">
          <div class="de-card-overlay"></div>
          <div class="de-card-inner">
            <div class="de-card-year">2023</div>
            <h3>Lifecycle expansion</h3>
            <p>
              Lifecycle expansion across data, annotation, training, evaluation, and hardware-aware deployment.
            </p>
          </div>
        </div>
        <div class="de-timeline-marker">
          <span class="de-card-connector"></span>
          <span class="de-marker-box">23</span>
        </div>
      </article>
      <article class="de-history-item de-history-bottom">
        <div class="de-timeline-marker">
          <span class="de-marker-box de-marker-26">26</span>
          <span class="de-card-connector"></span>
        </div>
        <div class="de-history-card de-history-card-present">
          <div class="de-card-overlay"></div>
          <div class="de-card-inner">
            <div class="de-card-year">Present</div>
            <h3>Platform + engineering</h3>
            <p>
              Platform plus engineering: teams can use the products, test in Device Farm, reuse assets in Market, or work with DeepEdge engineers.
            </p>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-about de-about-values" aria-labelledby="de-about-values-title">
  <div class="de-about-inner">
    <p class="de-about-eyebrow">How the teams work</p>
    <h2 id="de-about-values-title" class="de-about-title">
      How the teams <span>work</span>
    </h2>
    <p class="de-about-lead">
      Use evaluation and Device Farm measurements, keep project records visible, and leave datasets, models, and custom code with the customer.
    </p>
    <div class="de-about-values-grid">
      <article class="de-about-value">
        <i class="fas fa-lightbulb" aria-hidden="true"></i>
        <h3>Technical rigor</h3>
        <p>Use evaluation and Device Farm measurements. Consider data, latency, memory, and power early.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-handshake" aria-hidden="true"></i>
        <h3>Partnered delivery</h3>
        <p>Dataset versions, configurations, metrics, and deployment targets stay visible to the customer.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-key" aria-hidden="true"></i>
        <h3>Customer IP ownership</h3>
        <p>Datasets, models, and custom code from an engagement belong to the customer.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-shield-alt" aria-hidden="true"></i>
        <h3>Responsible deployment</h3>
        <p>Privacy, safety, and the place a model runs are part of the decision.</p>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-about de-about-team" aria-labelledby="de-about-team-title">
  <div class="de-about-inner">
    <p class="de-about-eyebrow">Team</p>
    <h2 id="de-about-team-title" class="de-about-title">
      The people who ship <span>DeepEdge</span>
    </h2>
    <p class="de-about-lead">
      Researchers, systems architects, machine learning engineers, and other practitioners build the platform and deliver projects with customers.
    </p>
    <div class="de-about-team-gallery" role="list">
      <figure class="de-about-team-shot de-about-team-shot--wide" role="listitem">
        <img
          src="/images/about/team/team-office.jpg"
          alt="DeepEdge team in the office"
          width="1024"
          height="480"
          loading="eager"
          decoding="async"
        />
      </figure>
    </div>
    <p class="de-about-hiring">
      Interested in building Physical AI systems? <a href="/careers/">See open engineering roles.</a>
    </p>
  </div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
