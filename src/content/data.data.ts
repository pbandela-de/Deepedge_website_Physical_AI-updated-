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
                <span class="de-module">DATA</span>
                <h1>Versioned datasets for <span class="de-accent de-accent-inline">computer vision pipelines</span></h1>
                <p class="de-hero-copy">Create and import image and video datasets, snapshot versions as contents change, inspect samples and class distributions, then send a pinned version into Label, Train, or Evaluate.</p>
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
                    <img class="de-hero-image" src="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png" alt="DeepEdge Data workspace showing project datasets, sample grid, and version metadata" width="1250" height="848" fetchpriority="high" />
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
            <h2 class="de-title">Dataset workspace inside each project</h2>
        <p class="de-subtitle">Create datasets under a project, browse samples by version, inspect metadata and annotations, and pin the snapshot you send into labeling or training.</p>
    </div>
        <div class="de-platform-layout">
            <div class="de-platform-tabs de-platform-tabs-compact" role="tablist" aria-label="Dataset platform features">
                <button class="de-platform-tab active" type="button" role="tab" aria-selected="true" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png">
                    <strong>Dataset Workspace</strong>
                    <span>Project-scoped datasets in one place.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-herosection.png">
                    <strong>Dataset Explorer</strong>
                    <span>Preview samples for any dataset version.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-dashboard.png">
                    <strong>Dataset Information</strong>
                    <span>Details, annotations, processing, and analytics.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platfrom-section/Detailed%20pages%20of%20platform/data-version%20history.png">
                    <strong>Dataset Version History</strong>
                    <span>Identifiable snapshots as contents change.</span>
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
        <h2 class="de-title">What Data handles in the lifecycle</h2>
        <p class="de-subtitle">Create, import, version, and review the datasets that feed Label, Train, and Evaluate—without inventing a separate data silo.</p>
    </div>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-folder-plus" aria-hidden="true"></i></div>
            <h3>Dataset creation</h3>
            <p>Create a named dataset inside a DeepEdge project, then add samples immediately or after the shell exists.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-cloud-arrow-up" aria-hidden="true"></i></div>
            <h3>Multi-source import</h3>
            <p>Ingest from local disk, Amazon S3 (bucket URL + ZIP or presigned URL), or an existing dataset version in another project.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Dataset versioning</h3>
            <p>Snapshot identifiable versions as contents change, then bind Label, Train, or Evaluate jobs to a specific version.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-magnifying-glass" aria-hidden="true"></i></div>
            <h3>Sample review</h3>
            <p>Preview media and inspect dataset, version, annotation, and processing fields before you commit a pipeline stage.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-chart-column" aria-hidden="true"></i></div>
            <h3>Dataset analytics</h3>
            <p>Class distributions and health signals surface imbalance and gaps to investigate—they are diagnostics, not model-performance guarantees.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-tags" aria-hidden="true"></i></div>
            <h3>Metadata with samples</h3>
            <p>Keep processing and sample metadata visible alongside media and annotations during review.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-arrows-rotate" aria-hidden="true"></i></div>
            <h3>Cross-project reuse</h3>
            <p>Import a dataset version from another project by selecting source project, dataset, and version—no re-upload required.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-draw-polygon" aria-hidden="true"></i></div>
            <h3>Label handoff</h3>
            <p>Send a dataset version into the DeepEdge Label workspace when you are ready to annotate or continue labeling.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="data-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Import paths</h2>
        <p class="de-subtitle">Ingest from local disk, Amazon S3, or an existing DeepEdge dataset version.</p>
    </div>
    <div class="de-import-paths">
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-computer" aria-hidden="true"></i></div>
            <h3>Local upload</h3>
            <p>Drag-and-drop or browse images, video, folders, or ZIP archives from your machine.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Amazon S3</h3>
            <p>Import via public bucket URL + ZIP object name, or a presigned URL.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Project-to-project</h3>
            <p>Select source project, dataset, and version to reuse data already in DeepEdge.</p>
        </article>
    </div>
    <p class="de-data-note de-import-review">Review source, sample count, and processing options before submit. Upload and processing progress is shown while the import runs.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="file-types">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Supported media types</h2>
        <p class="de-subtitle">Image, archive, and video inputs used by typical computer-vision training pipelines.</p>
    </div>
    <div class="de-file-kinds">
        <article class="de-cap-card de-file-kind">
            <div class="de-cap-icon"><i class="fas fa-images" aria-hidden="true"></i></div>
            <h3>Images and ZIP archives</h3>
            <p>Upload image files directly or package them in a ZIP for bulk ingest.</p>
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
            <p>MP4 and AVI can be frame-extracted for labeling and training.</p>
            <ul class="de-fmt-chips">
                <li>.mp4</li>
                <li>.avi</li>
            </ul>
        </article>
    </div>
    <p class="de-data-note de-file-types-note">Accepted media extensions are independent of annotation formats: supporting an image or video type does not imply every label schema is available for that task.</p>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="annotated-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Import existing annotations</h2>
        <p class="de-subtitle">Enable <strong>Import/Load Labels</strong> and select the schema for your task instead of relabeling from scratch. Where supported, include Train, Test, and Val folder splits.</p>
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
    <p class="de-map-lead">Class names differ from your taxonomy? Use <strong>Map to New Labels</strong> to remap them on import.</p>
    <ul class="de-data-map">
        <li><code>car</code> <span aria-hidden="true">→</span> <code>vehicle</code></li>
        <li><code>person</code> <span aria-hidden="true">→</span> <code>human</code></li>
    </ul>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="video-processing">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Video → frame datasets</h2>
        <p class="de-subtitle">Extract frames from MP4 or AVI for Label, Train, and Evaluate. Optionally retain the source clip for inference workflows.</p>
    </div>
    <ul class="de-video-facts">
        <li><strong>0.1–30 FPS</strong> Extraction rate; default 1 FPS. Higher rates increase frame count and processing time.</li>
        <li><strong>Clean frames</strong> Solid-color frames are discarded during extraction.</li>
        <li><strong>Near-duplicates</strong> Optional Avoid Similar Images / Similarity Cap filtering.</li>
        <li><strong>Source retention</strong> Video for Inference keeps the original file alongside extracted frames.</li>
    </ul>
