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
                <h1>Manage and version image datasets for <span class="de-accent de-accent-inline">training pipelines</span></h1>
                <p class="de-hero-copy">DeepEdge Data lets computer vision teams import image and video datasets, save versions as contents change, and inspect samples before labeling or training. A selected version can then move to Label, Train, or Evaluate.</p>
                <div class="de-hero-buttons">
                    <a href="#contact-form" class="de-button de-button-primary">Book a technical demo</a>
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
                    <img class="de-hero-image" src="/images/platform/data/hero.png" alt="DeepEdge Data workspace showing project datasets, sample grid, and version metadata" width="1250" height="848" fetchpriority="high" />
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
            <h2 class="de-title">Keep dataset versions organized within each project</h2>
        <p class="de-subtitle">Create datasets within a project, browse samples by version, and inspect metadata and annotations. Select the saved version that labeling or training should use.</p>
    </div>
        <div class="de-platform-layout">
            <div class="de-platform-tabs de-platform-tabs-compact" role="tablist" aria-label="Dataset platform features">
                <button class="de-platform-tab active" type="button" role="tab" aria-selected="true" data-bg="/images/platform/data/hero.png">
                    <strong>Dataset Workspace</strong>
                    <span>View the datasets that belong to a project in one workspace.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platform/data/hero.png">
                    <strong>Dataset Explorer</strong>
                    <span>Open and preview samples from a selected dataset version.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platform/data/dashboard.png">
                    <strong>Dataset Information</strong>
                    <span>Review dataset details, annotations, processing status, and analytics.</span>
                </button>
                <button class="de-platform-tab" type="button" role="tab" aria-selected="false" data-bg="/images/platform/data/version-history.png">
                    <strong>Dataset Version History</strong>
                    <span>See saved snapshots that record the dataset as its contents change.</span>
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
        <h2 class="de-title">How Data prepares datasets for labeling and training</h2>
        <p class="de-subtitle">Labeling, training, and evaluation jobs can refer to a specific dataset version.</p>
    </div>
    <div class="de-cap-grid">
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-folder-plus" aria-hidden="true"></i></div>
            <h3>Dataset creation</h3>
            <p>Create a named dataset inside a project, then add samples when the dataset is created or later.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-code-branch" aria-hidden="true"></i></div>
            <h3>Dataset versioning</h3>
            <p>Save identifiable versions as the dataset changes, and connect labeling, training, or evaluation jobs to one version.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-magnifying-glass" aria-hidden="true"></i></div>
            <h3>Sample review</h3>
            <p>Preview media and inspect dataset, version, annotation, and processing details before moving to the next stage.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-chart-column" aria-hidden="true"></i></div>
            <h3>Dataset analytics</h3>
            <p>Use class distributions to find imbalance and gaps that need review. These results describe the dataset and do not guarantee model accuracy.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-tags" aria-hidden="true"></i></div>
            <h3>Metadata with samples</h3>
            <p>Review processing details and sample metadata alongside the media and its annotations.</p>
        </article>
        <article class="de-cap-card">
            <div class="de-cap-icon"><i class="fas fa-draw-polygon" aria-hidden="true"></i></div>
            <h3>Label handoff</h3>
            <p>Send a selected dataset version to DeepEdge Label when it is ready for annotation.</p>
        </article>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="data-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Import paths</h2>
        <p class="de-subtitle">Import data from files on your computer, from Amazon S3, or from a dataset version already stored in DeepEdge.</p>
    </div>
    <div class="de-import-paths">
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-computer" aria-hidden="true"></i></div>
            <h3>Local upload</h3>
            <p>Drag and drop or browse to upload images, videos, folders, or ZIP archives from your computer.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-cloud" aria-hidden="true"></i></div>
            <h3>Amazon S3</h3>
            <p>Import from Amazon S3 with a public bucket URL and the ZIP file name, or with a presigned URL.</p>
        </article>
        <article class="de-cap-card de-import-path">
            <div class="de-cap-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></div>
            <h3>Project-to-project</h3>
            <p>Select the source project, dataset, and version to reuse data that is already stored in DeepEdge.</p>
        </article>
    </div>
    <p class="de-data-note de-import-review">Check the source, sample count, and processing options before submitting. The page shows upload and processing progress while the import runs.</p>
