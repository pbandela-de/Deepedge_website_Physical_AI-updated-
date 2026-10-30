import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-section de-light">
<div class="de-data-hero">
    <div class="de-inner">
        <a href="/#platform" class="de-back">
            <span aria-hidden="true">←</span>
            <span>Back to Platform</span>
        </a>
        <div class="de-data-hero-grid">
            <div class="de-hero-content">
                <span class="de-module">DATA MANAGEMENT</span>
                <h1>Build Better AI with <span class="de-accent de-accent-inline">Data You Can Trust</span></h1>
                <p class="de-hero-copy">Bring images and video into one workspace. Create datasets, manage versions, review what you have, and send data into labeling, training, and evaluation.</p>
                <div class="de-hero-buttons">
                    <a href="#contact-form" class="de-button de-button-primary">Request a Technical Demo</a>
                </div>
            </div>
            <div class="de-window-wrap">
                <div class="de-window">
                    <div class="de-window-top">
                        <div class="de-window-dots" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <span class="de-window-name">DeepEdge</span>
                        <span class="de-window-control" aria-hidden="true"></span>
                    </div>
                    <img class="de-hero-image" src="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png" alt="DeepEdge dataset workspace with project navigation, sample images, and dataset version information" width="1250" height="848" fetchpriority="high" />
                </div>
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-platform-section">
<div class="de-platform-wrap">
    <div class="de-inner">
        <div class="de-center">
            <h2 class="de-title">One Platform for Every Dataset</h2>
        <p class="de-subtitle">Create datasets in your projects. Inspect contents, track versions, and prepare data for labeling, training, and evaluation.</p>
    </div>
        <div class="de-platform-layout">
            <div class="de-platform-tabs de-platform-tabs-compact" role="tablist" aria-label="Dataset platform features">
                <button class="de-platform-tab active" type="button" role="tab" aria-selected="true" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png">
                    <strong>Dataset Workspace</strong>
                    <span>Keep project datasets in one place.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png">
                    <strong>Dataset Explorer</strong>
                    <span>Preview samples in any dataset version.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-dashboard.png">
                    <strong>Dataset Information</strong>
                    <span>See details, annotations, processing info, and analytics.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-version%20history.png">
                    <strong>Dataset Version History</strong>
                    <span>Keep identifiable snapshots as the data changes.</span>
                </button>
            </div>
            <div class="de-platform-image" id="dePlatformImage" role="img" aria-label="DeepEdge dataset workspace preview"></div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="core-capabilities">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Core Data Management Capabilities</h2>
        <p class="de-subtitle">One workspace for creating, importing, reviewing, and versioning the data your models train on.</p>
    </div>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-folder-plus" aria-hidden="true"></i></div>
            <h3>Dataset Creation</h3>
            <p>Create a named dataset in a DeepEdge project and add data now or later.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-cloud-arrow-up" aria-hidden="true"></i></div>
            <h3>Flexible Data Import</h3>
            <p>Bring data from your computer, Amazon S3, or another DeepEdge project.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Dataset Version Management</h3>
            <p>Keep snapshots as the dataset changes, then use a version in labeling, training, or evaluation.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-magnifying-glass" aria-hidden="true"></i></div>
            <h3>Data Review</h3>
            <p>Preview samples and inspect dataset, version, annotation, and processing information.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-chart-column" aria-hidden="true"></i></div>
            <h3>Dataset Analytics</h3>
            <p>Class distributions and dataset health help you see what to investigate. They do not guarantee model performance or remove bias.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-tags" aria-hidden="true"></i></div>
            <h3>Metadata Alongside Samples</h3>
            <p>View metadata and processing information next to samples and annotations.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-arrows-rotate" aria-hidden="true"></i></div>
            <h3>Reusable Across Projects</h3>
            <p>Reuse a dataset version from another project without starting over.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-draw-polygon" aria-hidden="true"></i></div>
            <h3>Annotation-Ready</h3>
            <p>Send a dataset version into the DeepEdge labeling workflow.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="data-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Bring Data In From Where It Already Lives</h2>
        <p class="de-subtitle">Upload from your computer, pull from Amazon S3, or reuse a dataset already in DeepEdge.</p>
    </div>
    <div class="de-import-paths">
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-computer" aria-hidden="true"></i></div>
            <h3>Your computer</h3>
            <p>Upload images, video, or a ZIP from the machine in front of you.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Amazon S3</h3>
            <p>Import with a public bucket URL and ZIP name, or a presigned URL.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Another project</h3>
            <p>Reuse a dataset version by choosing the source project, dataset, and version.</p>
        </article>
    </div>
    <p class="de-data-note de-import-review">Review source, samples, and processing options before you submit. Progress shows as the import runs.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="file-types">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Images, Archives, and Video</h2>
        <p class="de-subtitle">Import the file types your computer-vision workflows already use.</p>
    </div>
    <div class="de-file-kinds">
        <article class="de-cap-card de-file-kind">
            <div class="de-cap-icon"><i class="fas fa-images" aria-hidden="true"></i></div>
            <h3>Images and archives</h3>
            <p>ZIP archives upload with your images.</p>
            <ul class="de-fmt-chips">
                <li>.jpg</li>
                <li>.jpeg</li>
                <li>.png</li>
                <li>.webp</li>
                <li>.tif</li>
                <li>.tiff</li>
                <li>.bmp</li>
                <li>.zip</li>
            </ul>
        </article>
        <article class="de-cap-card de-file-kind">
            <div class="de-cap-icon"><i class="fas fa-video" aria-hidden="true"></i></div>
            <h3>Video</h3>
            <p>Videos can be split into frames.</p>
            <ul class="de-fmt-chips">
                <li>.mp4</li>
                <li>.avi</li>
            </ul>
        </article>
    </div>
    <p class="de-data-note de-file-types-note">File extensions and annotation formats are separate: an accepted image or video does not mean every label format is available.</p>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="annotated-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Bring Existing Labels In</h2>
        <p class="de-subtitle">Already annotated? Turn on <strong>Import/Load Labels</strong> and choose the format for your task instead of labeling from scratch. Formats that allow it can use Train, Test, and Val folders.</p>
    </div>
    <ul class="de-task-grid">
        <li class="de-task-item">
            <h4>Object Detection</h4>
            <ul class="de-fmt-chips">
                <li>VOC</li>
                <li>COCO</li>
                <li>YOLO</li>
                <li>CNTK</li>
            </ul>
        </li>
        <li class="de-task-item">
            <h4>Segmentation / Instance Segmentation</h4>
            <ul class="de-fmt-chips">
                <li>COCO</li>
                <li>YOLO</li>
            </ul>
        </li>
        <li class="de-task-item">
            <h4>Semantic Segmentation</h4>
            <ul class="de-fmt-chips">
                <li>MASK</li>
            </ul>
        </li>
        <li class="de-task-item">
            <h4>Classification</h4>
            <ul class="de-fmt-chips">
                <li>FolderOnly</li>
            </ul>
        </li>
        <li class="de-task-item">
            <h4>Object Tracking</h4>
            <ul class="de-fmt-chips">
                <li>COCO</li>
            </ul>
        </li>
        <li class="de-task-item">
            <h4>Keypoint Detection</h4>
            <ul class="de-fmt-chips">
                <li>COCO</li>
                <li>YOLO</li>
            </ul>
        </li>
    </ul>
    <p class="de-map-lead">Different names in the file? <strong>Map to New Labels</strong> aligns them on import.</p>
    <ul class="de-data-map">
        <li><code>car</code> <span aria-hidden="true">→</span> <code>vehicle</code></li>
        <li><code>person</code> <span aria-hidden="true">→</span> <code>human</code></li>
    </ul>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="video-processing">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Turn Video into Training Frames</h2>
        <p class="de-subtitle">Upload MP4 or AVI and extract frames for labeling, training, and evaluation. Keep the original clip when you need it for inference.</p>
    </div>
    <ul class="de-video-facts">
        <li><strong>0.1–30 FPS</strong> Frame extraction. Default 1 FPS.</li>
        <li><strong>Clean frames</strong> Solid-color frames are discarded.</li>
        <li><strong>Similar images</strong> Optional near-duplicate filtering with Similarity Cap.</li>
        <li><strong>Keep the video</strong> Video for Inference retains the original file.</li>
    </ul>
