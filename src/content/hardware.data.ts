import type { MigratedPageData } from "@/components/WidgetPage";

export const hardwarePage: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light">
<div class="de-data-hero">
    <div class="de-inner">
        <div class="de-data-hero-grid">
            <div class="de-svc-hero-copy">
                <span class="de-module">EDGE AI HARDWARE</span>
                <h1>Edge AI Hardware Evaluation &amp; Benchmarking</h1>
                <p class="de-hero-kicker">Evaluate, Optimize and Deploy AI on Real-World Edge Devices</p>
                <p class="de-hero-copy">DeepEdge helps AI teams develop, evaluate and optimize AI models for real-world edge deployment. Test models against target hardware, optimize inference for device constraints, and validate performance before moving AI systems into production.</p>
                <p class="de-hero-copy">From NVIDIA Jetson and Ambarella CVflow to Qualcomm, Intel, ARM, AMD and Edge TPU, DeepEdge supports hardware-aware AI workflows across diverse edge computing environments.</p>
                <div class="de-hero-buttons">
                    <a href="#contact-form" class="de-btn de-btn-primary">Evaluate Your Hardware</a>
                    <a href="#contact-form" class="de-btn de-btn-white">Request a Benchmark</a>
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
            <h2 class="de-title">Why Edge AI Hardware Matters</h2>
            <p class="de-subtitle">AI Models Must Perform Where the Data Is Generated</p>
        </div>
        <p class="de-subtitle de-svc-intro">Physical AI systems operate close to cameras, sensors, machines, robots and other devices. That means AI models must operate within real hardware constraints.</p>
        <p class="de-subtitle de-svc-intro">Compute capacity, memory, latency, power consumption, thermal conditions and inference runtimes can all affect the performance of an AI system.</p>
        <p class="de-subtitle de-svc-intro">DeepEdge brings hardware considerations into the AI lifecycle from model development through deployment.</p>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Evaluate</h2>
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
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware-Aware AI Development</h2>
        <p class="de-subtitle">Build Models for the Hardware They Will Run On</p>
    </div>
    <p class="de-subtitle de-svc-intro">Hardware should not be treated as a final-stage deployment decision.</p>
    <p class="de-subtitle de-svc-intro">DeepEdge's AI development workflow connects:</p>
    <p class="de-svc-stage-links de-hw-flow">
        <a href="/data/">Data</a>
        <span aria-hidden="true">→</span>
        <span>Model Development</span>
        <span aria-hidden="true">→</span>
        <a href="/evaluate/">Evaluation</a>
        <span aria-hidden="true">→</span>
        <span>Hardware</span>
        <span aria-hidden="true">→</span>
        <span>Optimization</span>
        <span aria-hidden="true">→</span>
        <a href="/deploy/">Deployment</a>
    </p>
    <p class="de-subtitle de-svc-intro">This enables teams to identify hardware constraints earlier and adapt AI models and inference pipelines to the target deployment environment.</p>
    <p class="de-subtitle de-svc-intro">Our platform supports hardware-aware model evaluation and optimization, including model compression, quantization and hardware-specific inference workflows.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Real-World Edge AI Deployment Experience</h2>
        <p class="de-subtitle">From AI Models to Production Hardware</p>
    </div>
    <p class="de-subtitle de-svc-intro">DeepEdge's case-study portfolio demonstrates how AI models can be adapted for constrained edge environments across agriculture, smart cameras and autonomous systems.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-tractor" aria-hidden="true"></i></div>
            <h3>Autonomous Vision on NVIDIA Jetson</h3>
            <p>In an autonomous agricultural robotics application, DeepEdge used tractor-mounted RGB cameras to capture imagery under varied field conditions.</p>
            <p>The solution included custom CNN development for crop and weed recognition, high-resolution RGB data acquisition, AI-assisted annotation workflows, model quantization for edge inference, TensorRT optimization, NVIDIA Jetson deployment, and integration with robotic sprayer and weeder systems.</p>
            <p>The case demonstrates a complete path from data acquisition to model development, edge optimization and real-time deployment.</p>
            <a href="/case-studies/precision-weed-detection-agriculture/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-camera" aria-hidden="true"></i></div>
            <h3>Edge Vision and Audio on Ambarella CV28</h3>
            <p>A smart-camera application required computer vision and audio intelligence to run on a low-power Ambarella CV28 embedded processor.</p>
            <p>The solution combined YOLOv5s for baby detection, MobileNetV3 for sound classification, wake-word detection, quantization, model sparsification, ONNX-based workflows, hardware acceleration and a C/C++ production pipeline.</p>
            <p>The system was designed around the constraints of the target embedded hardware rather than treating deployment as a simple model conversion step. The case study reports sustained real-time operation at 28 FPS on the target CV28 hardware.</p>
            <a href="/case-studies/smart-baby-monitoring/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-seedling" aria-hidden="true"></i></div>
            <h3>Edge + Cloud AI for Agricultural Monitoring</h3>
            <p>Another agricultural AI workflow combined cloud-native processing with edge deployment.</p>
            <p>DeepEdge used custom CNN models, adaptive 960×960 image processing, noise-reduction preprocessing, TensorRT, cloud-native infrastructure, iterative dataset QA, performance benchmarking and hybrid edge/cloud deployment.</p>
            <p>This demonstrates how the same AI lifecycle can support both cloud and edge environments, depending on workload and deployment requirements.</p>
            <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="de-btn de-btn-primary">Read the case study</a>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Edge AI Hardware Benchmarking</h2>
        <p class="de-subtitle">Measure AI Performance on the Hardware That Matters</p>
    </div>
    <p class="de-subtitle de-svc-intro">Hardware specifications provide a starting point. Your AI workload provides the actual test.</p>
    <p class="de-subtitle de-svc-intro">DeepEdge enables consistent evaluation across candidate hardware platforms.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-clone" aria-hidden="true"></i></div>
            <h3>Same Model</h3>
            <p>Run the same AI model across candidate devices.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Same Workload</h3>
            <p>Use consistent data, preprocessing, inference and post-processing.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Target Runtime</h3>
            <p>Evaluate the model using the intended inference and compilation stack.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>Real Hardware</h3>
            <p>Measure performance on the devices being considered for deployment.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-chart-bar" aria-hidden="true"></i></div>
            <h3>Comparable Results</h3>
            <p>Analyze performance using consistent evaluation metrics.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Measure</h2>
    </div>
    <div class="de-hw-table-wrap">
        <table class="de-hw-table">
            <thead>
                <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Purpose</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Latency</td><td>Measure inference response time</td></tr>
                <tr><td>FPS / Throughput</td><td>Measure workload processing capacity</td></tr>
                <tr><td>Memory</td><td>Understand model and runtime requirements</td></tr>
                <tr><td>Power</td><td>Measure device power requirements</td></tr>
                <tr><td>Thermal</td><td>Understand sustained workload behavior</td></tr>
                <tr><td>Inference Time</td><td>Measure actual model execution</td></tr>
                <tr><td>Runtime Compatibility</td><td>Identify software and operator constraints</td></tr>
                <tr><td>Model Size</td><td>Determine deployment footprint</td></tr>
            </tbody>
        </table>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware-Aware Model Optimization</h2>
        <p class="de-subtitle">Optimize AI for Edge Device Constraints</p>
    </div>
    <p class="de-subtitle de-svc-intro">A model designed for cloud GPUs may require optimization before it can run efficiently on an embedded or edge device.</p>
    <p class="de-subtitle de-svc-intro">DeepEdge supports workflows involving:</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-compress" aria-hidden="true"></i></div>
            <h3>Quantization</h3>
            <p>Reduce model precision to improve inference efficiency while managing accuracy requirements.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-file-zipper" aria-hidden="true"></i></div>
            <h3>Model Compression</h3>
            <p>Reduce model footprint to fit constrained memory and compute environments.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-filter" aria-hidden="true"></i></div>
            <h3>Sparsification</h3>
            <p>Reduce unnecessary computation where supported by the target hardware and runtime.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-bolt" aria-hidden="true"></i></div>
            <h3>Runtime Optimization</h3>
            <p>Prepare models for target inference frameworks and hardware acceleration stacks.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-gauge-high" aria-hidden="true"></i></div>
            <h3>Hardware-Aware Evaluation</h3>
            <p>Measure the optimized model against the actual target device.</p>
        </article>
    </div>
    <p class="de-subtitle de-svc-intro">The case-study portfolio demonstrates this approach through quantized CNNs optimized with TensorRT for NVIDIA Jetson and quantization/sparsification workflows for Ambarella CV28.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware-Aware Runtimes</h2>
        <p class="de-subtitle">Match the Model to the Deployment Stack</p>
    </div>
    <div class="de-cap-grid de-hw-runtime-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-bolt" aria-hidden="true"></i></div>
            <h3>TensorRT</h3>
            <p>Optimize and execute AI models for NVIDIA GPU and edge platforms.</p>
            <p>DeepEdge case-study work includes TensorRT-optimized CNN inference on NVIDIA Jetson.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>OpenVINO</h3>
            <p>Support AI inference optimization for Intel CPUs, GPUs and accelerators.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>ONNX</h3>
            <p>Use portable model representations across compatible AI runtimes and deployment environments.</p>
        </article>
    </div>
    <p class="de-subtitle de-svc-intro">The broader DeepEdge platform architecture also connects PyTorch, TensorFlow and ONNX-based model workflows with cloud infrastructure and edge deployment.</p>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="platforms">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Supported Edge AI Hardware</h2>
        <p class="de-subtitle">AI Across Diverse Hardware Platforms</p>
    </div>
    <p class="de-subtitle de-svc-intro">DeepEdge supports hardware-aware AI workflows across:</p>
    <div class="de-cap-grid">
        <article class="de-cap-card" id="jetson">
            <div class="de-cap-icon"><i class="fas fa-server" aria-hidden="true"></i></div>
            <h3>NVIDIA Jetson</h3>
            <p>Edge AI and computer vision workloads using NVIDIA's ecosystem and TensorRT.</p>
        </article>
        <article class="de-cap-card" id="ambarella">
            <div class="de-cap-icon"><i class="fas fa-camera" aria-hidden="true"></i></div>
            <h3>Ambarella CVflow</h3>
            <p>Efficient computer vision workloads for camera-centric embedded AI systems.</p>
        </article>
        <article class="de-cap-card" id="qualcomm">
            <div class="de-cap-icon"><i class="fas fa-mobile-screen" aria-hidden="true"></i></div>
            <h3>Qualcomm</h3>
            <p>AI inference across Qualcomm-based embedded and edge platforms.</p>
        </article>
        <article class="de-cap-card" id="arm">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>ARM</h3>
            <p>AI workloads across ARM CPU and accelerator-based edge systems.</p>
        </article>
        <article class="de-cap-card" id="intel">
            <div class="de-cap-icon"><i class="fas fa-industry" aria-hidden="true"></i></div>
            <h3>Intel</h3>
            <p>Edge AI inference and optimization using Intel hardware and OpenVINO.</p>
        </article>
        <article class="de-cap-card" id="amd">
            <div class="de-cap-icon"><i class="fas fa-gauge-high" aria-hidden="true"></i></div>
            <h3>AMD</h3>
            <p>AI workloads across AMD CPU and GPU environments.</p>
        </article>
        <article class="de-cap-card" id="edgetpu">
            <div class="de-cap-icon"><i class="fas fa-memory" aria-hidden="true"></i></div>
            <h3>Edge TPU</h3>
            <p>Supported low-power AI workloads with attention to model compatibility and operator constraints.</p>
        </article>
        <article class="de-cap-card" id="cloud-gpus">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Cloud GPUs</h3>
            <p>Training, model development and large-scale evaluation alongside target edge environments.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-fail-outer">
