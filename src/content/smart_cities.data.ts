import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "smart-cities",
  pill: "SMART CITIES",
  titleHtml: "Computer vision for<br>urban operations teams",
  introTitle: "Track traffic, public space, and parking from city cameras",
  introCopy:
    "DeepEdge helps city operations teams turn camera footage into traffic counts, incident alerts, and parking occupancy estimates. Models can run near the cameras, reducing the need to send every frame to the cloud.",
  capabilitiesSubtitle:
    "Models are trained on city camera data and evaluated across weather, lighting, and time of day before they feed operations systems.",
  hero: {
    kind: "image",
    src: "/images/solutions/smart-cities/hero.avif",
    alt: "Urban infrastructure and smart city streets",
  },
  capabilities: [
    {
      title: "Traffic monitoring",
      copy: "Train traffic-flow and congestion models on roadway camera footage, and evaluate them across weather and times of day. Deploy counts or alerts to traffic signal and operations systems.",
      image: "/images/solutions/smart-cities/traffic.jpg",
      alt: "Intelligent traffic management",
    },
    {
      title: "Public-space monitoring",
      copy: "Label incidents and unusual activity in monitored public areas, train models to detect them, and evaluate false alarms before sending alerts to operator consoles.",
      image: "/images/solutions/smart-cities/public-space.jpg",
      alt: "Public safety monitoring",
    },
    {
      title: "Parking occupancy",
      copy: "Estimate available parking spaces from camera views, using dataset versions tied to each parking layout. Evaluate the model at night and when vehicles are partly hidden before deployment at the parking site.",
      image: "/images/solutions/smart-cities/parking.jpg",
      alt: "Smart parking management",
    },
  ],
});