</div>
</section>`,
    `<section class="de-section de-light de-faq-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">DeepEdge Data Management FAQs</h2>
    </div>
    <div class="de-faq-list">
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is an AI data management platform?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                An AI data management platform helps teams organize, inspect, and prepare datasets for machine learning. DeepEdge lets you create datasets, import data, manage versions, review analytics, and connect datasets to labeling, training, and evaluation.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which data sources and file formats does DeepEdge support?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Local computer uploads, Amazon S3, and reuse of a dataset version from another DeepEdge project. Image and archive extensions: <code>.zip</code>, <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.webp</code>, <code>.tif</code>, <code>.tiff</code>, and <code>.bmp</code>. Video: <code>.mp4</code> and <code>.avi</code>. Annotation formats depend on the task.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>How do I upload from my computer or Amazon S3?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                From your computer, drag and drop files, browse to select them, or upload a folder. You can review the selection and start over before you submit. From Amazon S3, use a public bucket URL plus ZIP file name, or a presigned URL. After you submit, DeepEdge shows upload and processing progress—time depends on how much data you send.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I import video data for computer vision model training?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. MP4 and AVI files extract at 0.1 to 30 frames per second (default 1 FPS). A higher rate produces more frames and can increase dataset size and processing time. Frames are saved using the video name and frame number. Solid-color frames are discarded. Avoid Similar Images and Similarity Cap filter near-duplicates. Video for Inference keeps the original file; extracted frames can be labeled in the Label workspace, or you can import annotations if they already exist.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What is dataset versioning, and why is it important for machine learning?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Dataset versioning keeps identifiable snapshots as contents change. Teams can inspect each state and know which version went into labeling, training, or evaluation.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I reuse datasets across projects in DeepEdge?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. Import an existing dataset version from another project by selecting the source project, dataset, and version.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I import existing annotated datasets into DeepEdge?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. Turn on Import/Load Labels and choose the format for the task: VOC, COCO, YOLO, and CNTK for object detection; COCO and YOLO for segmentation and instance segmentation; MASK for semantic segmentation; FolderOnly for classification; COCO for object tracking; COCO and YOLO for keypoint detection. COCO uses <code>annotations.json</code> (categories, images, annotations) with images in the image directory, or a <code>data</code> folder for classification. Pascal VOC uses one XML file per image, with object names and bounding boxes. YOLO uses <code>data.yaml</code> or <code>data.yml</code> for class names, with separate <code>images</code> and <code>labels</code> folders. MASK uses mask images and <code>class2idx.json</code>. FolderOnly uses one folder per class. Formats that allow it can include Train, Test, and Val folders. Map to New Labels if imported names differ—for example <code>car</code> to <code>vehicle</code>, <code>person</code> to <code>human</code>.
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Ready to Build Better AI with Better Data?</h2>
            <p>Import data, inspect what you have, manage versions, and prepare datasets for model development—in one DeepEdge workspace.</p>
            <div class="de-final-buttons">
                <a href="#contact-form" class="de-button de-button-white">Request a Technical Demo</a>
                <a href="/#platform" class="de-button de-final-outline">Explore the DeepEdge Platform</a>
            </div>
        </div>
    </div>
