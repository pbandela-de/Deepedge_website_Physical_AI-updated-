/** Shared Industry Showcase case-study tabs. */
export const SOLUTION_CASE_STUDIES_HTML = `<div class="cs-cases">
      <div class="cs-tabs" role="tablist" aria-label="Case studies">
        <button type="button" class="cs-tab active" role="tab" id="cs-tab-1" aria-selected="true" aria-controls="cs-panel-1">Weed Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-3" aria-selected="false" aria-controls="cs-panel-3">Corn Plant Counting</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-4" aria-selected="false" aria-controls="cs-panel-4">Citrus Disease Detection</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-5" aria-selected="false" aria-controls="cs-panel-5">Eyelash Extension Robot</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-6" aria-selected="false" aria-controls="cs-panel-6">Smart Baby Monitoring</button>
        <button type="button" class="cs-tab" role="tab" id="cs-tab-7" aria-selected="false" aria-controls="cs-panel-7">UAV Perception AI</button>
      </div>
      <div class="cs-panels">
        <div class="cs-panel active" id="cs-panel-1" role="tabpanel" aria-labelledby="cs-tab-1">
          <div class="cs-panel-media"><img src="/images/case-studies/case-weed-detection.jpg" alt="Crop rows in a field with green crop detections and magenta weed detections"></div>
          <div class="cs-panel-copy">
            <h3>Precision weed detection in agriculture</h3>
            <p>Custom CNNs distinguish carrot crops from weeds in RGB images from tractor-mounted cameras. The models were optimized for NVIDIA Jetson and integrated with robotic sprayers and weeders.</p>
            <a href="/case-studies/precision-weed-detection-agriculture/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-3" role="tabpanel" aria-labelledby="cs-tab-3" hidden>
          <div class="cs-panel-media"><img src="/images/case-studies/case-corn-counting.jpg" alt="Young corn plants in soil with red corn detection boxes"></div>
          <div class="cs-panel-copy">
            <h3>Corn plant counting for yield forecasting</h3>
            <p>Automated corn plant counting uses dataset quality checks, model training, and deployment across edge and cloud systems to support yield forecasts.</p>
            <a href="/case-studies/corn-plant-counting-yield-forecasting/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-4" role="tabpanel" aria-labelledby="cs-tab-4" hidden>
          <div class="cs-panel-media"><img src="/images/case-studies/case-citrus-disease.jpg" alt="Citrus fruit on a tree with green healthy fruit boxes and red disease boxes"></div>
          <div class="cs-panel-copy">
            <h3>Citrus disease detection from multi-source imagery</h3>
            <p>Images from several sources support detection of citrus disease and pest symptoms, with edge deployment and synchronization for farms with limited connectivity.</p>
            <a href="/case-studies/citrus-disease-detection/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-5" role="tabpanel" aria-labelledby="cs-tab-5" hidden>
          <div class="cs-panel-media"><img src="/images/case-studies/case-eyelash-robotics.jpg" alt="Robotic applicator placing an eyelash extension on a closed eye"></div>
          <div class="cs-panel-copy">
            <h3>Computer vision for eyelash extension robotics</h3>
            <p>Multiple vision models and stereo cameras provide perception, while reinforcement learning controls the position of the robotic prongs.</p>
            <a href="/case-studies/eyelash-extension-robotics/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-6" role="tabpanel" aria-labelledby="cs-tab-6" hidden>
          <div class="cs-panel-media"><img src="/images/case-studies/case-baby-monitoring.png" alt="Sleeping baby in a crib with a blue baby detection box"></div>
          <div class="cs-panel-copy">
            <h3>Smart baby monitoring on embedded hardware</h3>
            <p>Vision and audio models were optimized with quantization and sparsification to run on Ambarella CV28 embedded hardware.</p>
            <a href="/case-studies/smart-baby-monitoring/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
        <div class="cs-panel" id="cs-panel-7" role="tabpanel" aria-labelledby="cs-tab-7" hidden>
          <div class="cs-panel-media"><img src="/images/case-studies/case-uav-perception.png" alt="Aerial runway view with runway and airplane detection boxes"></div>
          <div class="cs-panel-copy">
            <h3>UAV perception for autonomous aviation</h3>
            <p>Runway localization, airborne object detection, visual mapping, tracking, and re-identification support navigation when GPS is unreliable.</p>
            <a href="/case-studies/uav-perception-ai/" class="de-btn de-btn-primary">Read the case study</a>
          </div>
        </div>
      </div>
    </div>`;
