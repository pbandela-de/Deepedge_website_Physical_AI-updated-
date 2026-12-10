import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "predictive-analytics",
  pill: "TIME SERIES",
  titleHtml: "Time-series models<br>for operations",
  introTitle: "Forecast trends and catch anomalies on sensor streams",
  introCopy:
    "Operational time series need Train and Evaluate that respect temporal order—not shuffled splits that leak the future. DeepEdge supports Physical AI paths for forecasting and anomaly detection on sensors and IoT streams, with Deploy constraints for edge or plant systems.",
  capabilitiesSubtitle:
    "Sensor and operations workloads that need temporal Evaluate, not only charts.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Predictive analytics and time series",
  },
  capabilities: [
    {
      title: "Trend forecasting",
      copy: "Forecast demand, load, or process trends from versioned operational datasets. Train with walk-forward validation, Evaluate horizon error, and Deploy forecasts into planning tools operators already use.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Trend forecasting",
    },
    {
      title: "Anomaly detection",
      copy: "Surface unusual sensor behavior as it emerges. Label known incidents where available, Train detectors that fit stream cadence, and Evaluate precision under seasonal and shift changes before Deploy.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Operational anomaly detection",
    },
    {
      title: "Operational analytics",
      copy: "Turn labeled temporal signals into models operators can Evaluate and Deploy. Keep Data versions tied to sensor configs so model changes stay auditable when plant instrumentation shifts.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Operational analytics",
    },
  ],
});
