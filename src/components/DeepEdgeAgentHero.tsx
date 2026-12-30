"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type TransitionEvent,
} from "react";
import { handOffAgentPrompt } from "@/lib/agentPrompt";
import "./deepedge-agent-hero.css";

type AgentTemplate = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  prompt: string;
};

const TEMPLATES: AgentTemplate[] = [
  {
    id: "robot-cell-intrusion",
    title: "Robot Cell Intrusion Detection",
    image: "/images/shared/16964.jpg",
    imageAlt: "Industrial robotic arm in a production cell",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that detects people entering robot cell work envelopes during active cycles and raises an operator alert when a restricted zone is breached.",
  },
  {
    id: "production-access",
    title: "Production Area Access Check",
    image: "/images/home/2148233751.jpg",
    imageAlt: "Workers moving through a production facility",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that checks whether only authorized personnel enter marked production zones and flags PPE or access policy gaps at controlled doorways.",
  },
  {
    id: "shop-floor-audit",
    title: "5S Shop Floor Audit",
    image: "/images/home/47045.jpg",
    imageAlt: "Organized industrial warehouse aisle",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that audits shop-floor 5S conditions—clear aisles, labeled staging, and misplaced materials—from fixed or mobile camera views.",
  },
  {
    id: "jobsite-ppe",
    title: "Jobsite PPE Compliance",
    image: "/images/home/construction-jobsite-poster.jpg",
    imageAlt: "Construction site with scaffolding and equipment",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that detects missing hard hats, high-visibility vests, and other required PPE on active construction jobsite camera feeds.",
  },
  {
    id: "perimeter-intrusion",
    title: "Perimeter Intrusion Monitoring",
    image: "/images/shared/316.jpg",
    imageAlt: "Security monitoring view of a facility perimeter",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that monitors facility perimeters for intrusion in defined zones and supports edge Deploy when continuous cloud upload is not practical.",
  },
  {
    id: "line-defect",
    title: "Line Defect Inspection",
    image: "/images/shared/photo-1581091226825-a6a2a5aee158.avif",
    imageAlt: "Manufacturing line and industrial equipment",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that inspects parts on a manufacturing line for surface defects under shifting lighting and supports Evaluate before Deploy onto plant edge hardware.",
  },
];

const PAGE_SIZE = 3;
const TEMPLATE_AUTO_MS = 5000;
const AGENT_BG_VIDEO = "/videos/home/deepedge-factory-robotics-hero.mp4";
const AGENT_BG_POSTER = "/videos/home/deepedge-factory-robotics-hero-poster.jpg";
const MOBILE_TEMPLATES_QUERY = "(max-width: 680px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const pages = Array.from({ length: Math.ceil(TEMPLATES.length / PAGE_SIZE) }, (_, i) =>
  TEMPLATES.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE)
);
const pageCount = pages.length;
const loopPages = [
  { key: "clone-end", group: pages[pageCount - 1], clone: "lead" as const },
  ...pages.map((group, index) => ({
    key: `page-${index}`,
    group,
    clone: null,
  })),
  { key: "clone-start", group: pages[0], clone: "trail" as const },
];
const trackCount = loopPages.length;
const trackPageWidth = 100 / trackCount;
const FIRST_REAL_TRACK = 1;
const LAST_REAL_TRACK = pageCount;

