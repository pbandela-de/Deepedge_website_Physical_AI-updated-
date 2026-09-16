import type { MigratedPageData } from "@/components/WidgetPage";

export const hardwarePage: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light">
<div class="de-data-hero">
    <div class="de-inner">
        <div class="de-data-hero-grid">
            <div class="de-svc-hero-copy">
                <span class="de-module">HARDWARE</span>
                <h1>Edge AI Hardware &amp; Hardware Benchmarking</h1>
                <p class="de-hero-kicker">Evaluate and Deploy AI Across Real-World Edge Hardware</p>
                <p class="de-hero-copy">DeepEdge helps teams evaluate, optimize and deploy AI models across edge AI hardware platforms used in production Physical AI systems.</p>
                <p class="de-hero-copy">We support hardware-aware workflows across NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU and cloud GPUs, allowing teams to evaluate performance under real deployment constraints.</p>
                <div class="de-hero-buttons">
                    <a href="#platforms" class="de-btn de-btn-primary">See Supported Hardware</a>
                    <a href="/#contact-form" class="de-btn de-btn-white">Request a Benchmark</a>
                </div>
            </div>
            <div class="de-window-wrap">
                <div class="de-window de-image-window">
                    <img class="de-hero-image" src="/images/unsplash/photo-1518770660439-4636190af475.jpg" alt="Circuit board used in edge AI hardware evaluation" width="720" height="540" fetchpriority="high" />
                </div>
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-fail-outer">
<div class="de-fail-section">
    <div class="de-inner">
        <div class="de-center">
            <h2 class="de-title">Hardware-Agnostic AI Deployment</h2>
            <p class="de-subtitle">Hardware-agnostic is an architecture decision, not a checkbox.</p>
        </div>
        <p class="de-subtitle de-svc-intro">Cloud AI platforms often assume stable, centralized compute. Edge AI introduces constraints around memory, latency, power, thermal performance and hardware-specific runtimes. DeepEdge treats the target hardware as a first-class input throughout the AI lifecycle — from model development and evaluation to optimization and deployment.</p>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <h2 class="de-title">Validated Edge AI Platforms</h2>
    <p class="de-subtitle">NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU, Cloud GPUs</p>
    <h2 class="de-title de-hw-runtime-title">Hardware-Aware Runtimes</h2>
    <div class="de-cap-grid de-hw-runtime-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-bolt" aria-hidden="true"></i></div>
            <h3>TensorRT</h3>
            <p>Hardware-aware compilation and inference for NVIDIA edge and GPU targets.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>OpenVINO</h3>
            <p>Optimization and runtime support for Intel CPUs, GPUs and accelerators.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>ONNX</h3>
            <p>Portable model interchange for evaluating the same graph across candidate platforms.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light">