<div class="de-fail-section">
    <div class="de-inner">
        <div class="de-center">
            <h2 class="de-title">Device Farm</h2>
            <p class="de-subtitle">Test AI Models on Real Devices</p>
        </div>
        <p class="de-subtitle de-svc-intro">Device Farm brings hardware evaluation closer to the conditions of actual deployment.</p>
        <p class="de-subtitle de-svc-intro">Run AI workloads across physical devices and compare how the same model behaves under different hardware environments.</p>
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
        <p class="de-subtitle de-svc-intro">Evaluate:</p>
        <ul class="de-need-list">
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Latency</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>FPS</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Memory</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Power</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Thermal behavior</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Runtime compatibility</span></li>
            <li><span class="de-fail-icon" aria-hidden="true"><i class="fas fa-check"></i></span><span>Hardware-specific performance</span></li>
        </ul>
        <div class="de-svc-choice-grid de-hw-farm-card">
            <article class="de-fail-card">
                <div class="de-fail-icon" aria-hidden="true"><i class="fas fa-network-wired"></i></div>
                <h3>Device Farm</h3>
                <p>Run hardware-aware evaluation on real devices so platform choice is based on measured behavior, not peak TOPS.</p>
                <a href="/device-farm/" class="de-btn de-btn-primary">Explore Device Farm</a>
            </article>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">How to Choose Edge AI Hardware</h2>
        <p class="de-subtitle">Select Hardware Based on Your AI Workload</p>
    </div>
    <p class="de-subtitle de-svc-intro">Hardware selection should begin with the requirements of the AI application.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-microchip" aria-hidden="true"></i></div>
            <h3>Compute</h3>
            <p>Can the hardware support the required model and workload?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-stopwatch" aria-hidden="true"></i></div>
            <h3>Latency</h3>
            <p>Can the complete inference pipeline respond within the required time?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Throughput</h3>
            <p>Can the device process the required number of frames, samples or events?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-database" aria-hidden="true"></i></div>
            <h3>Memory</h3>
            <p>Will model weights, activations, runtime and application processes fit within available memory?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-temperature-half" aria-hidden="true"></i></div>
            <h3>Power &amp; Thermal</h3>
            <p>Can the hardware sustain the workload within the available power and thermal envelope?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Runtime</h3>
            <p>Does the platform support the required model operators, compiler and inference runtime?</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-industry" aria-hidden="true"></i></div>
            <h3>Deployment Environment</h3>
            <p>Will the hardware operate reliably within the physical and connectivity constraints of the application?</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Hardware Evaluation Across Physical AI</h2>
        <p class="de-subtitle">From Cameras and Sensors to Intelligent Machines</p>
    </div>
    <p class="de-subtitle de-svc-intro">DeepEdge's hardware-aware AI workflows support applications where AI must operate close to the physical environment.</p>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-eye" aria-hidden="true"></i></div>
            <h3>Computer Vision</h3>
            <p>Object detection, segmentation, tracking and visual inspection.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-video" aria-hidden="true"></i></div>
            <h3>Smart Cameras</h3>
            <p>Real-time vision and audio inference on embedded hardware.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-robot" aria-hidden="true"></i></div>
            <h3>Robotics</h3>
            <p>Perception and decision-making workloads for autonomous machines.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-leaf" aria-hidden="true"></i></div>
            <h3>Agriculture</h3>
            <p>Edge AI for agricultural robots, cameras and field systems.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-plane" aria-hidden="true"></i></div>
            <h3>Autonomous Systems</h3>
            <p>AI perception workloads operating under compute, latency and connectivity constraints.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-industry" aria-hidden="true"></i></div>
            <h3>Industrial AI</h3>
            <p>Real-time AI workloads for monitoring, inspection and automation.</p>
        </article>
    </div>
    <p class="de-subtitle de-svc-intro">The case-study portfolio includes examples spanning agricultural robotics, smart-camera AI, robotics and autonomous aviation, demonstrating that hardware requirements vary significantly by physical application.</p>