export default function DeepEdgeAgentHero() {
  const [prompt, setPrompt] = useState("");
  const [trackIndex, setTrackIndex] = useState(FIRST_REAL_TRACK);
  const [trackMotion, setTrackMotion] = useState(true);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const templatesRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackIndexRef = useRef(FIRST_REAL_TRACK);
  const wrappingRef = useRef(false);
  const advanceRef = useRef<() => void>(() => {});

  const settleTrack = (index: number) => {
    wrappingRef.current = true;
    setTrackMotion(false);
    trackIndexRef.current = index;
    setTrackIndex(index);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        wrappingRef.current = false;
        setTrackMotion(true);
      });
    });
  };

  const stepTrack = (direction: 1 | -1) => {
    if (pageCount <= 1 || wrappingRef.current) return;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const next = trackIndexRef.current + direction;
    if (reduced) {
      if (next > LAST_REAL_TRACK) settleTrack(FIRST_REAL_TRACK);
      else if (next < FIRST_REAL_TRACK) settleTrack(LAST_REAL_TRACK);
      else settleTrack(next);
      return;
    }
    setTrackMotion(true);
    trackIndexRef.current = next;
    setTrackIndex(next);
  };

  const onTrackTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    if (trackIndexRef.current > LAST_REAL_TRACK) settleTrack(FIRST_REAL_TRACK);
    else if (trackIndexRef.current < FIRST_REAL_TRACK) settleTrack(LAST_REAL_TRACK);
  };

  const mobileLoopMetrics = () => {
    const viewport = viewportRef.current;
    if (!viewport) return null;
    const real = [
      ...viewport.querySelectorAll<HTMLElement>('[data-loop-card="real"]'),
    ];
    const trail = viewport.querySelector<HTMLElement>('[data-loop-card="trail"]');
    if (real.length === 0 || !trail) return null;
    const loopWidth = trail.offsetLeft - real[0].offsetLeft;
    if (loopWidth <= 0) return null;
    return { viewport, real, trail, loopWidth, start: real[0].offsetLeft };
  };

  const normalizeMobileScroll = () => {
    const metrics = mobileLoopMetrics();
    if (!metrics) return;
    const { viewport, loopWidth, start } = metrics;
    if (viewport.scrollLeft >= start + loopWidth - 2) {
      viewport.scrollTo({ left: viewport.scrollLeft - loopWidth, behavior: "auto" });
    } else if (viewport.scrollLeft < start - 2) {
      viewport.scrollTo({ left: viewport.scrollLeft + loopWidth, behavior: "auto" });
    }
  };

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.max(88, el.scrollHeight)}px`;
  }, [prompt]);

  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const syncVideoPref = () => {
      if (reduced.matches) {
        setPlayVideo(false);
        videoRef.current?.pause();
        return;
      }
      setPlayVideo(true);
    };
    syncVideoPref();
    reduced.addEventListener("change", syncVideoPref);
    return () => reduced.removeEventListener("change", syncVideoPref);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playVideo) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const tryPlay = () => {
      void video.play().catch(() => setPlayVideo(false));
    };

    tryPlay();
    const onVis = () => {
      if (document.visibilityState === "hidden") video.pause();
      else tryPlay();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      video.pause();
    };
  }, [playVideo]);

  advanceRef.current = () => {
    const mobile = window.matchMedia(MOBILE_TEMPLATES_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    if (!mobile.matches) {
      stepTrack(1);
      return;
    }
    const metrics = mobileLoopMetrics();
    if (!metrics) return;
    const { viewport, real, trail } = metrics;
    const cards = [...real, trail];
    const x = viewport.scrollLeft;
    const next = cards.find((card) => card.offsetLeft > x + 8) ?? trail;
    viewport.scrollTo({
      left: next.offsetLeft,
      behavior: reduced.matches ? "auto" : "smooth",
    });
  };

  useLayoutEffect(() => {
    const mobile = window.matchMedia(MOBILE_TEMPLATES_QUERY);
    const place = () => {
      if (!mobile.matches) return;
      const metrics = mobileLoopMetrics();
      if (!metrics) return;
      metrics.viewport.scrollTo({ left: metrics.start, behavior: "auto" });
    };
    place();
    mobile.addEventListener("change", place);
    return () => mobile.removeEventListener("change", place);
  }, []);

  useEffect(() => {
    if (pageCount <= 1) return;

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const mobile = window.matchMedia(MOBILE_TEMPLATES_QUERY);
    const root = templatesRef.current;
    const viewport = viewportRef.current;
    if (!root) return;

    let paused = false;
    let scrollTimer = 0;
    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) paused = false;
    };
    const onScroll = () => {
      if (!mobile.matches) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(normalizeMobileScroll, 420);
    };

    root.addEventListener("mouseenter", onEnter);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("focusin", onEnter);
    root.addEventListener("focusout", onFocusOut);
    viewport?.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      if (paused || document.visibilityState === "hidden") return;
      if (reduced.matches) return;
      advanceRef.current();
    };

    let timer = 0;
    const start = () => {
      window.clearInterval(timer);
      if (reduced.matches) return;
      timer = window.setInterval(tick, TEMPLATE_AUTO_MS);
    };

    start();
    reduced.addEventListener("change", start);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(scrollTimer);
      reduced.removeEventListener("change", start);
      root.removeEventListener("mouseenter", onEnter);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("focusin", onEnter);
      root.removeEventListener("focusout", onFocusOut);
      viewport?.removeEventListener("scroll", onScroll);
    };
  }, []);

  const applyTemplate = (template: AgentTemplate) => {
    setPrompt(template.prompt);
    setActiveTemplate(template.id);
    textareaRef.current?.focus();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!handOffAgentPrompt(prompt)) {
      textareaRef.current?.focus();
    }
  };

  return (
    <section
      className="de-agent-hero"
      id="deepedge-agent"
      aria-labelledby="de-agent-hero-title"
      data-scroll-reveal="off"
    >
      <div className="de-agent-hero-media" aria-hidden="true">
        <div
          className="de-agent-hero-bg"
          style={{ backgroundImage: `url(${AGENT_BG_POSTER})` }}
        />
        {playVideo ? (
          <video
            ref={videoRef}
            className="de-agent-hero-video"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            poster={AGENT_BG_POSTER}
            onError={() => setPlayVideo(false)}
          >
            <source src={AGENT_BG_VIDEO} type="video/mp4" />
          </video>
        ) : null}
        <div className="de-agent-hero-overlay" />
      </div>

      <div className="de-agent-hero-inner">
        <h1 id="de-agent-hero-title" className="de-agent-hero-title">
          Build custom Physical{"\u00a0"}AI that runs on the edge.
        </h1>
        <p className="de-agent-hero-lead">
          Describe the system you need. DeepEdge Agent builds a deployable
          pipeline that sees the scene, understands what is happening, and acts.
        </p>

        <form className="de-agent-card" onSubmit={onSubmit}>
          <label className="de-agent-sr-only" htmlFor="de-agent-prompt">
            Describe your custom AI vision system
          </label>
          <textarea
            id="de-agent-prompt"
            ref={textareaRef}
            className="de-agent-prompt"
            name="agent_prompt"
            rows={3}
            value={prompt}
            onChange={(event) => {
              setPrompt(event.target.value);
              setActiveTemplate(null);
            }}
            placeholder="Ask DeepEdge Agent to scope a custom AI vision system that..."
            maxLength={4000}
            required
            minLength={10}
          />

          <div className="de-agent-card-footer">
            <button
              type="submit"
              className="de-agent-submit"
              aria-label="Send request to contact form"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 19V5M5 12l7-7 7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>

        <p className="de-agent-templates-label">Try a template</p>

        <div className="de-agent-templates" ref={templatesRef}>
          <button
            type="button"
            className="de-agent-nav de-agent-nav-prev"
            aria-label="Previous templates"
            onClick={() => stepTrack(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="de-agent-templates-viewport" ref={viewportRef}>
            <div
              ref={trackRef}
              className={`de-agent-templates-track${trackMotion ? "" : " is-instant"}`}
              style={{
                width: `${trackCount * 100}%`,
                transform: `translateX(-${trackIndex * trackPageWidth}%)`,
              }}
              onTransitionEnd={onTrackTransitionEnd}
            >
              {loopPages.map((page) => (
                <div
                  key={page.key}
                  className="de-agent-templates-page"
                  style={{ width: `${trackPageWidth}%` }}
                  aria-hidden={page.clone ? true : undefined}
                >
                  {page.group.map((template) => (
                    <button
                      key={`${page.key}-${template.id}`}
                      type="button"
                      data-loop-card={page.clone ?? "real"}
                      tabIndex={page.clone ? -1 : undefined}
                      className={`de-agent-template${
                        activeTemplate === template.id ? " is-active" : ""
                      }`}
                      onClick={() => applyTemplate(template)}
                    >
                      <img
                        src={template.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="de-agent-template-shade" aria-hidden="true" />
                      <span className="de-agent-template-title">
                        {template.title}
                      </span>
                      <span className="de-agent-sr-only">{template.imageAlt}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="de-agent-nav de-agent-nav-next"
            aria-label="Next templates"
            onClick={() => stepTrack(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
