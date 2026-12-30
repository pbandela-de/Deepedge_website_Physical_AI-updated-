import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "smart-cities",
  pill: "SMART CITIES",
  titleHtml: "Traffic, public space, and parking, read from city cameras",
  introTitle: "Traffic, public space, and parking, read from city cameras",
  introCopy:
    "Turn camera footage into traffic counts, incident alerts, and parking occupancy estimates. Models can run near the cameras, so every frame does not have to travel to the cloud.",
  capabilitiesSubtitle:
    "Traffic monitoring, public-space monitoring, and parking occupancy, evaluated across weather and time of day.",
  hero: {
    kind: "image",
    src: "/images/solutions/smart-cities/hero.avif",
    alt: "Urban infrastructure and smart city streets",
  },
  capabilities: [
    {
      title: "Traffic monitoring",
      copy: "Evaluate across weather and time of day, then send counts or alerts to operations systems.",
      image: "/images/solutions/smart-cities/traffic.jpg",
      alt: "Intelligent traffic management",
    },
    {
      title: "Public-space monitoring",
      copy: "Detect incidents and unusual activity, and evaluate false alarms before alerts reach operator consoles.",
      image: "/images/solutions/smart-cities/public-space.jpg",
      alt: "Public safety monitoring",
    },
    {
      title: "Parking occupancy",
      copy: "Estimate open spaces, with dataset versions tied to each layout. Evaluate at night and under partial occlusion.",
      image: "/images/solutions/smart-cities/parking.jpg",
      alt: "Smart parking management",
    },
  ],
});
