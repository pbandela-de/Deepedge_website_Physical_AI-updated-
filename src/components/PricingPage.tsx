"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { bindScrollReveal } from "@/components/ScrollReveal";
import {
  comparisonCategories,
  comparisonPlans,
  computeCards,
  pricingFaqs,
  pricingPlans,
  annualBilling,
  type BillingPeriod,
} from "@/content/pricing-plans";

function scrollToTarget(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const href = event.currentTarget.getAttribute("href");
  if (!href?.startsWith("#")) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - 88
  );
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  window.history.replaceState(null, "", href);

  if (target.matches("section")) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

function ComparisonValue({ value }: { value: string }) {
  if (value === "Yes") {
    return (
      <span className="de-compare-yes">
        <i className="fas fa-check" aria-hidden="true"></i>
        <span className="de-sr-only">Yes</span>
      </span>
    );
  }
  if (value === "No") {
    return (
      <span className="de-compare-no">
        <span aria-hidden="true">–</span>
        <span className="de-sr-only">No</span>
      </span>
    );
  }
  return <>{value}</>;
}

export default function PricingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<BillingPeriod>("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stops = Array.from(root.querySelectorAll("section"))
      .filter((section): section is HTMLElement => section instanceof HTMLElement)
      .map((section) => bindScrollReveal(section));
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <div ref={rootRef} className="de-pricing-page" data-de-reveal-root="">
      <section
        className="de-pricing de-pricing-plans"
        id="pricing-plans"
        aria-labelledby="de-pricing-title"
      >
        <div className="de-pricing-inner">
          <header className="de-pricing-heading de-pricing-hero">
            <h1 id="de-pricing-title">
              Pricing that scales with your AI ambitions.
            </h1>
            <p>
              From your first dataset to production-ready Physical AI
              deployments, DeepEdge provides the tools, compute, and
              infrastructure to build, train, evaluate, and deploy intelligent
              AI solutions.
            </p>
          </header>

          <div className="de-billing-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={billing === "monthly" ? "is-active" : ""}
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              className={billing === "annual" ? "is-active" : ""}
              aria-pressed={billing === "annual"}
              onClick={() => setBilling("annual")}
            >
              Annual
            </button>
          </div>

          {billing === "annual" &&
          annualBilling.discountApproved &&
          annualBilling.discountLabel ? (
            <p className="de-billing-note" aria-live="polite">
              {annualBilling.discountLabel}
            </p>
          ) : (
            <p className="de-sr-only" aria-live="polite">
              {billing === "monthly"
                ? "Showing monthly billing."
                : "Showing annual billing."}
            </p>
          )}

          <div className="de-pricing-grid de-pricing-grid-four">
            {pricingPlans.map((plan) => {
              const price =
                billing === "monthly" ? plan.monthlyPrice : plan.annualPrice;
              const suffix = plan.priceSuffix;

              return (
                <article
                  key={plan.id}
                  className={`de-plan${plan.featured ? " de-plan-featured" : ""}`}
                  aria-labelledby={`de-plan-${plan.id}`}
                >
                  {plan.badge ? (
                    <span className="de-plan-badge">{plan.badge}</span>
                  ) : null}
                  <div className="de-plan-header">
                    <p
                      className={`de-plan-label${
                        plan.label === plan.name ? " is-duplicate" : ""
                      }`}
                      aria-hidden={plan.label === plan.name ? "true" : undefined}
                    >
                      {plan.label}
                    </p>
                    <h2 id={`de-plan-${plan.id}`}>{plan.name}</h2>
                    <p className="de-plan-description">{plan.description}</p>
                    <p
                      className={`de-plan-price${
                        plan.pricePlaceholder ? " is-placeholder" : ""
                      }`}
                    >
                      <span className="de-plan-price-value">{price}</span>
                      {suffix ? (
                        <span className="de-plan-price-suffix">{suffix}</span>
                      ) : null}
                    </p>
                  </div>

                  <div className="de-plan-list-block">
                    <h3>Includes</h3>
                    <ul className="de-plan-features">
                      {plan.highlights.map((item) => (
                        <li className="de-plan-feature" key={item}>
                          <i className="fas fa-check" aria-hidden="true"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plan.href}
                    className="de-plan-cta"
                    onClick={scrollToTarget}
                  >
                    {plan.cta}
                  </a>
                </article>
              );
            })}
          </div>
          <a
            href="#compare-plans"
            className="de-plan-compare-link de-plans-compare-link"
            onClick={scrollToTarget}
          >
            See full comparison
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </section>

      <section
        className="de-compare"
        id="compare-plans"
        aria-labelledby="de-compare-title"
      >
        <div className="de-pricing-inner">
          <header className="de-pricing-heading">
            <h2 id="de-compare-title">Compare Plans</h2>
            <p>
              Find the right combination of tools, resources, and capabilities
              for your AI development workflow.
            </p>
          </header>

          <p className="de-compare-scroll-hint">Scroll sideways to see every plan.</p>

          <div
            className="de-compare-scroller"
            tabIndex={0}
            role="region"
            aria-label="Plan feature comparison. Scroll horizontally to see every plan."
          >
            <table className="de-compare-table de-compare-table-four" id="de-compare-table">
              <colgroup>
                <col className="de-compare-col-feature" />
                <col />
                <col />
                <col className="de-compare-col-featured" />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {comparisonPlans.map((plan) => (
                    <th
                      scope="col"
                      key={plan}
                      className={plan === "Pro" ? "de-compare-plan-featured" : undefined}
                    >
                      {plan}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparisonCategories.map((category) => {
                const panelId = `de-compare-${category.id}`;
                return (
                  <tbody key={category.id} id={panelId}>
                    <tr className="de-compare-group">
                      <th scope="colgroup" colSpan={5}>
                        <span className="de-compare-category">{category.name}</span>
                      </th>
                    </tr>
                    {category.rows.map((row) => {
                      return (
                        <tr
                          key={`${category.id}-${row.feature}`}
                          className="de-compare-row"
                        >
                          <th scope="row">{row.feature}</th>
                          {row.values.map((value, index) => (
                            <td
                              key={`${row.feature}-${comparisonPlans[index]}`}
                              data-label={comparisonPlans[index]}
                              className={
                                comparisonPlans[index] === "Pro"
                                  ? "is-featured"
                                  : undefined
                              }
                            >
                              <ComparisonValue value={value} />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                );
              })}
            </table>
          </div>
        </div>
      </section>

      <section
        className="de-pricing-band de-compute"
        id="compute-infrastructure"
        aria-labelledby="de-compute-title"
      >
        <div className="de-pricing-inner">
          <header className="de-pricing-heading">
            <h2 id="de-compute-title">
              Compute and Infrastructure Built for AI Workloads
            </h2>
            <p>
              Scale your AI development and deployment workloads with flexible
              compute and storage resources.
            </p>
          </header>
          <div className="de-compute-grid">
            {computeCards.map((card) => (
              <article className="de-info-card" key={card.title}>
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>
                      <i className="fas fa-check" aria-hidden="true"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="de-pricing-band de-enterprise-services"
        id="enterprise-services"
        aria-labelledby="de-services-title"
      >
        <div className="de-pricing-inner">
          <header className="de-pricing-heading">
            <h2 id="de-services-title">
              More Than a Platform. A Complete AI Partner.
            </h2>
            <p>
              Get expert assistance to accelerate your AI initiatives with
              tailored development, deployment, and optimization services.
            </p>
            <p className="de-services-note">
              Commercial add-ons include managed labeling, AI solution
              development, pipeline setup, model optimization, on-premise or
              private deployment, dedicated infrastructure, SLA and priority
              support, custom workflows, and pre-built AI solutions. These are
              available separately from Enterprise subscriptions.
            </p>
            <a
              href="#contact-form"
              className="de-service-cta de-services-contact"
              onClick={scrollToTarget}
            >
              Contact Sales
              <span className="de-pricing-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </header>
        </div>
      </section>

      <section
        className="de-pricing-band de-pricing-faq"
        id="pricing-faq"
        aria-labelledby="de-pricing-faq-title"
      >
        <div className="de-pricing-inner de-pricing-faq-inner">
          <header className="de-pricing-heading">
            <h2 id="de-pricing-faq-title">Frequently Asked Questions</h2>
            <p>Answers about plans, resources, deployment, and Enterprise options.</p>
          </header>
          <div className="de-pricing-faq-list">
            {pricingFaqs.map((faq, index) => {
              const open = openFaq === index;
              const answerId = `de-pricing-faq-answer-${index}`;
              const buttonId = `de-pricing-faq-button-${index}`;
              return (
                <div
                  className={`de-pricing-faq-item${open ? " is-open" : ""}`}
                  key={faq.question}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="de-pricing-faq-button"
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(open ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <i
                        className={`fas fa-chevron-${open ? "up" : "down"}`}
                        aria-hidden="true"
                      ></i>
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className="de-pricing-faq-answer"
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!open}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="de-pricing-band de-pricing-final"
        id="pricing-contact"
        aria-labelledby="de-pricing-final-title"
      >
        <div className="de-pricing-inner">
          <div className="de-pricing-final-card">
            <h2 id="de-pricing-final-title">
              Ready to Build the Next Generation of AI?
            </h2>
            <p>
              Start building, training, and deploying intelligent AI solutions
              with DeepEdge.
            </p>
            <div className="de-pricing-final-actions">
              <a
                href="#contact-form"
                className="de-plan-cta de-pricing-final-primary"
                onClick={scrollToTarget}
              >
                Start for Free
              </a>
              <a
                href="#contact-form"
                className="de-plan-cta de-pricing-final-secondary"
                onClick={scrollToTarget}
              >
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
