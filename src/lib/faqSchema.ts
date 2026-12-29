/** FAQPage structured data copied from the visible FAQ questions and answers. */
const FAQ_SCHEMA: Record<string, [question: string, answer: string][]> = {
  "data": [
    [
      "Which sources and file types are supported?",
      "DeepEdge Data imports files from local storage, Amazon S3, and other DeepEdge projects. Supported images: .jpg, .jpeg, .png, .webp, .tif, .tiff, .bmp. Archives: .zip. Video: .mp4 and .avi.",
    ],
    [
      "Can I build training sets from video?",
      "Yes. DeepEdge Data extracts frames from MP4 and AVI video at 0.1 to 30 FPS, with 1 FPS as the default. Solid-color frames are removed, and near-duplicate frames can be filtered.",
    ],
    [
      "Why version datasets?",
      "A dataset version records the contents used by a labeling, training, or evaluation job. Teams can return to that version and see which data produced a result.",
    ],
    [
      "Which annotation formats can I import?",
      "Depending on the task, DeepEdge Data can import VOC, COCO, YOLO, CNTK, MASK, or FolderOnly annotations. If imported class names differ from your labels, use Map to New Labels to rename them.",
    ],
  ],
  "label": [
    [
      "Which label geometries are available?",
      "Available labels include bounding boxes, polygons, segmentation masks, keypoints, 3D cuboids, object tracks, and audio transcription. The available choices depend on the data type and task.",
    ],
    [
      "How does model-assisted labeling work?",
      "A model proposes labels such as boxes, polygons, or tracks. Annotators correct those suggestions, and reviewers confirm the labels before the dataset is used for training.",
    ],
    [
      "Is human review required?",
      "Yes. Labels pass through human review and approval before a dataset version is marked ready for training.",
    ],
    [
      "Does Label support video object tracking?",
      "Yes. Video tracking and interpolation keep an object’s identity consistent across frames, which reduces repeated labeling of the same object.",
    ],
    [
      "How do teams collaborate on labeling projects?",
      "Teams can create tasks, assign annotators and reviewers, share annotation guidelines, and track progress by project.",
    ],
    [
      "How is label quality managed?",
      "Label quality is managed through review workflows, consensus labeling, issue tracking, quality checks, and approval before training.",
    ],
  ],
  "train": [
    [
      "What types of AI models can I train with DeepEdge?",
      "DeepEdge supports training for computer vision, audio, time-series, and multimodal models. Vision tasks include detection, classification, segmentation, and tracking.",
    ],
    [
      "Can DeepEdge support custom model training?",
      "Yes. You can train a custom model or fine-tune a pretrained model on your own labeled dataset versions.",
    ],
    [
      "Does DeepEdge support hyperparameter optimization?",
      "Yes. Hyperparameter optimization searches training configurations and records each experiment so the results can be compared.",
    ],
    [
      "Can I track my training experiments?",
      "Yes. DeepEdge Train logs configurations, metrics, dataset versions, and checkpoints for each experiment.",
    ],
    [
      "Can models be trained for edge devices?",
      "Yes. Model compression and quantization-aware training, including INT8-oriented training, help prepare models for the memory and compute limits of edge devices.",
    ],
    [
      "Does DeepEdge support offline or air-gapped training?",
      "Yes. DeepEdge supports training in offline and air-gapped environments, as well as distributed training on cloud GPUs.",
    ],
  ],
  "evaluate": [
    [
      "Can I compare multiple models?",
      "Yes. DeepEdge Evaluate compares model architectures and versions using the same validation data, criteria, and metrics, so the comparison is consistent.",
    ],
    [
      "Can I benchmark across hardware?",
      "Yes. You can measure latency and frames per second on supported edge and cloud hardware, including NVIDIA Jetson and other listed targets.",
    ],
    [
      "Which evaluation metrics are supported?",
      "Supported metrics include accuracy, precision, recall, F1, mAP, IoU, Dice score, latency, frames per second, memory use, and power consumption.",
    ],
    [
      "Can I export reports?",
      "Yes. Evaluation reports can be exported as PDF or HTML files for review and sharing with the team.",
    ],
    [
      "Can I evaluate custom models?",
      "Yes. DeepEdge Evaluate can assess checkpoints trained in DeepEdge and models imported from training done elsewhere.",
    ],
  ],
  "deploy": [
    [
      "Where can I deploy models with DeepEdge?",
      "DeepEdge Deploy supports cloud, edge, embedded, and on-premises targets. Listed targets include AWS, Azure, Google Cloud, Kubernetes, Docker, NVIDIA Jetson, Ambarella, Qualcomm, ARM, and Intel.",
    ],
    [
      "How are models packaged for production?",
      "DeepEdge Deploy packages a model with the dependencies required by its target, such as a Docker container or an embedded runtime. Supported runtime options include TensorRT, OpenVINO, and ONNX.",
    ],
    [
      "Can I update edge fleets without downtime?",
      "Yes. Edge fleets can receive over-the-air updates, and new versions can be introduced through canary or blue-green releases to limit disruption.",
    ],
    [
      "Which inference runtimes are supported?",
      "Supported inference options include TensorRT for NVIDIA platforms, OpenVINO for Intel hardware, and ONNX for compatible runtimes. The choice depends on the deployment target.",
    ],
    [
      "Can I roll back a deployment if something goes wrong?",
      "Yes. DeepEdge Deploy keeps version history, so a release that causes problems can be rolled back to a previous stable version.",
    ],
    [
      "How do I monitor models after they are in production?",
      "DeepEdge Deploy tracks requests, latency, and CPU, GPU, and memory use on live services. Alerts and logs help teams investigate performance drops and failures.",
    ],
  ],
  "device-farm": [
    [
      "Can I remotely access physical devices?",
      "Yes. Secure remote access lets engineers test, debug, and benchmark models on physical devices without being next to the hardware.",
    ],
    [
      "Which chipsets are supported?",
      "Supported hardware includes NVIDIA Jetson, Ambarella CV2x and CV5x devices, Qualcomm, Intel OpenVINO, ARM, and Edge TPU. Raspberry Pi, Xilinx FPGA, and custom embedded Linux devices are also listed.",
    ],
    [
      "Can multiple engineers use the Device Farm?",
      "Yes. Role-based access, team workspaces, and device reservations let several engineers share the available devices.",
    ],
    [
      "Can I benchmark multiple devices simultaneously?",
      "Yes. You can deploy one model across several devices and collect benchmark results from them in parallel.",
    ],
    [
      "Can custom hardware be integrated?",
      "Yes. Custom embedded Linux devices and proprietary boards can be connected to a private device farm where that setup is configured.",
    ],
    [
      "How are benchmark reports generated?",
      "Benchmark reports are generated after test runs and can be exported as HTML, PDF, or JSON for review or use in continuous integration.",
    ],
  ],
  "market": [
    [
      "Can I publish private models?",
      "Yes. A private DeepEdge Market can limit published models and other assets to your organization.",
    ],
    [
      "Can I share assets only within my organization?",
      "Yes. Role-based access can limit who sees an asset, including selected teams, departments, or the whole organization.",
    ],
    [
      "How are assets versioned?",
      "Published assets keep a version history, so teams can compare revisions or return to an earlier version.",
    ],
    [
      "Can I monetize marketplace assets?",
      "Where a publisher program is enabled, verified publishers can distribute datasets, models, and solution packages.",
    ],
    [
      "Can I publish complete AI workflows?",
      "Yes. A solution package can combine datasets, annotation templates, models, evaluation assets, and deployment configurations.",
    ],
    [
      "Can I rate and review assets?",
      "Yes. Users can rate and review assets, giving other teams more information before they decide to use one.",
    ],
  ],
  "hardware": [
    [
      "What is Edge AI hardware?",
      "Edge AI hardware runs model inference on or near cameras, sensors, robots, and embedded devices, where the data is captured. Examples include NVIDIA Jetson and Ambarella devices.",
    ],
    [
      "What is Edge AI hardware benchmarking?",
      "Hardware benchmarking runs a model on candidate devices and measures latency, throughput, memory use, power, temperature, and runtime compatibility.",
    ],
    [
      "Why benchmark AI models on real hardware?",
      "Training accuracy and datasheet specifications do not show how a particular model behaves on a device. Testing on real hardware reveals latency, memory, power, and thermal limits before deployment.",
    ],
    [
      "Which hardware platforms does DeepEdge support?",
      "DeepEdge hardware-aware workflows cover NVIDIA Jetson, Ambarella CVflow, Qualcomm, ARM, Intel, AMD, Edge TPU, and cloud GPUs.",
    ],
    [
      "Does DeepEdge sell hardware?",
      "No. DeepEdge develops, optimizes, and evaluates models for target hardware, and does not sell the hardware itself.",
    ],
    [
      "What is Device Farm?",
      "DeepEdge Device Farm runs models on physical edge devices and compares latency, throughput, power, temperature, and memory across chipsets before deployment.",
    ],
    [
      "Can DeepEdge optimize models for edge hardware?",
      "Yes. DeepEdge can optimize models through quantization, compression, sparsification, and preparation for target inference runtimes. The optimized model is then measured on the target device.",
    ],
  ],
  "services/data-annotation": [
    [
      "What is the difference between DeepEdge Label and managed annotation services?",
      "DeepEdge Label is the annotation workspace for teams that label data themselves, with model assistance and quality review. Managed annotation is a service in which DeepEdge annotators label the data and deliver training-ready datasets.",
    ],
    [
      "What types of data can DeepEdge annotate?",
      "DeepEdge can annotate image, video, audio, LiDAR, and multimodal datasets. The annotation method depends on the project requirements.",
    ],
    [
      "Can you follow our existing taxonomy and annotation guidelines?",
      "Yes. Managed annotation follows your existing class definitions, labeling guidelines, and project requirements.",
    ],
    [
      "How do you ensure annotation quality?",
      "Quality checks can include multiple review stages, comparison with reference labels, analysis of disagreements between annotators, and quality measurement.",
    ],
    [
      "Can annotated data be used for model training?",
      "Yes. Delivered labeled dataset versions can be used for training and evaluation on the DeepEdge platform.",
    ],
  ],
};

export function faqPageJsonLd(key: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (FAQ_SCHEMA[key] ?? []).map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
}