</div>
</section>`
  ],
  scripts: [
    `(function(){

    const section =
        document.currentScript.closest(
            ".de-platform-section"
        );

    if(!section){
        return;
    }


    const tabs =
        section.querySelectorAll(
            ".de-platform-tab"
        );


    const image =
        section.querySelector(
            "#dePlatformImage"
        );


    if(!image){
        return;
    }


    tabs.forEach(function(tab){

        tab.addEventListener(
            "click",
            function(){

                /* REMOVE ACTIVE STATE */

                tabs.forEach(function(item){

                    item.classList.remove(
                        "active"
                    );

                    item.setAttribute(
                        "aria-selected",
                        "false"
                    );

                });


                /* ACTIVATE CLICKED TAB */

                tab.classList.add(
                    "active"
                );


                tab.setAttribute(
                    "aria-selected",
                    "true"
                );


                /* GET PREVIEW IMAGE */

                const background =
                    tab.getAttribute(
                        "data-bg"
                    );


                /* CHANGE IMAGE */

                if(background){

                    image.style.opacity=".78";


                    window.setTimeout(
                        function(){

                            image.style.backgroundImage =
                                'url("' +
                                background +
                                '")';

                            image.style.opacity="1";

                        },
                        120
                    );

                }

            }
        );

    });

})();`,
    `(function(){

    const section =
        document.currentScript.closest(
            ".de-faq-section"
        );


    if(!section){
        return;
    }


    const items =
        section.querySelectorAll(
            ".de-faq"
        );


    items.forEach(function(item){

        const button =
            item.querySelector(
                ".de-faq-button"
            );


        button.addEventListener(
            "click",
            function(){

                const open =
                    item.classList.contains(
                        "open"
                    );


                items.forEach(function(other){

                    other.classList.remove(
                        "open"
                    );


                    const otherButton =
                        other.querySelector(
                            ".de-faq-button"
                        );


                    otherButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                });


                if(!open){

                    item.classList.add(
                        "open"
                    );


                    button.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                }

            }
        );

    });

})();`
  ],
  supplement: "",
};