<div class="de-garbage-section">
    <div class="de-inner">
        <div class="de-garbage-grid">
            <div>
                <h2 class="de-title">Edge AI Hardware Comparison</h2>
                <p class="de-garbage-copy">Choosing the right hardware isn't just about peak TOPS. Different platforms behave differently depending on model, input pipeline, workload, power budget and deployment environment. DeepEdge enables real-device benchmarking so teams can compare candidate hardware using consistent evaluation methods.</p>
                <p class="de-garbage-copy">We don't sell silicon. We evaluate it.</p>
                <div class="de-hero-buttons de-svc-cta-row de-hw-cta-left">
                    <a href="/#contact-form" class="de-btn de-btn-primary">Request a Hardware Benchmark</a>
                </div>
            </div>
            <div class="de-flow-card">
                <img class="de-svc-photo" src="/images/unsplash/photo-1581091226033-d5c48150dbaa.jpg" alt="Engineers evaluating AI systems on physical hardware" width="520" height="360" loading="lazy" />
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="platforms">
<div class="de-inner">
    <h2 class="de-title">Supported Edge AI Hardware Platforms</h2>
    <div class="de-cap-grid">
        <article class="de-cap-card" id="jetson">
            <div class="de-cap-icon"><i class="fas fa-server" aria-hidden="true"></i></div>
            <h3>NVIDIA Jetson</h3>
            <p>A widely adopted edge AI platform with a strong developer ecosystem. DeepEdge supports deployment and evaluation through NVIDIA's edge AI stack and TensorRT.</p>
            <a href="#jetson" class="de-btn de-btn-primary">See NVIDIA Jetson</a>
        </article>
        <article class="de-cap-card" id="ambarella">
            <div class="de-cap-icon"><i class="fas fa-camera" aria-hidden="true"></i></div>
            <h3>Ambarella CVflow</h3>
            <p>Efficient computer vision silicon designed for performance per watt in camera-centric Physical AI systems.</p>
            <a href="#ambarella" class="de-btn de-btn-primary">See Ambarella</a>
        </article>
        <article class="de-cap-card" id="qualcomm">
            <div class="de-cap-icon"><i class="fas fa-mobile-screen" aria-hidden="true"></i></div>
            <h3>Qualcomm</h3>
            <p>On-device AI on Qualcomm SoCs used in mobile, IoT and embedded products. We evaluate models against Qualcomm runtimes, memory and power constraints.</p>
        </article>
        <article class="de-cap-card" id="arm">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>ARM</h3>
            <p>CPU and NPU targets across embedded and industrial ARM platforms. Evaluation includes ISA, memory and runtime limits that show up after the lab notebook.</p>
        </article>
        <article class="de-cap-card" id="intel">
            <div class="de-cap-icon"><i class="fas fa-industry" aria-hidden="true"></i></div>
            <h3>Intel</h3>
            <p>x86 edge and industrial systems. DeepEdge supports OpenVINO for Intel-targeted inference, optimization and hardware-aware evaluation.</p>
        </article>
        <article class="de-cap-card" id="amd">
            <div class="de-cap-icon"><i class="fas fa-gauge-high" aria-hidden="true"></i></div>
            <h3>AMD</h3>
            <p>CPU and GPU platforms for edge and near-edge inference. We compare throughput, memory and runtime fit without treating datasheet peaks as deployment proof.</p>
        </article>
        <article class="de-cap-card" id="edgetpu">
            <div class="de-cap-icon"><i class="fas fa-memory" aria-hidden="true"></i></div>
            <h3>Edge TPU</h3>
            <p>Compact accelerators for low-power vision and classification workloads. We evaluate compile, operator support and on-device limits for Edge TPU targets.</p>
        </article>
        <article class="de-cap-card" id="cloud-gpus">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Cloud GPUs</h3>
            <p>Training, large-batch evaluation and comparison against edge targets. Cloud results are a reference, not a substitute for on-device measurement.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <h2 class="de-title">How to Choose Edge AI Hardware</h2>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-temperature-half" aria-hidden="true"></i></div>
            <h3>Power &amp; Thermal Budget</h3>
            <p>Wattage, heat and enclosure limits often decide the platform before peak compute does.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Throughput</h3>
            <p>Frames, samples or events per second under the real input pipeline, not a synthetic microbenchmark.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-stopwatch" aria-hidden="true"></i></div>
            <h3>Inference Latency</h3>
            <p>End-to-end time including pre/post-processing, not only kernel time on the accelerator.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-database" aria-hidden="true"></i></div>
            <h3>Model Size &amp; Memory</h3>
            <p>Weights, activations and runtime overhead must fit the device without starving the rest of the system.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-toolbox" aria-hidden="true"></i></div>
            <h3>Toolchain Maturity</h3>
            <p>Compilers, runtimes, operator coverage and debugging tools affect time-to-production as much as silicon.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-clock-rotate-left" aria-hidden="true"></i></div>
            <h3>Supply &amp; Lifecycle</h3>
            <p>Availability, longevity and industrial support matter when the model will ship for years, not a demo week.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-fail-outer">
