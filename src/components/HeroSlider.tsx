"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import type { Swiper as SwiperType } from "swiper/types";
import "swiper/css";
import "./hero-slider.css";

interface HeroSlide {
  tab: string;
  heading: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  industryTarget?: "vision" | "audio" | "time" | "agentic";
  video: string;
  poster?: string;
}

const SLIDES: HeroSlide[] = [
  {
    tab: "Intro",
    heading: "Physical AI from Dataset to Edge Deployment",
    description:
      "DeepEdge is a Physical AI platform for the full model lifecycle—dataset management, annotation, training, evaluation, and deployment across cloud and edge environments. Build computer vision, audio, time-series, and agentic systems on one connected stack.",
    buttonText: "Explore the platform",
    buttonHref: "#platform",
    video: "/hero/hero-intro.mp4",
    poster: "/hero/hero-intro-poster.jpg",
  },
  {
    tab: "Vision",
    heading: "Computer Vision Pipelines for Production Environments",
    description:
      "Manage image and video datasets, annotate at scale, train models, and validate performance for construction, manufacturing, smart cities, security, and media workloads.",
    buttonText: "Explore Vision",
    buttonHref: "#industry-showcase",
    industryTarget: "vision",
    video: "/hero/stage-vision.mp4",
  },
  {
    tab: "Audio",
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
    heading: "Custom Model and Systems Engineering",
    description:
      "Partner with DeepEdge engineers to design, train, optimize, and deploy Physical AI systems against your data, hardware constraints, and integration requirements.",
    buttonText: "Talk to Our Experts",
    buttonHref: "#contact-form",
    video: "/hero/stage-tailored.mp4",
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

function isHeroSlideActive(slideEl: Element | null): boolean {
  return !!slideEl?.classList.contains("swiper-slide-active");
}

function unloadHeroVideo(video: HTMLVideoElement) {
  video.pause();
  if (!video.getAttribute("src")) return;
  video.removeAttribute("src");
  video.preload = "none";
  video.load();
}

function syncHeroVideos(
  root: HTMLElement | null,
  options: { allowAutoplay: boolean; inView: boolean }
) {
  if (!root) return;

  const videos = root.querySelectorAll<HTMLVideoElement>("video.de-hero-video");
  videos.forEach((video) => {
    const isActive = isHeroSlideActive(video.closest(".swiper-slide"));
    const src = video.getAttribute("data-src");

    if (!isActive || !options.allowAutoplay || !src) {
      unloadHeroVideo(video);
      return;
    }

    video.muted = true;
    video.playsInline = true;

    if (!options.inView || document.visibilityState === "hidden") {
      video.pause();
      return;
    }

    if (video.getAttribute("src") !== src) {
      video.src = src;
      video.preload = "metadata";
    }

    void video.play().catch(() => {});
  });
}

/**
 * 6-slide horizontal hero: intro + Vision/Audio/Time/Agentic/Tailored.
 * No arrows; navigation is a 1px vertical tab rail on the right with 11s
 * progress. Client-only render (Swiper loop DOM mutations would mismatch SSR).
 */
export default function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(true);
  const [allowAutoplay, setAllowAutoplay] = useState(() => !prefersPosterHero());
  const allowAutoplayRef = useRef(allowAutoplay);
  const inViewRef = useRef(inView);

  allowAutoplayRef.current = allowAutoplay;
  inViewRef.current = inView;

  const syncFromSwiper = () => {
    syncHeroVideos(sectionRef.current, {
      allowAutoplay: allowAutoplayRef.current,
      inView: inViewRef.current,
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
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      syncFromSwiper();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const autoplay = swiperRef.current?.autoplay;
    if (inView) {
      autoplay?.start();
    } else {
      autoplay?.stop();
    }
    syncFromSwiper();
  }, [active, allowAutoplay, inView]);

  const goTo = (index: number) => {
    swiperRef.current?.slideToLoop(index, 700);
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

  return (
    <section
      ref={sectionRef}
      className="de-hero-slider"
      aria-label="DeepEdge Physical AI"
    >
      <Swiper
        modules={[Autoplay]}
        direction="horizontal"
        slidesPerView={1}
        spaceBetween={0}
        speed={700}
        loop
        allowTouchMove
        autoplay={{ delay: 11000, disableOnInteraction: false }}
        onSwiper={(s: SwiperType) => {
          swiperRef.current = s;
          syncHeroVideos(sectionRef.current, {
            allowAutoplay: allowAutoplayRef.current,
            inView: inViewRef.current,
          });
        }}
        onSlideChange={(s: SwiperType) => {
          setActive(s.realIndex);
          syncHeroVideos(sectionRef.current, {
            allowAutoplay: allowAutoplayRef.current,
            inView: inViewRef.current,
          });
        }}
      >
        {SLIDES.map((slide, i) => (
          <SwiperSlide key={slide.tab}>
            <div className="de-hero-slide">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                className="de-hero-video"
                muted
                loop
                playsInline
                preload="none"
                poster={slide.poster}
                data-src={slide.video}
              />
              <div className="de-hero-overlay" />
              <div className="de-hero-content">
                <p className="de-hero-eyebrow">
                  {i === 0 ? "DeepEdge" : slide.tab}
                </p>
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
                      <i className="fas fa-arrow-right" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="de-hero-rail" role="tablist" aria-label="Hero slides">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.tab}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={slide.tab}
            title={slide.tab}
            className={`de-hero-tab${i === active ? " active" : ""}`}
            onClick={() => goTo(i)}
          >
            <span className="de-hero-tab-line">
              {i === active && (
                <span key={active} className="de-hero-tab-progress" />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
