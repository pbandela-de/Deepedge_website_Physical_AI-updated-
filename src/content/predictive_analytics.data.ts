import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "predictive-analytics",
  pill: "TIME SERIES",
  titleHtml: "Forecast the trend. Catch the anomaly on the stream.",
  introTitle: "Forecast the trend. Catch the anomaly on the stream.",
  introCopy:
    "Forecast trends and detect unusual behavior in sensor, IoT, and plant data. Validation follows time order, so future readings do not leak into training.",
  capabilitiesSubtitle:
    "Trend forecasting, anomaly detection, and operational analytics, validated in time order.",
  hero: {
    kind: "image",
    src: "/images/shared/316.jpg",
    alt: "Predictive analytics and time series",
  },
  capabilities: [
    {
      title: "Trend forecasting",
      copy: "Forecast demand, load, or process trends and send results to the planning tools operators already use.",
      image: "/images/solutions/predictive-analytics/forecast.jpg",
      alt: "Trend forecasting",
    },
    {
      title: "Anomaly detection",
      copy: "Flag unusual sensor behavior, using known incidents where available, and evaluate false alarms across seasons and shifts.",
      image: "/images/solutions/predictive-analytics/anomaly.jpg",
      alt: "Operational anomaly detection",
    },
    {
      title: "Operational analytics",
      copy: "Link dataset versions to sensor configurations so model changes stay traceable when instruments change.",
      image: "/images/solutions/predictive-analytics/operations.jpg",
      alt: "Operational analytics",
    },
  ],
});
