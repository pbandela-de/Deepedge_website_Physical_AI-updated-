import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker/self-host uses standalone; Vercel sets VERCEL=1 and uses its own output.
  ...(process.env.VERCEL ? {} : { output: "standalone" as const }),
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
      { source: "/home-aug/", destination: "/", permanent: false },
      // Canonical clean URLs (legacy dump paths redirect here)
      ...moved("/construction-2", "/construction/"),
      ...moved("/about-us", "/about/"),
      ...moved("/terms-conditions", "/terms/"),
      ...moved("/application-form", "/careers/apply/"),
      ...moved("/case-study-new-design", "/case-studies/"),
      ...moved("/case-study-2", "/case-studies/"),
      ...moved(
        "/case-study-3",
        "/case-studies/precision-weed-detection-agriculture/"
      ),
      // Site chrome / WP leftovers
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
      ...posts.flatMap((s) => moved(`/${s}`, `/blog/${s}/`)),
    ];
  },
};

export default nextConfig;