</div>
</section>`,
    `<section class="de-section de-light de-padding">
<div class="de-inner de-life-section-system">
    <div class="de-center">
        <h2 class="de-title">From Model to Production Hardware</h2>
        <p class="de-subtitle">One Connected AI Lifecycle</p>
    </div>
    <p class="de-subtitle de-svc-intro">Hardware evaluation connects with every stage of the DeepEdge workflow.</p>
    <div class="de-life">
        <a class="de-life-item de-life-link" href="/data/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-database" aria-hidden="true"></i></div>
                <strong>01 DATA</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/label/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-tags" aria-hidden="true"></i></div>
                <strong>02 LABEL</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/train/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-flask" aria-hidden="true"></i></div>
                <strong>03 TRAIN</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/evaluate/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-chart-bar" aria-hidden="true"></i></div>
                <strong>04 EVALUATE</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/evaluate/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-sliders" aria-hidden="true"></i></div>
                <strong>05 OPTIMIZE</strong>
            </div>
        </a>
        <a class="de-life-item de-life-link" href="/deploy/">
            <div class="de-life-card">
                <div class="de-life-icon"><i class="fas fa-cloud-arrow-up" aria-hidden="true"></i></div>
                <strong>06 DEPLOY</strong>
            </div>
        </a>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Benchmark Before You Commit</h2>
            <p>Know How Your AI Performs Before Production</p>
            <p>Tell us about your AI model, dataset, target application, hardware requirements, latency requirements, throughput requirements, power constraints and candidate devices.</p>
            <p>DeepEdge can help define the benchmark and evaluate the AI workload against the intended deployment environment.</p>
            <div class="de-final-buttons">
                <a href="#contact-form" class="de-btn de-btn-primary">Request a Hardware Benchmark</a>
                <a href="#contact-form" class="de-btn de-btn-white">Talk to an AI Engineer</a>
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
            <div class="de-faq-answer">Edge AI hardware is computing hardware designed to process AI workloads close to where data is generated, including cameras, robots, industrial equipment and embedded systems.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is Edge AI hardware benchmarking?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Edge AI hardware benchmarking measures how an AI model and its supporting software stack perform on specific target hardware under defined workload conditions.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Why benchmark AI models on real hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">AI performance depends on the combination of the model, input pipeline, runtime and hardware. Real-device evaluation helps expose constraints that may not be visible from model metrics or hardware specifications alone.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which hardware platforms does DeepEdge support?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">DeepEdge supports hardware-aware workflows across NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU and cloud GPU environments.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Does DeepEdge sell hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">No. DeepEdge focuses on AI development, evaluation, optimization and deployment. Hardware is evaluated as part of the AI lifecycle.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is Device Farm?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Device Farm provides a way to evaluate AI workloads on physical devices and compare performance across target hardware environments.</div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can DeepEdge optimize models for edge hardware?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">Yes. DeepEdge's platform and engineering workflows include model optimization approaches such as quantization, compression, sparsification and hardware-aware inference workflows, depending on the target model and hardware.</div>
        </div>
    </div>
</div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
