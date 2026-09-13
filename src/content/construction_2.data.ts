import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="c2-hero">
  <div class="c2-hero-photo">
    <video class="c2-hero-video" autoplay muted loop playsinline poster="/wp-content/uploads/2026/08/ChatGPT-Image-Aug-5-2026-11_09_05-PM.png">
      <source src="/videos/construction-hero.mp4" type="video/mp4">
    </video>
    <div class="c2-hero-fade" aria-hidden="true"></div>
    <div class="c2-hero-overlay">
      <div class="de-inner">
        <a class="c2-back" href="/#industry-showcase"><span aria-hidden="true">←</span><span>Back to Solutions</span></a>
        <div class="c2-hero-copy">
          <span class="c2-pill">AI FOR CONSTRUCTION</span>
          <h1>Smart Construction,<br>Powered by Vision AI</h1>
          <a href="/#contact-form" class="de-btn de-btn-primary">Request Technical Demo <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  </div>
  <div class="c2-hero-intro">
    <div class="de-inner">
      <h2>Enhance Safety and Efficiency with Intelligent Construction Monitoring</h2>
      <p>Transform construction operations with advanced computer vision solutions. Detect hazards, protect workers, and reduce costs with automated safety monitoring, progress tracking, and quality control.</p>
    </div>
  </div>
</section>`,
    `<section class="de-section de-light de-pad" id="construction-capabilities">
  <div class="de-inner">
    <div class="c2-section-head">
      <p class="c2-label">CAPABILITIES</p>
      <h2 class="de-title">Key Use Cases</h2>
      <p class="de-subtitle">Revolutionize construction with intelligent safety monitoring and progress tracking.</p>
    </div>
    <div class="vf-showcase">
      <div class="vf-show">
        <div class="vf-show-image">
          <img src="/wp-content/uploads/2026/07/47045.jpg" alt="Safety monitoring on a construction site">
        </div>
        <div class="vf-show-copy">
          <h3>Safety Monitoring</h3>
          <p>Monitor construction sites for safety compliance, detect hazards, and ensure worker protection with real-time AI analysis.</p>
        </div>
      </div>
      <div class="vf-show reverse">
        <div class="vf-show-image">
          <img src="/wp-content/uploads/2026/07/2148233751.jpg" alt="Construction progress tracking">
        </div>
        <div class="vf-show-copy">
          <h3>Progress Tracking</h3>
          <p>Track construction progress, monitor milestones, and identify delays with automated visual analysis and reporting.</p>
        </div>
      </div>
      <div class="vf-show">
        <div class="vf-show-image">
          <img src="/wp-content/uploads/2026/07/316.jpg" alt="Construction quality control">
        </div>
        <div class="vf-show-copy">
          <h3>Quality Control</h3>
          <p>Ensure construction quality by detecting defects, verifying specifications, and maintaining standards throughout the project.</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
    `<section class="de-section de-white de-pad" id="construction-case-studies">
  <div class="de-inner">
    <div class="c2-section-head">
      <p class="c2-label">CASE STUDY</p>
      <h2 class="de-title">Learn how we have provided assistance to clients across industries.</h2>
      <p class="cs-intro">Revolutionize construction with intelligent safety monitoring and progress tracking.</p>
    </div>
    <div class="cs-cases">
      <div class="cs-tabs" role="tablist" aria-label="Case studies">
        <button type="button" class="cs-tab active" role="tab" id="cs-tab-1" aria-selected="true" aria-controls="cs-panel-1">Weed Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-2" aria-selected="false" aria-controls="cs-panel-2">Baby Adult Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-3" aria-selected="false" aria-controls="cs-panel-3">Audio Wake Word</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-4" aria-selected="false" aria-controls="cs-panel-4">Defence Drone Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-5" aria-selected="false" aria-controls="cs-panel-5">Runway Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-6" aria-selected="false" aria-controls="cs-panel-6">Quality Control</button>
      </div>
      <div class="cs-panels">
        <div class="cs-panel active" id="cs-panel-1" role="tabpanel" aria-labelledby="cs-tab-1">
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/08/photo-1560493676-04071c5f467b.avif" alt="Precision weed detection in agriculture"></div>
          <div class="cs-panel-copy">
            <h3>Precision Weed Detection in Agriculture</h3>
            <p>Our advanced computer vision system accurately identifies weeds in crop fields, enabling targeted herbicide application. This precision approach reduces chemical usage by 90% while maintaining crop health, resulting in significant cost savings and environmental benefits for large-scale farming operations.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-2" role="tabpanel" aria-labelledby="cs-tab-2" hidden>
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/08/photo-1544005313-94ddf0286df2.avif" alt="Age detection for retail analytics"></div>
          <div class="cs-panel-copy">
            <h3>Smart Age Detection for Retail Analytics</h3>
            <p>Our AI-powered age detection system helps retail stores analyze customer demographics in real-time. By distinguishing between different age groups, businesses can optimize product placement, improve customer service, and enhance marketing strategies based on actual foot traffic patterns.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-3" role="tabpanel" aria-labelledby="cs-tab-3" hidden>
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/07/3f0d36abd8a2e6b88b191ab1cfdb833ded0a9b9e.png" alt="Voice-activated smart home control"></div>
          <div class="cs-panel-copy">
            <h3>Voice-Activated Smart Home Control</h3>
            <p>Our audio AI system enables seamless voice control for smart home devices. With 99.5% accuracy in wake word detection, users can control lighting, temperature, and security systems through natural speech, creating a truly hands-free smart home experience.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-4" role="tabpanel" aria-labelledby="cs-tab-4" hidden>
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/08/photo-1473968512647-3e447244af8f.avif" alt="Autonomous drone surveillance"></div>
          <div class="cs-panel-copy">
            <h3>Autonomous Drone Surveillance System</h3>
            <p>Our advanced drone-based detection system provides real-time surveillance and threat assessment for defense applications. The AI-powered system can identify potential threats, track movements, and provide instant alerts to security personnel, enhancing perimeter protection and situational awareness.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-5" role="tabpanel" aria-labelledby="cs-tab-5" hidden>
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/08/photo-1436491865332-7a61a109cc05.avif" alt="Automated runway monitoring"></div>
          <div class="cs-panel-copy">
            <h3>Automated Runway Monitoring for Aviation</h3>
            <p>Our computer vision system monitors airport runways in real-time, detecting foreign objects, wildlife, and potential hazards. This automated monitoring system enhances flight safety by providing instant alerts to air traffic control, reducing the risk of runway incidents and improving overall airport operations.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-6" role="tabpanel" aria-labelledby="cs-tab-6" hidden>
          <div class="cs-panel-media"><img src="/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif" alt="Intelligent quality control in manufacturing"></div>
          <div class="cs-panel-copy">
            <h3>Intelligent Quality Control in Manufacturing</h3>
            <p>Our AI-powered quality control system automatically detects defects, inconsistencies, and quality issues in manufacturing processes. With 99.8% accuracy, the system reduces manual inspection time by 75% while improving product quality and reducing waste across production lines.</p>
            <a href="/#contact-form" class="de-btn de-btn-primary">Read More</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
