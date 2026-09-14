import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  agentRules: false,
  async redirects() {
    // WP kept blog posts at root-level URLs; canonical home is /blog/<slug>/.
    const posts = [
      "5-techniques-for-optimizing-computer-vision-models-for-edge-devices",
      "beyond-the-visual-how-audio-ai-is-enabling-predictive-maintenance",
      "from-academia-to-industry-building-a-career-in-machine-learning",
      "garbage-in-garbage-out-the-importance-of-high-quality-data-labeling",
      "the-challenge-of-time-tackling-common-pitfalls-in-time-series-forecasting",
      "the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap",
    ];
    const moved = (source: string, destination: string, permanent = true) => [
      { source, destination, permanent },
      { source: `${source}/`, destination, permanent },
    ];
    return [
      { source: "/home-aug", destination: "/", permanent: false },
      ...moved("/construction", "/construction-2/"),
      ...moved("/contact", "/#contact-form", false),
      ...moved("/solutions", "/#industry-showcase", false),
      ...moved("/2356-2", "/"),
      ...moved("/design-backup", "/"),
      ...moved("/design2", "/"),
      ...moved("/new-design", "/"),
      ...moved("/mega-menu", "/"),
      ...moved(
        "/blog-post-page",
        "/blog/the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap/"
      ),
      ...moved(
        "/blog-page-pramod",
        "/blog/object-tracking-and-re-identification-in-the-wild/"
      ),
      ...moved("/case-study-new-design", "/case-study-2/"),
      ...posts.flatMap((s) => moved(`/${s}`, `/blog/${s}/`)),
    ];
  },
};

export default nextConfig;
