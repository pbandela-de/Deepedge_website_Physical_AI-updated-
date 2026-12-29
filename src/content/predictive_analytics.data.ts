import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "predictive-analytics",
  pill: "TIME SERIES",
  titleHtml: "Sensor forecasting models for<br>operations and plant teams",
  introTitle: "Forecast trends and catch anomalies on sensor streams",
  introCopy:
    "DeepEdge helps operations teams forecast trends and detect unusual behavior in sensor, IoT, and plant data. Validation follows the order of the data over time, so future readings do not leak into training.",
  capabilitiesSubtitle:
    "Forecasting and anomaly-detection models are trained on versioned operational data and evaluated before deployment into planning or monitoring systems.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Predictive analytics and time series",
  },
  capabilities: [
    {
      title: "Trend forecasting",
      copy: "Forecast demand, load, or process trends from versioned operational datasets. Train with validation that moves forward through time, measure forecast error, and send forecasts to planning tools operators already use.",
      image: "/images/solutions/predictive-analytics/forecast.jpg",
      alt: "Trend forecasting",
    },
    {
      title: "Anomaly detection",
      copy: "Detect unusual sensor behavior as it develops. Label known incidents where available, train detectors suited to the frequency of the data, and evaluate false alarms across seasons and shifts.",
      image: "/images/solutions/predictive-analytics/anomaly.jpg",
      alt: "Operational anomaly detection",
    },
    {
      title: "Operational analytics",
      copy: "Turn labeled sensor data into models that operators can evaluate and deploy. Link dataset versions to sensor configurations so model changes remain traceable when plant instruments change.",
      image: "/images/solutions/predictive-analytics/operations.jpg",
      alt: "Operational analytics",
    },
  ],
});
