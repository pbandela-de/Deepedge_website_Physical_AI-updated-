"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import "./hero-slider.css";

interface HeroPoint {
  label: string;
  detail: string;
  icon: string;
}

interface HeroSlide {
  tab: string;
  heading: string;
  description: string;
  lead: string;
  points: HeroPoint[];
  buttonText?: string;
  buttonHref?: string;
  industryTarget?: "vision" | "audio" | "time" | "agentic";
  video: string;
  poster?: string;
}

const SLIDES: HeroSlide[] = [
  {
    tab: "Intro",
    heading: "Move Physical AI models from dataset to edge device",
    lead: "Dataset versions, labeling, training, evaluation, and deployment in one workflow.",
    points: [
      {
        label: "Version each dataset",
        detail: "Keep labeling and training tied to a saved dataset snapshot.",
        icon: "fa-layer-group",
      },
      {
        label: "Label and train on the same version",
        detail: "Annotate and train against the dataset version selected for the job.",
        icon: "fa-pen",
      },
      {
        label: "Check accuracy and hardware fit",
        detail: "Measure accuracy, latency, and fit on the intended hardware.",
        icon: "fa-chart-column",
      },
      {
        label: "Release to cloud or edge",
        detail: "Release the approved model to a cloud service or edge device.",
        icon: "fa-cloud",
      },
      {
        label: "Package for the target device",
        detail: "Build a package for the runtime, memory, and chip that will run it.",
        icon: "fa-microchip",
      },
    ],
    description:
      "DeepEdge is a Physical AI platform that carries computer vision, audio, time-series, and agentic models from dataset versions through annotation, training, and evaluation. Teams check accuracy and hardware fit before releasing a model to the cloud or an edge device.",
    buttonText: "Explore the platform",
    buttonHref: "#platform",
    video: "/videos/home/hero-intro.mp4",
    poster: "/videos/home/hero-intro-poster.jpg",
  },
  {
    tab: "Vision",
    heading: "Build computer vision pipelines for production cameras",
    lead: "Image and video models for sites, production lines, and camera networks.",
    points: [
      {
        label: "Prepare image and video datasets",
        detail: "Import camera images and turn MP4 or AVI video into frames.",
        icon: "fa-photo-film",
      },
      {
        label: "Keep annotations consistent",
        detail: "Apply shared guidelines across boxes, polygons, masks, and tracks.",
        icon: "fa-tags",
      },
      {
        label: "Evaluate before a site goes live",
        detail: "Check accuracy and errors on held-out images before release.",
        icon: "fa-clipboard-check",
      },
      {
        label: "Target site and line cameras",
        detail: "Build detection and inspection models for operational camera feeds.",
        icon: "fa-video",
      },
      {
        label: "Deploy on edge hardware or in the cloud",
        detail: "Run the approved vision model where the application needs it.",
        icon: "fa-server",
      },
    ],
    description:
      "DeepEdge manages image and video datasets, supports annotation, and trains vision models for detection, tracking, and inspection. Teams evaluate performance before deploying models for construction, manufacturing, smart cities, security, and media workloads.",
    buttonText: "Explore Vision",
    buttonHref: "#industry-showcase",
    industryTarget: "vision",
    video: "/videos/home/stage-vision.mp4",
  },
  {
    tab: "Audio",
    heading: "Train speech and acoustic models for noisy environments",
    lead: "Speech and machine-sound models that account for noise, overlap, and device limits.",
    points: [
      {
        label: "Prepare speech and acoustic datasets",
        detail: "Collect and label speech clips and recordings of machine sound.",
        icon: "fa-microphone",
      },
      {
        label: "Monitor equipment from its sound",
        detail: "Use changes in equipment sound to identify fault cues.",
        icon: "fa-industry",
      },
      {
        label: "Train for noise and overlapping speech",
        detail: "Include low signal, background noise, and overlapping speakers.",
        icon: "fa-wave-square",
      },
      {
        label: "Fit device memory and latency limits",
        detail: "Check that the model meets the device's memory and response-time limits.",
        icon: "fa-mobile-screen",
      },
      {
        label: "Package audio models for edge devices",
        detail: "Prepare the acoustic model for inference on the target device.",
        icon: "fa-volume-high",
      },
    ],
    description:
      "DeepEdge prepares audio datasets and trains models for speech recognition and industrial acoustic monitoring. Evaluation covers background noise, overlapping sound, and the memory and latency limits of the device that will run the model.",
    buttonText: "Explore Audio",
    buttonHref: "#industry-showcase",
    industryTarget: "audio",
    video: "/videos/home/stage-audio.mp4",
  },
  {
    tab: "Time Series",
    heading: "Forecast trends and detect anomalies in sensor data",
    lead: "Forecasting and anomaly detection for sensor, industrial, and IoT streams.",
    points: [
      {
        label: "Version sensor and IoT data",
        detail: "Save sensor readings as dataset versions for repeatable training.",
        icon: "fa-chart-line",
      },
      {
        label: "Validate in time order",
        detail: "Keep future samples out of the training data during validation.",
        icon: "fa-shield-halved",
      },
      {
        label: "Detect faults in live telemetry",
        detail: "Flag unusual behavior in telemetry as it arrives.",
        icon: "fa-triangle-exclamation",
      },
      {
        label: "Forecast from the same streams",
        detail: "Predict demand, load, or process trends from recorded streams.",
        icon: "fa-clock",
      },
      {
        label: "Deploy to edge or cloud targets",
        detail: "Run the validated model near the sensor or in the cloud.",
        icon: "fa-share-nodes",
      },
    ],
    description:
      "DeepEdge trains forecasting and anomaly-detection models on sensor, industrial, and IoT streams. Validation follows time order and keeps later samples out of training, so the measured error reflects performance on future data.",
    buttonText: "Explore Time Series",
    buttonHref: "#industry-showcase",
    industryTarget: "time",
    video: "/videos/home/stage-timeseries.mp4",
  },
  {
    tab: "Agentic",
    heading: "Use governed agents across Physical AI workflows",
    lead: "Agents can assist with lifecycle tasks while your team reviews the proposed changes.",
    points: [
      {
        label: "Assist labeling, training, and deployment prep",
        detail: "Let agents propose repeatable steps within defined tools.",
        icon: "fa-diagram-project",
      },
      {
        label: "Connect perception, planning, and action",
        detail: "Combine what a system sees with the action it takes next.",
        icon: "fa-eye",
      },
      {
        label: "Keep agent decisions open to review",
        detail: "Record proposed changes so reviewers can inspect them.",
        icon: "fa-route",
      },
      {
        label: "Support industrial and robotics workflows",
        detail: "Apply vision-language-action workflows to plant and robot tasks.",
        icon: "fa-robot",
      },
      {
        label: "Require approval before release",
        detail: "Keep model approval and rollout decisions with your team.",
        icon: "fa-gears",
      },
    ],
    description:
      "DeepEdge agent workflows can assist with labeling preparation, training setup, and deployment packaging on versioned project assets. Your team reviews proposed changes, and model approval and rollout rules still apply before release.",
    buttonText: "Explore Agentic",
    buttonHref: "#industry-showcase",
    industryTarget: "agentic",
    video: "/videos/home/stage-agentic.mp4",
  },
  {
    tab: "Tailored Engineering",
    heading: "Build custom models for your data and hardware",
    lead: "Engineering support for models shaped by your field data, target chip, and existing systems.",
    points: [
      {
        label: "Design the model around field data",
        detail: "Train on data collected from the conditions where the model will run.",
        icon: "fa-cubes",
      },
      {
        label: "Optimize for the target chip",
        detail: "Use quantization and compression to meet device limits.",
        icon: "fa-microchip",
      },
      {
        label: "Integrate with existing systems",
        detail: "Connect model outputs to your applications, devices, and workflows.",
        icon: "fa-plug",
      },
      {
        label: "Target NVIDIA, Ambarella, Qualcomm, and Intel",
        detail: "Optimize inference for the edge hardware used by the product.",
        icon: "fa-server",
      },
      {
        label: "Support the model through rollout",
        detail: "Work with engineers from model development through production release.",
        icon: "fa-headset",
      },
    ],
    description:
      "DeepEdge engineers design, train, optimize, and deploy Physical AI models around your data, hardware limits, and integration requirements. You keep ownership of the datasets, models, and custom code created for the engagement.",
    buttonText: "Discuss engineering scope",
    buttonHref: "#contact-form",
    video: "/videos/home/stage-tailored.mp4",
  },
];