<div class="de-fail-section">
    <div class="de-inner">
        <div class="de-center">
            <h2 class="de-title">Benchmark AI Models on Real Hardware</h2>
            <p class="de-subtitle">Device Farm gives teams a consistent way to run the same model and pipeline across candidate devices instead of comparing vendor slides.</p>
        </div>
        <p class="de-subtitle de-svc-intro">Evaluation can include latency, throughput, memory, power, thermal behavior and runtime compatibility — measured on the hardware you intend to ship, with the workload you intend to run.</p>
        <ul class="de-need-list">
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Same model, same input pipeline, different devices</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Latency and throughput under production-like load</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Memory and runtime constraints</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Power and thermal behavior</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Compiler and operator coverage</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Edge vs cloud comparison without treating cloud as the device</span></li>
        </ul>
        <div class="de-svc-choice-grid de-hw-farm-card">
            <article class="de-fail-card">
                <div class="de-fail-icon" aria-hidden="true"><i class="fas fa-network-wired"></i></div>
                <h3>Device Farm</h3>
                <p>Run hardware-aware evaluation on real devices so platform choice is based on measured behavior, not peak TOPS.</p>
                <a href="/device-farm/" class="de-btn de-btn-primary">See Device Farm</a>
            </article>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-padding">
<div class="de-inner de-life-section-system">
    <div class="de-center">
        <h2 class="de-title">From Model to Edge Deployment</h2>
        <p class="de-subtitle">Hardware is an input at every stage, not a last-mile conversion.</p>
    </div>
    <div class="de-life">
        <a class="de-life-item de-life-link" href="/data/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-database" aria-hidden="true"></i></div>
                <strong>Data</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/label/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-tags" aria-hidden="true"></i></div>
                <strong>Label</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/train/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-flask" aria-hidden="true"></i></div>
                <strong>Train</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/evaluate/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-chart-bar" aria-hidden="true"></i></div>
                <strong>Evaluate</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/evaluate/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-sliders" aria-hidden="true"></i></div>
                <strong>Optimize</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/deploy/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-cloud-arrow-up" aria-hidden="true"></i></div>
                <strong>Deploy</strong>
            </div>
        </a>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Compare Hardware Before You Commit</h2>
            <p>Tell us the model, constraints and candidate platforms. We will help you evaluate on real hardware before you lock the bill of materials.</p>
            <div class="de-final-buttons">
                <a href="/#contact-form" class="de-btn de-btn-primary">Request a Benchmark</a>
                <a href="/#contact-form" class="de-btn de-btn-white">Talk to a Hardware Engineer</a>
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-faq-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">FAQ</h2>
    </div>
    <div class="de-faq-list">
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Do you sell edge AI hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">No. DeepEdge does not sell silicon. We help teams evaluate, optimize and deploy AI models on the hardware they intend to use in production.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What does hardware-agnostic mean at DeepEdge?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">It is an architecture decision: treat target hardware as a first-class input across development, evaluation, optimization and deployment, rather than assuming cloud GPUs represent the edge device.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which hardware platforms do you support?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">We support hardware-aware workflows across NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU and cloud GPUs, with runtimes including TensorRT, OpenVINO and ONNX.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Do you publish TOPS comparison tables?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">No. Peak TOPS is not a substitute for measuring your model, pipeline, power budget and environment on real devices. We evaluate candidate hardware with consistent methods instead of publishing generic ranking tables.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>How does Device Farm relate to hardware selection?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Device Farm is how teams run the same evaluation across real devices so platform choice is based on measured latency, throughput, memory, power and runtime behavior.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can you help us choose between Jetson, Ambarella and other platforms?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Yes. We compare candidate platforms against your model and constraints. The right choice depends on workload, power, thermal limits, toolchain and lifecycle — not a single datasheet number.</div>
        </div>
    </div>
</div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
