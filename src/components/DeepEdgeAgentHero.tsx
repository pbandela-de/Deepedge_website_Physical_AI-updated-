"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AGENT_PROMPT_KEY } from "@/lib/agentPrompt";
import { scrollToIdWhenReady } from "@/lib/scrollToHash";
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
    image: "/wp-content/uploads/2026/07/16964.jpg",
    imageAlt: "Industrial robotic arm in a production cell",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that detects people entering robot cell work envelopes during active cycles and raises an operator alert when a restricted zone is breached.",
  },
  {
    id: "production-access",
    title: "Production Area Access Check",
    image: "/wp-content/uploads/2026/07/2148233751.jpg",
    imageAlt: "Workers moving through a production facility",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that checks whether only authorized personnel enter marked production zones and flags PPE or access policy gaps at controlled doorways.",
  },
  {
    id: "shop-floor-audit",
    title: "5S Shop Floor Audit",
    image: "/wp-content/uploads/2026/07/47045.jpg",
    imageAlt: "Organized industrial warehouse aisle",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that audits shop-floor 5S conditions—clear aisles, labeled staging, and misplaced materials—from fixed or mobile camera views.",
  },
  {
    id: "jobsite-ppe",
    title: "Jobsite PPE Compliance",
    image: "/videos/construction-jobsite-poster.jpg",
    imageAlt: "Construction site with scaffolding and equipment",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that detects missing hard hats, high-visibility vests, and other required PPE on active construction jobsite camera feeds.",
  },
  {
    id: "perimeter-intrusion",
    title: "Perimeter Intrusion Monitoring",
    image: "/wp-content/uploads/2026/07/316.jpg",
    imageAlt: "Security monitoring view of a facility perimeter",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that monitors facility perimeters for intrusion in defined zones and supports edge Deploy when continuous cloud upload is not practical.",
  },
  {
    id: "line-defect",
    title: "Line Defect Inspection",
    image: "/wp-content/uploads/2026/08/photo-1581091226825-a6a2a5aee158.avif",
    imageAlt: "Manufacturing line and industrial equipment",
    prompt:
      "Ask DeepEdge Agent to build an AI vision system that inspects parts on a manufacturing line for surface defects under shifting lighting and supports Evaluate before Deploy onto plant edge hardware.",
  },
];

const PAGE_SIZE = 3;
const TEMPLATE_AUTO_MS = 5000;
const AGENT_BG_VIDEO = "/videos/construction-jobsite.mp4";
const AGENT_BG_POSTER = "/videos/construction-jobsite-poster.jpg";
const MOBILE_TEMPLATES_QUERY = "(max-width: 680px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function pagesOf(items: AgentTemplate[]): AgentTemplate[][] {
  const pages: AgentTemplate[][] = [];
  for (let i = 0; i < items.length; i += PAGE_SIZE) {
    pages.push(items.slice(i, i + PAGE_SIZE));
  }
  return pages.length > 0 ? pages : [[]];
}

function buildContactMessage(prompt: string) {
  const trimmed = prompt.trim();
  return ["DeepEdge Agent scope request", "", trimmed].join("\n");
}

export default function DeepEdgeAgentHero() {
  const [prompt, setPrompt] = useState("");
  const [page, setPage] = useState(0);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const templatesRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const pauseAutoRef = useRef(false);
  const pages = pagesOf(TEMPLATES);
  const pageCount = pages.length;
  const pageWidth = 100 / pageCount;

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

  useEffect(() => {
    if (pageCount <= 1) return;

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const mobile = window.matchMedia(MOBILE_TEMPLATES_QUERY);
    const root = templatesRef.current;
    if (!root) return;

    const setPaused = (next: boolean) => {
      pauseAutoRef.current = next;
    };

    const onEnter = () => setPaused(true);
    const onLeave = () => setPaused(false);
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) setPaused(false);
    };

    root.addEventListener("mouseenter", onEnter);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("focusin", onEnter);
    root.addEventListener("focusout", onFocusOut);

    const advanceMobile = () => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const cards = [
        ...viewport.querySelectorAll<HTMLElement>(".de-agent-template"),
      ];
      if (cards.length === 0) return;

      const x = viewport.scrollLeft;
      let next = cards.findIndex((card) => card.offsetLeft > x + 8);
      if (next < 0) next = 0;
      const target = cards[next];
      viewport.scrollTo({
        left: target.offsetLeft,
        behavior: reduced.matches ? "auto" : "smooth",
      });
    };

    const tick = () => {
      if (pauseAutoRef.current || document.visibilityState === "hidden") return;
      if (reduced.matches) return;
      if (mobile.matches) advanceMobile();
      else setPage((current) => (current + 1) % pageCount);
    };

    let timer = 0;
    const start = () => {
      window.clearInterval(timer);
      if (reduced.matches) return;
      timer = window.setInterval(tick, TEMPLATE_AUTO_MS);
    };

    start();
    const onPrefChange = () => start();
    reduced.addEventListener("change", onPrefChange);

    return () => {
      window.clearInterval(timer);
      reduced.removeEventListener("change", onPrefChange);
      root.removeEventListener("mouseenter", onEnter);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("focusin", onEnter);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [pageCount]);

  const applyTemplate = (template: AgentTemplate) => {
    setPrompt(template.prompt);
    setActiveTemplate(template.id);
    textareaRef.current?.focus();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 10) {
      textareaRef.current?.focus();
      return;
    }

    const message = buildContactMessage(trimmed);
    try {
      sessionStorage.setItem(AGENT_PROMPT_KEY, message);
    } catch {
      /* private mode */
    }

    window.dispatchEvent(
      new CustomEvent("de-agent-prompt", { detail: { message } })
    );
    scrollToIdWhenReady("contact-form");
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
          Custom AI vision for Physical AI at the edge.
        </h1>
        <p className="de-agent-hero-lead">
          Describe the computer vision system you need. DeepEdge Agent captures
          the request for Custom AI Engineering—so teams can discuss dataset,
          model, Evaluate, and Deploy constraints with you.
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
            disabled={page === 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="de-agent-templates-viewport" ref={viewportRef}>
            <div
              className="de-agent-templates-track"
              style={{
                width: `${pageCount * 100}%`,
                transform: `translateX(-${page * pageWidth}%)`,
              }}
            >
              {pages.map((group, pageIndex) => (
                <div
                  key={`agent-page-${pageIndex}`}
                  className="de-agent-templates-page"
                  style={{ width: `${pageWidth}%` }}
                >
                  {group.map((template) => (
                    <button
                      key={template.id}
                      type="button"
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
            disabled={page >= pageCount - 1}
            onClick={() =>
              setPage((current) => Math.min(pageCount - 1, current + 1))
            }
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