const HERO_NARROW_QUERY = "(max-width: 800px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
    addEventListener?: (type: string, listener: () => void) => void;
    removeEventListener?: (type: string, listener: () => void) => void;
  };
};

function prefersPosterHero(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia(HERO_NARROW_QUERY).matches) return true;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return true;
  return Boolean((navigator as NavigatorWithConnection).connection?.saveData);
}

function releaseHeroVideo(video: HTMLVideoElement) {
  video.pause();
  if (!video.getAttribute("src")) return;
  video.removeAttribute("src");
  video.preload = "none";
  // Hidden slides only. load() clears the decoded frame, so never call it on a visible slide.
  video.load();
}

function syncHeroVideos(
  root: HTMLElement | null,
  options: { allowAutoplay: boolean; inView: boolean; index: number }
) {
  if (!root) return;

  const videos = root.querySelectorAll<HTMLVideoElement>("video.de-hero-video");
  const hidden = !options.inView || document.visibilityState === "hidden";
  videos.forEach((video, i) => {
    const src = video.getAttribute("data-src");
    const near = Math.abs(i - options.index) <= 1;

    if (!near || !options.allowAutoplay || !src) {
      releaseHeroVideo(video);
      return;
    }

    video.muted = true;
    video.playsInline = true;
    if (video.getAttribute("src") !== src) {
      video.preload = "auto";
      video.src = src;
    }

    if (hidden) {
      video.pause();
      return;
    }

    void video.play().catch(() => {});
  });
}

function headerOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--de-header-height"
  );
  const value = parseFloat(raw);
  return Number.isFinite(value) ? value : 80;
}

/**
 * Each slide keeps the full-bleed hero. Scrolling the next slide up leaves
 * the previous one as a short bar under the header.
 */
export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [inView, setInView] = useState(true);
  const [allowAutoplay, setAllowAutoplay] = useState(false);
  const allowAutoplayRef = useRef(allowAutoplay);
  const inViewRef = useRef(inView);
  const indexRef = useRef(0);

  allowAutoplayRef.current = allowAutoplay;
  inViewRef.current = inView;

  const syncFromSection = () => {
    syncHeroVideos(sectionRef.current, {
      allowAutoplay: allowAutoplayRef.current,
      inView: inViewRef.current,
      index: indexRef.current,
    });
  };

  useEffect(() => {
    const narrow = window.matchMedia(HERO_NARROW_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const connection = (navigator as NavigatorWithConnection).connection;

    const syncPreference = () => {
      setAllowAutoplay(!prefersPosterHero());
    };

    syncPreference();
    narrow.addEventListener("change", syncPreference);
    reduced.addEventListener("change", syncPreference);
    connection?.addEventListener?.("change", syncPreference);

    return () => {
      narrow.removeEventListener("change", syncPreference);
      reduced.removeEventListener("change", syncPreference);
      connection?.removeEventListener?.("change", syncPreference);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;
    let frame = 0;
    let videosReady = false;
    let header = 80;
    let bar = 56;
    let pinH = 0;
    let span = 1;
    let minPad = 28;
    let reduced = false;
    const slides: HTMLElement[] = [];
    const contentH: number[] = [];
    const stages: HTMLElement[] = [];

    const measure = () => {
      header = headerOffset();
      const style = getComputedStyle(section);
      bar = parseFloat(style.getPropertyValue("--de-hero-bar")) || 56;
      minPad = parseFloat(style.getPropertyValue("--de-hero-min-pad")) || 28;
      reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      pinH = pin.clientHeight;
      span = Math.max(section.offsetHeight - pinH, 1);
      slides.length = 0;
      contentH.length = 0;
      stages.length = 0;
      section.querySelectorAll<HTMLElement>(".de-hero-slide").forEach((slide) => {
        slides.push(slide);
        const stage = slide.querySelector<HTMLElement>(".de-hero-stage");
        stages.push(stage ?? slide);
        if (!stage) {
          contentH.push(0);
          return;
        }
        const gap = parseFloat(getComputedStyle(stage).rowGap) || 0;
        const fitH =
          slide.querySelector<HTMLElement>(".de-hero-fit")?.offsetHeight ?? 0;
        const cardsH =
          slide.querySelector<HTMLElement>(".de-hero-cards")?.offsetHeight ?? 0;
        const blocks = (fitH > 0 ? 1 : 0) + (cardsH > 0 ? 1 : 0);
        contentH.push(fitH + cardsH + gap * Math.max(0, blocks - 1));
      });
    };

    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const traveled = Math.min(Math.max(header - top, 0), span);
      const steps = slides.length || 1;
      const raw = Math.min(steps, (traveled / span) * steps);
      const index = Math.min(steps - 1, Math.floor(Math.max(raw, 0)));
      const frac = index >= steps - 1 ? 0 : raw - index;
      const collapse = reduced ? (frac > 0.5 ? 1 : 0) : frac;
      const available = Math.max(pinH - index * bar, bar);
      const currentH = available - (available - bar) * collapse;
      const nextH = Math.max(available - currentH, 0);

      for (let i = 0; i < slides.length; i += 1) {
        let height = 0;
        if (i < index) height = bar;
        else if (i === index) height = currentH;
        else if (i === index + 1) height = nextH;
        const px = Math.round(height);
        const slide = slides[i];
        if (slide.dataset.h !== String(px)) {
          slide.dataset.h = String(px);
          slide.style.height = `${px}px`;
        }

        const stage = stages[i];
        const floor = i === slides.length - 1 ? Math.max(minPad, 20) : minPad;
        const pad = Math.round(Math.max(floor, (px - contentH[i]) / 2));
        if (stage.dataset.pad !== String(pad)) {
          stage.dataset.pad = String(pad);
          stage.style.justifyContent = "flex-start";
          stage.style.paddingTop = `${pad}px`;
        }
        const label = slide.querySelector<HTMLElement>(".de-hero-slide-label");
        const compact = px <= bar + 1;
        const compactKey = compact ? "1" : "0";
        if (label && slide.dataset.compact !== compactKey) {
          slide.dataset.compact = compactKey;
          label.style.visibility = compact ? "visible" : "";
          label.style.opacity = compact ? "1" : "";
          stage.style.visibility = compact ? "hidden" : "";
          stage.style.opacity = compact ? "0" : "";
        }
      }

      const visible = top < window.innerHeight && top + span + pinH > header;
      const isLeaving = collapse > 0.001 && index < steps - 1;
      const videoChange = indexRef.current !== index || inViewRef.current !== visible;
      indexRef.current = index;
      inViewRef.current = visible;
      if (!videosReady || videoChange) {
        videosReady = true;
        syncHeroVideos(section, {
          allowAutoplay: allowAutoplayRef.current,
          inView: visible,
          index,
        });
      }
      setActive((current) => (current === index ? current : index));
      setLeaving((current) => (current === isLeaving ? current : isLeaving));
      setInView((current) => (current === visible ? current : visible));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    let alive = true;
    measure();
    update();
    const observer = new ResizeObserver(onResize);
    observer.observe(pin);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => {
      if (alive) onResize();
    });
    return () => {
      alive = false;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      syncFromSection();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    syncFromSection();
  }, [active, allowAutoplay, inView]);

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

  return (
    <section
      ref={sectionRef}
      className="de-hero-slider"
      aria-label="DeepEdge Physical AI"
      style={{ ["--de-hero-count" as string]: SLIDES.length }}
    >
      <div className="de-hero-pin" ref={pinRef}>
      {SLIDES.map((slide, i) => (
        <div
          key={slide.tab}
          className={`de-hero-slide${i === active ? " is-active" : ""}${
            i < active ? " is-collapsed" : ""
          }${i === active && leaving ? " is-leaving" : ""}${
            i === active + 1 && leaving ? " is-incoming" : ""
          }`}
        >
          <div className="de-hero-slide-label" aria-hidden="true">
            <span className="de-hero-slide-kicker">
              {i === 0 ? "Physical AI platform" : slide.tab}
            </span>
            <span className="de-hero-slide-title">{slide.heading}</span>
          </div>
          <div className="de-hero-stage">
            <div className="de-hero-fit">
            <div className="de-hero-content">
              <p className="de-hero-eyebrow">
                {i === 0 ? "Physical AI platform" : slide.tab}
              </p>
              <p className="de-hero-lead">{slide.lead}</p>
              <h2>{slide.heading}</h2>
              <p>{slide.description}</p>
              {slide.buttonText && (
                <a
                  className="de-hero-cta"
                  href={slide.buttonHref}
                  onClick={(event) =>
                    openIndustryShowcase(event, slide.industryTarget)
                  }
                >
                  {slide.buttonText}
                  <span className="de-hero-cta-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              )}
            </div>
            <div className="de-hero-media">
              <video
                className="de-hero-video"
                muted
                loop
                playsInline
                preload="none"
                poster={slide.poster}
                data-src={slide.video}
              />
            </div>
            </div>
            <ul className="de-hero-cards">
              {slide.points.map((point) => (
                <li key={point.label}>
                  <span className="de-hero-card-icon" aria-hidden="true">
                    <i className={`fas ${point.icon}`} />
                  </span>
                  <strong>{point.label}</strong>
                  <span>{point.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      </div>
    </section>
  );
}
