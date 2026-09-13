import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "predictive-analytics",
  pill: "AI FOR TIME SERIES",
  titleHtml: "Predictive Analytics",
  introTitle: "Forecast trends and detect operational anomalies",
  introCopy:
    "Forecast trends and detect operational anomalies with DeepEdge time-series intelligence.",
  capabilitiesSubtitle:
    "Forecast trends and detect operational anomalies.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/07/316.jpg",
    alt: "Predictive analytics and time series",
  },
  capabilities: [
    {
      title: "Trend Forecasting",
      copy: "Forecast trends from operational time-series data so teams can plan ahead.",
      image: "/wp-content/uploads/2026/07/316.jpg",
      alt: "Trend forecasting",
    },
    {
      title: "Anomaly Detection",
      copy: "Detect operational anomalies as they emerge across sensors and systems.",
      image: "/wp-content/uploads/2026/07/47045.jpg",
      alt: "Operational anomaly detection",
    },
    {
      title: "Operational Analytics",
      copy: "Turn time-series signals into predictive analytics for enterprise operations.",
      image: "/wp-content/uploads/2026/07/2148233751.jpg",
      alt: "Operational analytics",
    },
  ],
});
