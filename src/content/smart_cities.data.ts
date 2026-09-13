import { solutionPageData } from "./solutionShowcase";

export const data = solutionPageData({
  slug: "smart-cities",
  pill: "AI FOR SMART CITIES",
  titleHtml: "Smart Cities",
  introTitle: "Improve Operational Efficiency and Public Services",
  introCopy:
    "Transform urban infrastructure with intelligent computer vision solutions. Improve operational efficiency, enhance public services, and optimize urban transportation with real-time monitoring and automated systems.",
  capabilitiesSubtitle:
    "From traffic management to public safety, our Vision AI platform creates smarter, more efficient cities.",
  hero: {
    kind: "image",
    src: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000.avif",
    alt: "Urban infrastructure and smart city streets",
  },
  capabilities: [
    {
      title: "Intelligent Traffic Management",
      copy: "Monitor traffic flow, detect congestion, and optimize signal timing to reduce commute times.",
      image: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000.avif",
      alt: "Intelligent traffic management",
    },
    {
      title: "Public Safety Monitoring",
      copy: "Enhance public safety with real-time surveillance, incident detection, and emergency response coordination.",
      image: "/wp-content/uploads/2026/08/photo-1558618666-fcd25c85cd64.avif",
      alt: "Public safety monitoring",
    },
    {
      title: "Smart Parking Management",
      copy: "Automatically detect available parking spaces, guide drivers to open spots, and optimize parking revenue.",
      image: "/wp-content/uploads/2026/08/photo-1449824913935-59a10b8d2000-1.avif",
      alt: "Smart parking management",
    },
  ],
});
