import type { MigratedPageData } from "@/components/WidgetPage";

export const hardwarePage: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light">
<div class="de-data-hero">
    <div class="de-inner">
        <div class="de-data-hero-grid">
            <div class="de-svc-hero-copy">
                <span class="de-module">EDGE AI HARDWARE</span>
                <h1>Evaluate edge models on the hardware you ship</h1>
                <p class="de-hero-copy">DeepEdge evaluates models against target hardware and measures latency, frames per second, memory use, power consumption, and temperature before deployment.</p>
                <div class="de-hero-buttons">
                    <a href="#contact-form" class="de-btn de-btn-primary">Request hardware evaluation</a>
                    <a href="#contact-form" class="de-btn de-btn-white">Request a device benchmark</a>
                </div>
            </div>
            <div class="de-window-wrap">
                <div class="de-window de-image-window">
                    <img class="de-hero-image" src="/images/shared/unsplash/photo-1518770660439-4636190af475.jpg" alt="Circuit board used in edge AI hardware evaluation" width="720" height="540" fetchpriority="high" />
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
            <h2 class="de-title">Why hardware enters the lifecycle early</h2>
            <p class="de-subtitle">Physical AI models often run next to cameras, sensors, machines, and robots. Those devices limit compute, memory, latency, power, and temperature.</p>
        </div>
        <p class="de-subtitle de-svc-intro">DeepEdge includes hardware constraints during training, evaluation, Device Farm testing, and deployment, rather than only during final packaging.</p>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">What to measure on target hardware</h2>
    </div>
    <ul class="de-need-list">
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Inference latency</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Throughput</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Memory usage</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Power consumption</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Thermal behavior</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Model size</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Runtime compatibility</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Operator support</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Pre- and post-processing</span></li>
        <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Real-world workload performance</span></li>
    </ul>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section de-hwa">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware-aware development</h2>
        <p class="de-subtitle">Treat the target hardware as a requirement from the start of model development.</p>
    </div>
    <div class="de-hwa-lead">
        <p>Include the candidate device and its limits when planning data, model architecture, and optimization.</p>
        <p>The lifecycle connects:</p>
    </div>
    <ol class="de-hwa-flow">
        <li><a href="/data/"><span>01</span>Data</a></li>
        <li><span class="de-hwa-step"><span>02</span>Model Development</span></li>
        <li><a href="/evaluate/"><span>03</span>Evaluation</a></li>
        <li><span class="de-hwa-step"><span>04</span>Hardware</span></li>
        <li><span class="de-hwa-step"><span>05</span>Optimization</span></li>
        <li><a href="/deploy/"><span>06</span>Deployment</a></li>
    </ol>
    <div class="de-hwa-cols">
        <article class="de-hwa-card">
            <i class="fas fa-microchip" aria-hidden="true"></i>
            <p>Identify device constraints early and adapt the model and inference pipeline to the intended deployment environment.</p>
        </article>
        <article class="de-hwa-card">
            <i class="fas fa-gauge-high" aria-hidden="true"></i>
            <p>DeepEdge supports hardware-aware evaluation and optimization, including compression, quantization, and inference paths specific to the target hardware.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Edge deployment examples from case studies</h2>
        <p class="de-subtitle">Published case studies show how models were adapted for edge hardware.</p>
    </div>
    <p class="de-subtitle de-svc-intro">These examples cover agricultural robotics, smart cameras, and systems that combine edge and cloud processing.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-tractor" aria-hidden="true"></i></div>
            <h3>Autonomous Vision on NVIDIA Jetson</h3>
            <p>In an agricultural robotics project, cameras mounted on a tractor captured RGB images under varied field conditions.</p>
            <p>DeepEdge developed custom CNNs to distinguish crops from weeds, then used quantization and TensorRT optimization to deploy them on NVIDIA Jetson.</p>
            <p>The work covered data collection, annotation, training, optimization, deployment, and integration with robotic sprayer and weeder systems.</p>
            <a href="/case-studies/precision-weed-detection-agriculture/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-camera" aria-hidden="true"></i></div>
            <h3>Edge Vision and Audio on Ambarella CV28</h3>
            <p>A smart-camera project required vision and audio models to run on the low-power Ambarella CV28.</p>
            <p>The system combined YOLOv5s detection, MobileNetV3 sound classification, wake-word detection, quantization, sparsification, and a C/C++ inference pipeline.</p>
            <p>The smart-camera study reports sustained operation at 28 FPS on Ambarella CV28.</p>
            <a href="/case-studies/smart-baby-monitoring/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-seedling" aria-hidden="true"></i></div>
            <h3>Edge + Cloud AI for Agricultural Monitoring</h3>
            <p>An agricultural monitoring project combined cloud processing with deployment on edge hardware.</p>
            <p>The corn plant counting work used custom CNNs, image preprocessing, TensorRT, iterative dataset quality checks, and deployment across edge and cloud environments.</p>
            <p>The same development stages can target cloud or edge hardware, depending on the workload and deployment requirements.</p>
            <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Comparable hardware benchmarks</h2>
        <p class="de-subtitle">Same model, same workload, target runtime, real devices.</p>
    </div>
    <p class="de-subtitle de-svc-intro">Peak performance figures on a hardware datasheet are only a starting point. The useful test runs your model and workload on the candidate device.</p>
    <p class="de-subtitle de-svc-intro">Use the same model, workload, and evaluation method when comparing candidate hardware.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-clone" aria-hidden="true"></i></div>
            <h3>Same Model</h3>
            <p>Run the same model across candidate devices.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Same Workload</h3>
            <p>Hold data, preprocessing, inference, and post-processing constant.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Target Runtime</h3>
            <p>Evaluate with the intended inference and compilation stack.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>Real Hardware</h3>
            <p>Measure on the devices you are considering for deployment.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-chart-bar" aria-hidden="true"></i></div>
            <h3>Comparable Results</h3>
            <p>Compare results with consistent evaluation metrics.</p>
        </article>
    </div>