</div>
</section>`,
    `<section class="de-section de-alt de-cap-section" id="file-types">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Supported media types</h2>
        <p class="de-subtitle">DeepEdge Data accepts common image formats, ZIP archives, and MP4 or AVI video for computer vision datasets.</p>
    </div>
    <div class="de-file-kinds">
        <article class="de-cap-card de-file-kind">
            <div class="de-cap-icon"><i class="fas fa-images" aria-hidden="true"></i></div>
            <h3>Images and ZIP archives</h3>
            <p>Upload individual image files, or place multiple files in a ZIP archive for bulk import.</p>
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
    <p class="de-data-note de-file-types-note">Support for an image or video file type does not mean that every annotation format is available for that task.</p>
</div>
</section>`,
    `<section class="de-section de-light de-cap-section" id="annotated-import">
<div class="de-inner">
    <div class="de-center">
        <h2 class="de-title">Import existing annotations</h2>
        <p class="de-subtitle">Use <strong>Import/Load Labels</strong> to import existing annotations in the format used by your task, instead of labeling the data again. Supported imports can include Train, Test, and Val folder splits.</p>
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
    <p class="de-map-lead">Use <strong>Map to New Labels</strong> to map imported class names to the names in your labeling scheme.</p>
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
        <p class="de-subtitle">Extract frames from MP4 or AVI videos to create datasets for Label, Train, and Evaluate. You can also keep the source video for inference workflows.</p>
    </div>
    <ul class="de-video-facts">
        <li><strong>0.1–30 FPS</strong> Frame extraction rate. The default is 1 FPS, and a higher rate creates more frames and takes longer to process.</li>
        <li><strong>Clean frames</strong> Solid-color frames are discarded during extraction.</li>
        <li><strong>Near-duplicates</strong> Optional filtering through Avoid Similar Images and Similarity Cap removes near-duplicate frames.</li>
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
                <span>Which sources and file types are supported?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                DeepEdge Data imports files from local storage, Amazon S3, and other DeepEdge projects. Supported images: <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.webp</code>, <code>.tif</code>, <code>.tiff</code>, <code>.bmp</code>. Archives: <code>.zip</code>. Video: <code>.mp4</code> and <code>.avi</code>.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Can I build training sets from video?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Yes. DeepEdge Data extracts frames from MP4 and AVI video at 0.1 to 30 FPS, with 1 FPS as the default. Solid-color frames are removed, and near-duplicate frames can be filtered.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Why version datasets?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                A dataset version records the contents used by a labeling, training, or evaluation job. Teams can return to that version and see which data produced a result.
            </div>
        </div>
        <div class="de-faq">
            <button class="de-faq-button" type="button" aria-expanded="false">
                <span>Which annotation formats can I import?</span>
                <span class="de-faq-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="de-faq-answer">
                Depending on the task, DeepEdge Data can import VOC, COCO, YOLO, CNTK, MASK, or FolderOnly annotations. If imported class names differ from your labels, use Map to New Labels to rename them.
            </div>
        </div>
    </div>
</div>
</section>`,
    `<section class="de-section de-light de-final-section">
<div class="de-final-wrap">
    <div class="de-inner">
        <div class="de-final-cta">
            <h2>Discuss dataset import and versioning with DeepEdge</h2>
            <p>Share your media types, annotation formats, and how dataset versions should move into Label and Train.</p>
            <div class="de-final-buttons">
                <a href="#contact-form" class="de-button de-button-white">Book a technical demo</a>
                <a href="/#platform" class="de-button de-final-outline">Explore the DeepEdge platform</a>
            </div>
        </div>
    </div>
</div>
</section>`
  ],
  scripts: [],
  supplement: "",
};