</div>
</section>`,
    `<section class="de-section de-light de-faq-section">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Data FAQs</h2>
    </div>
    <div class="de-faq-list">
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>What does the Data area do in DeepEdge?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Data is where you create datasets, import media, manage versions, review samples and analytics, and hand pinned versions to Label, Train, and Evaluate in the Physical AI lifecycle.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which sources and file types are supported?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Local uploads, Amazon S3, and reuse of a dataset version from another DeepEdge project. Image and archive extensions: <code>.zip</code>, <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.webp</code>, <code>.tif</code>, <code>.tiff</code>, and <code>.bmp</code>. Video: <code>.mp4</code> and <code>.avi</code>. Annotation schemas depend on the CV task.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>How do local and S3 imports work?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Locally, drag and drop files, browse to select them, or upload a folder; you can review the selection and reset before submit. For Amazon S3, use a public bucket URL plus ZIP object name, or a presigned URL. After submit, DeepEdge shows upload and processing progress—duration scales with payload size.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I build training sets from video?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. MP4 and AVI extract at 0.1–30 FPS (default 1 FPS). Higher rates yield more frames and longer processing. Frames are named from the video and frame index. Solid-color frames are discarded. Optional Avoid Similar Images / Similarity Cap filters near-duplicates. Video for Inference retains the source file; extracted frames can be labeled in Label, or you can import annotations if they already exist.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Why version datasets?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Versioning keeps identifiable snapshots as contents change so teams can audit which exact dataset state fed a labeling job, training run, or evaluation.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I reuse datasets across projects?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. Import an existing dataset version from another project by selecting the source project, dataset, and version.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which annotation formats can I import?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Enable Import/Load Labels and choose the format for the task: VOC, COCO, YOLO, and CNTK for object detection; COCO and YOLO for segmentation and instance segmentation; MASK for semantic segmentation; FolderOnly for classification; COCO for object tracking; COCO and YOLO for keypoint detection. COCO uses <code>annotations.json</code> (categories, images, annotations) with images in the image directory, or a <code>data</code> folder for classification. Pascal VOC uses one XML file per image, with object names and bounding boxes. YOLO uses <code>data.yaml</code> or <code>data.yml</code> for class names, with separate <code>images</code> and <code>labels</code> folders. MASK uses mask images and <code>class2idx.json</code>. FolderOnly uses one folder per class. Formats that allow it can include Train, Test, and Val folders. Map to New Labels if imported names differ—for example <code>car</code> to <code>vehicle</code>, <code>person</code> to <code>human</code>.
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Need a walkthrough of dataset import and versioning?</h2>
            <p>Talk through your media types, annotation schemas, and how Data should hand off into Label and Train for your pipeline.</p>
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
