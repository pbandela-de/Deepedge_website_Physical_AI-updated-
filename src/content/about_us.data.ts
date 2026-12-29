import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-about de-about-intro" aria-labelledby="de-about-intro-title">
  <div class="de-about-inner">
    <div class="de-about-intro-head">
      <p class="de-about-eyebrow">About DeepEdge</p>
      <h1 id="de-about-intro-title" class="de-about-title de-about-title-lg">
        Bringing Physical AI from data to <span>deployment</span>
      </h1>
      <p class="de-about-kicker">We build AI systems for cameras, sensors, robots, and edge devices.</p>
      <div class="de-about-editorial">
        <p>DeepEdge is a Physical AI platform and engineering company based in Pleasanton, California. We help businesses develop, evaluate, and deploy computer vision, audio, and time-series models.</p>
        <p>Our platform and engineering team support customers throughout development. We work with hardware from NVIDIA, Intel, Qualcomm, and Ambarella to help models run efficiently on the devices our customers use.</p>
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
      Run intelligence where <span>data is created</span>
    </h2>
    <p class="de-about-lead">
      Physical AI needs more than model training in the cloud. DeepEdge connects data preparation, labeling, training, evaluation, and hardware-aware deployment so teams can move from field data to inference within device limits.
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
              DeepEdge began with a focus on AI that runs close to cameras, sensors, and embedded systems, where the data is generated.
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
              Early platform work focused on computer vision models and deployment on resource-limited edge devices used in products.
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
              The platform expanded to cover data management, annotation, training, evaluation, and deployment that accounts for target hardware.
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
              Teams can use Data, Label, Train, Evaluate, and Deploy, test models in Device Farm, reuse assets in Market, or work with DeepEdge engineering teams.
            </p>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-about de-about-values" aria-labelledby="de-about-values-title">
  <div class="de-about-inner">
    <p class="de-about-eyebrow">Working principles</p>
    <h2 id="de-about-values-title" class="de-about-title">
      How we <span>work</span>
    </h2>
    <p class="de-about-lead">
      We make decisions based on evidence, keep customers informed, and protect their ownership of the work.
    </p>
    <div class="de-about-values-grid">
      <article class="de-about-value">
        <i class="fas fa-lightbulb" aria-hidden="true"></i>
        <h3>Technical rigor</h3>
        <p>We evaluate models on real data and physical devices, considering speed, memory, and power requirements from the start.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-handshake" aria-hidden="true"></i>
        <h3>Transparent collaboration</h3>
        <p>Customers can track dataset versions, configurations, evaluation results, and deployment targets throughout each project.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-key" aria-hidden="true"></i>
        <h3>Customer ownership</h3>
        <p>Customers own the datasets, models, and custom code created for their projects.</p>
      </article>
      <article class="de-about-value">
        <i class="fas fa-shield-alt" aria-hidden="true"></i>
        <h3>Responsible deployment</h3>
        <p>We consider privacy, safety, and the operating environment before deploying a model.</p>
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
      Researchers, systems architects, machine learning engineers, and other practitioners build the DeepEdge platform and deliver Physical AI projects with customers.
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
