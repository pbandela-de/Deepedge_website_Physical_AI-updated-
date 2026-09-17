"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import type { Swiper as SwiperType } from "swiper";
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
    heading: "Build Physical AI That Performs in the Real World",
    description:
      "DeepEdge AI brings every stage of the AI lifecycle into the industry's leading physical AI platform—from edge AI dataset management and intelligent annotation to custom model development, evaluation, hardware-agnostic deployment, and continuous optimization. Whether you're building computer vision, audio, time-series, or embodied AI solutions, DeepEdge helps you move from concept to production faster and with absolute confidence.",
    buttonText: "Explore Physical AI Journey",
    video: "/hero/hero-intro.mp4",
    poster: "/hero/hero-intro-poster.jpg",
  },
  {
    tab: "Vision",
    heading: "Build the Future with Intelligent Computer Vision",
    description:
      "Transform images and video into actionable intelligence with an end-to-end computer vision platform. From data preparation to edge ML pipeline architecture, DeepEdge AI helps you deliver production-ready solutions faster.",
    buttonText: "Explore Vision",
    buttonHref: "#industry-showcase",
    industryTarget: "vision",
    video: "/hero/stage-vision.mp4",
  },
  {
    tab: "Audio",
    heading: "Unlock the Power of Intelligent Audio",
    description:
      "Build next-generation speech and audio AI with scalable data pipelines, intelligent annotation, and edge-optimized model training. Create reliable audio solutions built to withstand noisy, real-world environments.",
    buttonText: "Explore Audio",
    buttonHref: "#industry-showcase",
    industryTarget: "audio",
    video: "/hero/stage-audio.mp4",
  },
  {
    tab: "Time Series",
    heading: "Turn Data Streams into Predictive Intelligence",
    description:
      "Harness the power of time-series AI to analyze sensor, industrial, and IoT data with precision. Detect anomalies, forecast trends, and generate actionable insights that drive smarter, faster business decisions.",
    buttonText: "Explore Time Series",
    buttonHref: "#industry-showcase",
    industryTarget: "time",
    video: "/hero/stage-timeseries.mp4",
  },
  {
    tab: "Agentic",
    heading: "Build Autonomous AI That Takes Action",
    description:
      "Develop intelligent AI agents and embodied AI software capable of reasoning, planning, and executing complex workflows in the physical world. Combine advanced Vision-Language-Action (VLA) models, automation, and deterministic control to accelerate industrial innovation.",
    buttonText: "Explore Agentic",
    buttonHref: "#industry-showcase",
    industryTarget: "agentic",
    video: "/hero/stage-agentic.mp4",
  },
  {
    tab: "Pre-Built",
    heading: "Accelerate AI with Ready-to-Deploy Solutions",
    description:
      "Reduce development time with production-ready AI models, industry-specific workflows, and pre-built solution templates. Launch faster, scale efficiently, and focus on delivering business value instead of rebuilding from scratch.",
    buttonText: "View Solutions",
    buttonHref: "#industry-showcase",
    video: "/hero/stage-prebuilt.mp4",
  },
  {
    tab: "Tailored Engineering",
    heading: "Custom AI Solutions. Engineered Around Your Business.",
    description:
      "Every AI journey is unique. Our engineering experts work alongside your team to design, develop, optimize, and deploy custom physical AI infrastructure that aligns with your exact technical requirements and long-term growth.",
    buttonText: "Talk to Our Experts",
    buttonHref: "#contact-form",
    video: "/hero/stage-tailored.mp4",
  },
];

/**
 * 7-slide horizontal hero: intro + 6 stages. No arrows; navigation is a
 * 1px vertical tab rail on the right with 11s progress. Client-only render
 * (Swiper loop DOM mutations would mismatch SSR HTML).
 */
export default function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const goTo = (index: number) => {
    swiperRef.current?.slideToLoop(index, 700);
  };

  const beginJourney = () => {
    goTo(1);
    swiperRef.current?.autoplay.start();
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
    <section className="de-hero-slider" aria-label="DeepEdge AI journey">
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
        }}
        onSlideChange={(s: SwiperType) => {
          const idx = s.realIndex;
          setActive(idx);
          videoRefs.current.forEach((v, i) => {
            if (!v) return;
            if (i === idx) {
              v.play().catch(() => {});
            } else {
              v.pause();
            }
          });
        }}
      >
        {SLIDES.map((slide, i) => (
          <SwiperSlide key={slide.tab}>
            <div className="de-hero-slide">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                className="de-hero-video"
                muted
                loop
                playsInline
                autoPlay={i === 0}
                preload={i === 0 ? "auto" : "none"}
                {...(i === 0
                  ? { fetchPriority: "high" as const, poster: slide.poster }
                  : {})}
                src={slide.video}
              />
              <div className="de-hero-overlay" />
              <div className="de-hero-content">
                <p className="de-hero-eyebrow">
                  {i === 0 ? "DeepEdge AI" : slide.tab}
                </p>
                <h2>{slide.heading}</h2>
                <p>{slide.description}</p>
                {i === 0 ? (
                  <button
                    type="button"
                    className="de-hero-cta"
                    onClick={beginJourney}
                  >
                    Explore Physical AI Journey
                    <span className="de-hero-cta-arrow" aria-hidden="true">
                      <i className="fas fa-arrow-right" />
                    </span>
                  </button>
                ) : (
                  slide.buttonText && (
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
                  )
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