</div>
</section>`,
    
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Optimization for edge constraints</h2>
        <p class="de-subtitle">Fit models to memory, latency, and runtime budgets.</p>
    </div>
    <p class="de-subtitle de-svc-intro">A model checkpoint trained on a cloud GPU may need optimization before it fits the memory and compute limits of an embedded or edge device.</p>
    <p class="de-subtitle de-svc-intro">Supported optimization approaches include:</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-compress" aria-hidden="true"></i></div>
            <h3>Quantization</h3>
            <p>Reduce numerical precision to improve inference speed while checking that accuracy remains acceptable.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-file-zipper" aria-hidden="true"></i></div>
            <h3>Model Compression</h3>
            <p>Reduce footprint to fit constrained memory and compute budgets.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-filter" aria-hidden="true"></i></div>
            <h3>Sparsification</h3>
            <p>Reduce unnecessary computation where the target hardware and runtime support it.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-bolt" aria-hidden="true"></i></div>
            <h3>Runtime Optimization</h3>
            <p>Prepare models for target inference frameworks and acceleration stacks.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-gauge-high" aria-hidden="true"></i></div>
            <h3>Hardware-Aware Evaluation</h3>
            <p>Measure the optimized model on the actual target device.</p>
        </article>
    </div>
    <p class="de-subtitle de-svc-intro">Examples include TensorRT on NVIDIA Jetson and optimization on Ambarella CV28.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Runtimes matched to deployment targets</h2>
        <p class="de-subtitle">Align model export with the intended inference stack.</p>
    </div>
    <div class="de-cap-grid de-hw-runtime-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-bolt" aria-hidden="true"></i></div>
            <h3>TensorRT</h3>
            <p>Optimize and execute models for NVIDIA GPU and edge platforms.</p>
            <p>Case-study work includes TensorRT-optimized CNN inference on NVIDIA Jetson.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>OpenVINO</h3>
            <p>Inference optimization for Intel CPUs, GPUs, and accelerators.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>ONNX</h3>
            <p>Portable model representations across compatible runtimes and Deploy environments.</p>
        </article>
    </div>
    <p class="de-subtitle de-svc-intro">Model paths include PyTorch, TensorFlow, and ONNX.</p>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="platforms">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware classes in scope</h2>
        <p class="de-subtitle">DeepEdge supports hardware-aware development across common edge devices and cloud GPUs.</p>
    </div>
    <div class="de-cap-grid">
        <article class="de-cap-card" id="jetson">
            <div class="de-cap-icon"><i class="fas fa-server" aria-hidden="true"></i></div>
            <h3>NVIDIA Jetson</h3>
            <p>Edge CV workloads using NVIDIA's ecosystem and TensorRT.</p>
        </article>
        <article class="de-cap-card" id="ambarella">
            <div class="de-cap-icon"><i class="fas fa-camera" aria-hidden="true"></i></div>
            <h3>Ambarella CVflow</h3>
            <p>Camera-centric embedded CV workloads on CVflow devices.</p>
        </article>
        <article class="de-cap-card" id="qualcomm">
            <div class="de-cap-icon"><i class="fas fa-mobile-screen" aria-hidden="true"></i></div>
            <h3>Qualcomm</h3>
            <p>Inference on Qualcomm-based embedded and edge platforms.</p>
        </article>
        <article class="de-cap-card" id="arm">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>ARM</h3>
            <p>Workloads on ARM CPU and accelerator-based edge systems.</p>
        </article>
        <article class="de-cap-card" id="intel">
            <div class="de-cap-icon"><i class="fas fa-industry" aria-hidden="true"></i></div>
            <h3>Intel</h3>
            <p>Inference and optimization on Intel hardware with OpenVINO.</p>
        </article>
        <article class="de-cap-card" id="amd">
            <div class="de-cap-icon"><i class="fas fa-gauge-high" aria-hidden="true"></i></div>
            <h3>AMD</h3>
            <p>Workloads on AMD CPU and GPU environments.</p>
        </article>
        <article class="de-cap-card" id="edgetpu">
            <div class="de-cap-icon"><i class="fas fa-memory" aria-hidden="true"></i></div>
            <h3>Edge TPU</h3>
            <p>Low-power workloads with attention to model compatibility and operator constraints.</p>
        </article>
        <article class="de-cap-card" id="cloud-gpus">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Cloud GPUs</h3>
            <p>Training, development, and large-scale evaluation alongside target edge environments.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-fail-outer">
<div class="de-fail-section">
    <div class="de-inner">
        <div class="de-center">
            <h2 class="de-title">Device Farm</h2>
            <p class="de-subtitle">DeepEdge Device Farm benchmarks evaluated models on physical devices.</p>
        </div>
        <p class="de-subtitle de-svc-intro">Run the same workload on different physical devices and compare how the model performs on each chipset.</p>
        <p class="de-svc-stage-links de-hw-flow">
            <span>Model</span>
            <span aria-hidden="true">→</span>
            <span>Runtime</span>
            <span aria-hidden="true">→</span>
            <span>Device</span>
            <span aria-hidden="true">→</span>
            <span>Workload</span>
            <span aria-hidden="true">→</span>
            <span>Benchmark</span>
            <span aria-hidden="true">→</span>
            <span>Report</span>
        </p>
        <div class="de-svc-choice-grid de-hw-farm-card">
            <article class="de-fail-card">
                <div class="de-fail-icon" aria-hidden="true"><i class="fas fa-network-wired"></i></div>
                <p>Choose hardware based on measurements from physical devices rather than peak performance specifications alone.</p>
                <a href="/device-farm/" class="de-btn de-btn-primary">Explore Device Farm</a>
            </article>
        </div>
    </div>
</div>
</section>`,
    
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Benchmark before choosing production hardware</h2>
            <p>Share the model, dataset, application, candidate devices, and limits for latency, throughput, and power.</p>
            <div class="de-final-buttons">
                <a href="#contact-form" class="de-btn de-btn-primary">Request a Hardware Benchmark</a>
                <a href="#contact-form" class="de-btn de-btn-white">Talk to an Engineer</a>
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
                <span>What is Edge AI hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Edge AI hardware runs model inference on or near cameras, sensors, robots, and embedded devices, where the data is captured. Examples include NVIDIA Jetson and Ambarella devices.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is Edge AI hardware benchmarking?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Hardware benchmarking runs a model on candidate devices and measures latency, throughput, memory use, power, temperature, and runtime compatibility.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Why benchmark AI models on real hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Training accuracy and datasheet specifications do not show how a particular model behaves on a device. Testing on real hardware reveals latency, memory, power, and thermal limits before deployment.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which hardware platforms does DeepEdge support?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">DeepEdge hardware-aware workflows cover NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU, and cloud GPUs.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Does DeepEdge sell hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">No. DeepEdge develops, optimizes, and evaluates models for target hardware, and does not sell the hardware itself.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is Device Farm?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">DeepEdge Device Farm runs models on physical edge devices and compares latency, throughput, power, temperature, and memory across chipsets before deployment.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can DeepEdge optimize models for edge hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Yes. DeepEdge can optimize models through quantization, compression, sparsification, and preparation for target inference runtimes. The optimized model is then measured on the target device.</div>
        </div>
    </div>
</div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
