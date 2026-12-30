"use client";

import { useRef, useState, type FormEvent } from "react";
import { handOffAgentPrompt } from "@/lib/agentPrompt";
import "./deepedge-agent-page.css";

type UseCase = {
  id: string;
  title: string;
  summary: string;
  example: string;
  image: string;
};

const USE_CASES: UseCase[] = [
  {
    id: "line-defect",
    title: "Manufacturing",
    summary: "Catch surface defects on the line before parts move on.",
    example: "Inspect parts for surface defects under changing light.",
    image: "/images/home/industry-showcase/manufacturing.jpg",
  },
  {
    id: "jobsite-ppe",
    title: "Construction",
    summary: "Check required PPE on active jobsite camera feeds.",
    example: "Flag missing hard hats and high-visibility vests.",
    image: "/images/home/industry-showcase/construction.jpg",
  },
  {
    id: "perimeter",
    title: "Security",
    summary: "Watch defined zones and flag entry that should not happen.",
    example: "Alert when someone enters a restricted perimeter zone.",
    image: "/images/home/industry-showcase/security-surveillance.jpg",
  },
  {
    id: "robot-cell",
    title: "Robot cell safety",
    summary: "See a person enter a robot work envelope during an active cycle.",
    example: "Raise an alert when a restricted zone is breached.",
    image: "/images/home/industry-showcase/agentic-ai.jpg",
  },
  {
    id: "shop-floor",
    title: "Shop floor",
    summary: "Audit aisles, staging, and misplaced material from camera views.",
    example: "Check that aisles stay clear and staging stays labeled.",
    image: "/images/home/47045.jpg",
  },
  {
    id: "production-access",
    title: "Production access",
    summary: "Check who enters marked production zones and controlled doors.",
    example: "Flag access or PPE gaps at a controlled doorway.",
    image: "/images/home/2148233751.jpg",
  },
];

const CAPABILITIES = [
  {
    title: "Ready to run",
    lead: "Check the model before it goes to a live camera.",
    points: [
      "Measure accuracy on held-out data.",
      "Check latency and hardware fit on the target device.",
      "Keep the evaluation tied to the dataset version.",
    ],
  },
  {
    title: "End to end",
    lead: "Move from a described system to a deployed model.",
    points: [
      "Prepare and version the dataset in Data.",
      "Label, train, and evaluate on the same version.",
      "Deploy, then test on Device Farm hardware.",
    ],
  },
  {
    title: "Flexibility",
    lead: "Run where the product needs the model to run.",
    points: [
      "Deploy to cloud or edge targets.",
      "Evaluate NVIDIA, Ambarella, Qualcomm, and Intel hardware.",
      "Keep datasets, models, and custom code under your control.",
    ],
  },
];

export default function DeepEdgeAgentPage() {
  const [prompt, setPrompt] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!handOffAgentPrompt(prompt)) {
      textareaRef.current?.focus();
    }
  };

  return (
    <div className="de-agent-page">
      <section
        className="de-agent-page-hero"
        aria-labelledby="agent-page-title"
        data-scroll-reveal="off"
      >
        <div className="de-agent-page-hero-media" aria-hidden="true">
          <div
            className="de-agent-page-hero-bg"
            style={{
              backgroundImage:
                "url(/videos/home/deepedge-factory-robotics-hero-poster.jpg)",
            }}
          />
          <div className="de-agent-page-hero-overlay" />
        </div>

        <div className="de-agent-page-hero-inner">
          <p className="de-agent-page-kicker">DeepEdge Agent</p>
          <h1 id="agent-page-title">
            Physical AI pipelines that see, understand, and act.
          </h1>
          <p className="de-agent-page-lead">
            Describe the system you need. DeepEdge Agent builds a deployable
            pipeline that sees the scene, understands what is happening, and
            acts.
          </p>

          <form className="de-agent-page-card" onSubmit={onSubmit}>
            <label className="de-agent-page-sr" htmlFor="agent-prompt">
              Describe the system you want DeepEdge Agent to build
            </label>
            <textarea
              id="agent-prompt"
              ref={textareaRef}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Describe the vision system you want to deploy..."
              rows={4}
              maxLength={4000}
              minLength={10}
              required
            />
            <div className="de-agent-page-card-footer">
              <button type="submit">Build it</button>
            </div>
          </form>
          <p className="de-agent-page-note">
            If you can describe it, DeepEdge Agent can scope the pipeline.
          </p>
        </div>
      </section>

      <section
        className="de-section de-light de-pad"
        aria-labelledby="agent-usecases"
        data-scroll-reveal="off"
      >
        <div className="de-inner">
          <div className="c2-section-head">
            <p className="c2-label">USE CASES</p>
            <h2 className="de-title" id="agent-usecases">
              Start from a camera problem you already have
            </h2>
            <p className="de-subtitle">
              These examples use the same manufacturing, construction, security,
              and plant-floor work DeepEdge already supports.
            </p>
          </div>
          <div className="vf-showcase">
            {USE_CASES.map((useCase, index) => (
              <article
                key={useCase.id}
                className={index % 2 === 1 ? "vf-show reverse" : "vf-show"}
              >
                <div className="vf-show-image">
                  <img src={useCase.image} alt={useCase.title} />
                </div>
                <div className="vf-show-copy">
                  <h3>{useCase.title}</h3>
                  <p>{useCase.summary}</p>
                  <p className="de-agent-page-example">{useCase.example}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="de-section de-white de-pad"
        aria-labelledby="agent-builds"
        data-scroll-reveal="off"
      >
        <div className="de-inner">
          <div className="c2-section-head">
            <p className="c2-label">PLATFORM</p>
            <h2 className="de-title" id="agent-builds">
              Agent scopes the whole solution
            </h2>
            <p className="de-subtitle">
              A camera model is one part of the work. The request moves through
              the DeepEdge platform from dataset to deployment.
            </p>
          </div>
          <div className="vf-cards de-agent-page-caps">
            {CAPABILITIES.map((group) => (
              <article key={group.title} className="vf-card">
                <h3>{group.title}</h3>
                <p>{group.lead}</p>
                <ul>
                  {group.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="de-section de-light de-final-section"
        aria-labelledby="agent-tools"
        data-scroll-reveal="off"
      >
        <div className="de-final-wrap">
          <div className="de-inner">
            <div className="de-final-cta">
              <h2 id="agent-tools">Continue with the platform and the docs</h2>
              <p>
                After the request is scoped, the team trains, evaluates, and
                deploys on the DeepEdge platform. Platform guides are in the
                documentation.
              </p>
              <div className="de-final-buttons">
                <a className="de-button de-button-white" href="#contact-form">
                  Talk to DeepEdge engineers
                </a>
                <a
                  className="de-final-outline"
                  href="https://docs.deepedge.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open documentation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
