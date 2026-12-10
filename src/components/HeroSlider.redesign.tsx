"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import "./hero-slider.redesign.css";

interface HeroSlide {
  tab: string;
  shortTab: string;
  eyebrow: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  industryTarget?: "vision" | "audio" | "time" | "agentic";
  video: string;
  poster?: string;
}

const SLIDES: HeroSlide[] = [
  {
    tab: "Intro",
    shortTab: "Intro",
    eyebrow: "DeepEdge Platform",
    heading: "Physical AI from Dataset to Edge Deployment",
    description:
      "DeepEdge is a Physical AI platform for the full model lifecycle—dataset management, annotation, training, evaluation, and deployment across cloud and edge environments. Build computer vision, audio, time-series, and agentic systems on one connected stack.",
    buttonText: "Explore the platform",
    video: "/hero/hero-intro.mp4",
    poster: "/hero/hero-intro-poster.jpg",
  },
  {
    tab: "Vision",
    shortTab: "Vision",
    eyebrow: "Computer Vision",
    heading: "Computer Vision Pipelines for Production Environments",
    description:
      "Manage image and video datasets, annotate at scale, train models, and validate performance for construction, manufacturing, smart cities, security, and media workloads.",
    buttonText: "Explore Vision",
    buttonHref: "#industry-showcase",
    industryTarget: "vision",
    video: "/hero/stage-vision.mp4",
    poster: "/hero/stage-vision-poster.jpg",
  },
  {
    tab: "Audio",
    shortTab: "Audio",
    eyebrow: "Audio Intelligence",
    heading: "Speech and Acoustic Models for Noisy Environments",
    description:
      "Prepare audio datasets, run annotation workflows, and train models for speech and industrial acoustic monitoring where SNR, overlap, and device constraints matter.",
    buttonText: "Explore Audio",
    buttonHref: "#industry-showcase",
    industryTarget: "audio",
    video: "/hero/stage-audio.mp4",
  },
  {
    tab: "Time Series",
    shortTab: "Time Series",
    eyebrow: "Telemetry & Sensors",
    heading: "Time-Series Models for Sensors and Industrial Telemetry",
    description:
      "Train and evaluate forecasting and anomaly-detection models on sensor, industrial, and IoT streams—with validation that respects temporal leakage and non-stationarity.",
    buttonText: "Explore Time Series",
    buttonHref: "#industry-showcase",
    industryTarget: "time",
    video: "/hero/stage-timeseries.mp4",
  },
  {
    tab: "Agentic",
    shortTab: "Agentic",
    eyebrow: "Embodied & Agentic AI",
    heading: "Agentic and Embodied AI for Physical Operations",
    description:
      "Design agentic workflows that combine perception, planning, and action in physical settings—including Vision-Language-Action (VLA) approaches for industrial and robotics contexts.",
    buttonText: "Explore Agentic",
    buttonHref: "#industry-showcase",
    industryTarget: "agentic",
    video: "/hero/stage-agentic.mp4",
  },
  {
    tab: "Tailored Engineering",
    shortTab: "Tailored",
    eyebrow: "Custom AI Engineering",
    heading: "Custom Model and Systems Engineering",
    description:
      "Partner with DeepEdge engineers to design, train, optimize, and deploy Physical AI systems against your data, hardware constraints, and integration requirements.",
    buttonText: "Talk to Our Experts",
    buttonHref: "#contact-form",
    video: "/hero/stage-tailored.mp4",
  },
];

const AUTO_ADVANCE_MS = 8000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
    addEventListener?: (type: string, listener: () => void) => void;
    removeEventListener?: (type: string, listener: () => void) => void;
  };
};

function prefersStaticMedia(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return true;
  return Boolean((navigator as NavigatorWithConnection).connection?.saveData);
}

function padIndex(i: number): string {
  return String(i + 1).padStart(2, "0");
}

/**
 * Second homepage hero: architectural interactive Physical AI showcase.
 * Preserves all 6 pillars, video assets, and CTAs with numbered tabs,
 * framed widescreen video stage, keyboard support, and accessible controls.
 */
export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [allowVideo, setAllowVideo] = useState(() => !prefersStaticMedia());

  const isAutoPlaying =
    inView && !paused && !hoverPaused && !reducedMotion;

  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const connection = (navigator as NavigatorWithConnection).connection;

    const syncPref = () => {
      setReducedMotion(reduced.matches);
      setAllowVideo(!prefersStaticMedia());
    };

    syncPref();
    reduced.addEventListener("change", syncPref);
    connection?.addEventListener?.("change", syncPref);

    return () => {
      reduced.removeEventListener("change", syncPref);
      connection?.removeEventListener?.("change", syncPref);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const syncVideos = useCallback(() => {
    const hidden =
      typeof document !== "undefined" &&
      document.visibilityState === "hidden";

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      const isCurrent = idx === active;

      if (!isCurrent || !allowVideo) {
        video.pause();
        return;
      }

      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      if (!inView || hidden || paused) {
        video.pause();
        return;
      }

      const src = SLIDES[idx].video;
      if (video.getAttribute("src") !== src) {
        video.src = src;
        video.preload = "metadata";
      }

      void video.play().catch(() => {});
    });
  }, [active, allowVideo, inView, paused]);

  useEffect(() => {
    syncVideos();
  }, [syncVideos]);

  useEffect(() => {
    const onVisibility = () => syncVideos();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [syncVideos]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setTimeout(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, isAutoPlaying]);

  const goTo = (index: number) => {
    setActive((index + SLIDES.length) % SLIDES.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  const openIndustryShowcase = (
    event: MouseEvent<HTMLAnchorElement>,
    category?: HeroSlide["industryTarget"]
  ) => {
    if (!category) return;

    const targetTab = document.querySelector<HTMLButtonElement>(
      `.deepedge-tab[data-category="${category}"]`
    );
    if (!targetTab) return;

    event.preventDefault();
    targetTab.click();

    const showcase = document.getElementById("industry-showcase");
    if (!showcase) return;

    window.setTimeout(() => {
      showcase.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const current = SLIDES[active];
  const nextSlide = SLIDES[(active + 1) % SLIDES.length];

  return (
    <section
      ref={sectionRef}
      className="de-hero-slider"
      aria-label="DeepEdge Physical AI"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onKeyDown={handleKeyDown}
    >
      <div className="de-hs-grid-bg" aria-hidden="true" />

      <div className="de-hs-shell">
        <header className="de-hs-header">
          <div className="de-hs-header-copy">
            <span className="de-hs-kicker">
              <span className="de-hs-kicker-dot" aria-hidden="true" />
              Physical AI Capabilities
            </span>
            <p className="de-hs-sub">
              One connected lifecycle across vision, audio, telemetry, agentic
              systems, and custom engineering.
            </p>
          </div>

          <div className="de-hs-controls">
            <span className="de-hs-counter" aria-live="polite">
              <strong>{padIndex(active)}</strong>
              <span className="de-hs-counter-sep">/</span>
              <span>{padIndex(SLIDES.length - 1)}</span>
            </span>

            <div className="de-hs-btn-group">
              <button
                type="button"
                className="de-hs-icon-btn"
                aria-label="Previous pillar"
                onClick={() => goTo(active - 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                className="de-hs-icon-btn"
                aria-label={paused ? "Resume showcase" : "Pause showcase"}
                aria-pressed={paused}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5l11 7-11 7V5z" fill="currentColor" stroke="none" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5v14M15 5v14" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className="de-hs-icon-btn"
                aria-label="Next pillar"
                onClick={() => goTo(active + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <div
          className="de-hs-tabs"
          role="tablist"
          aria-label="Physical AI pillars"
        >
          {SLIDES.map((slide, i) => {
            const isActive = i === active;
            return (
              <button
                key={slide.tab}
                type="button"
                role="tab"
                id={`de-hs-tab-${i}`}
                aria-selected={isActive}
                aria-controls="de-hs-panel"
                title={slide.tab}
                className={`de-hs-tab${isActive ? " is-active" : ""}`}
                onClick={() => goTo(i)}
              >
                <span className="de-hs-tab-num">{padIndex(i)}</span>
                <span className="de-hs-tab-label">{slide.shortTab}</span>
                <span className="de-hs-tab-track" aria-hidden="true">
                  {isActive && (
                    <span
                      key={`${active}-${paused ? "p" : "r"}`}
                      className={`de-hs-tab-fill${
                        isAutoPlaying ? " is-running" : ""
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="de-hs-panel"
          role="tabpanel"
          aria-labelledby={`de-hs-tab-${active}`}
          className="de-hs-stage"
        >
          <div className="de-hs-media-frame">
            <span className="de-hs-corner de-hs-corner-tl" aria-hidden="true" />
            <span className="de-hs-corner de-hs-corner-tr" aria-hidden="true" />
            <span className="de-hs-corner de-hs-corner-bl" aria-hidden="true" />
            <span className="de-hs-corner de-hs-corner-br" aria-hidden="true" />

            <div className="de-hs-media-viewport">
              {SLIDES.map((slide, i) => (
                <div
                  key={slide.tab}
                  className={`de-hs-video-layer${i === active ? " is-active" : ""}`}
                  aria-hidden={i !== active}
                >
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    className="de-hero-video"
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={slide.poster}
                    data-src={slide.video}
                  />
                </div>
              ))}
              <div className="de-hs-media-vignette" aria-hidden="true" />

              <div className="de-hs-media-hud">
                <span className="de-hs-badge">
                  <span className="de-hs-badge-dot" aria-hidden="true" />
                  {padIndex(active)} · {current.tab}
                </span>
                <span className="de-hs-status">
                  {paused || !allowVideo ? "Paused" : "Live Loop"}
                </span>
              </div>
            </div>
          </div>

          <div className="de-hs-panel-copy" key={current.tab}>
            <p className="de-hs-eyebrow">{current.eyebrow}</p>
            <h2 className="de-hs-heading">{current.heading}</h2>
            <p className="de-hs-description">{current.description}</p>

            <div className="de-hs-actions">
              {active === 0 ? (
                <button
                  type="button"
                  className="de-hero-cta"
                  onClick={() => goTo(1)}
                >
                  {current.buttonText}
                  <span className="de-hero-cta-arrow" aria-hidden="true">
                    <i className="fas fa-arrow-right" />
                  </span>
                </button>
              ) : (
                <a
                  className="de-hero-cta"
                  href={current.buttonHref}
                  onClick={(event) =>
                    openIndustryShowcase(event, current.industryTarget)
                  }
                >
                  {current.buttonText}
                  <span className="de-hero-cta-arrow" aria-hidden="true">
                    <i className="fas fa-arrow-right" />
                  </span>
                </a>
              )}

              <button
                type="button"
                className="de-hs-next-link"
                onClick={() => goTo(active + 1)}
              >
                <span>Next: {nextSlide.shortTab}</span>
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
