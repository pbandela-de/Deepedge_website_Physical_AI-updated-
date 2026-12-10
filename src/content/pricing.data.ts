import type { MigratedPageData } from "@/components/WidgetPage";

export const data: MigratedPageData = {
  widgets: [
    `<section class="de-pricing" aria-labelledby="de-pricing-title">
  <div class="de-pricing-inner">
    <header class="de-pricing-heading">
      <h1 id="de-pricing-title">Platform and engineering plans</h1>
      <p>
        Developer trial, enterprise platform access, and Custom AI Engineering
        (Platform &amp; Falcon) for Physical AI paths from Data through Deploy.
        Contact sales for current terms and compute tiers.
      </p>
    </header>
    <div class="de-pricing-grid">
      <article class="de-plan">
        <div class="de-plan-header">
          <h2>Developers</h2>
          <p class="de-plan-description">
            Platform access to build, train, optimize, and Deploy models across
            Data, Label, Train, Evaluate, Device Farm, and edge targets.
          </p>
        </div>
        <ul class="de-plan-features">
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Free to start</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>14 days Trial</strong></span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Limited compute time</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Community support</strong></span>
          </li>
        </ul>
        <a href="#contact-form" class="de-plan-cta">
          <i class="fas fa-envelope" aria-hidden="true"></i>
          Contact Sales
        </a>
      </article>
      <article class="de-plan de-plan-enterprise">
        <div class="de-plan-header">
          <h2>Enterprise</h2>
          <p class="de-plan-description">
            Enterprise platform access for teams running Physical AI lifecycle
            work at scale on edge and cloud Deploy targets.
          </p>
        </div>
        <ul class="de-plan-features">
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Annual license billed monthly</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Unlimited users</strong></span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Tiered compute pricing</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Dedicated support</strong></span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Full IP Ownership</strong></span>
          </li>
        </ul>
        <a href="#contact-form" class="de-plan-cta">
          <i class="fas fa-envelope" aria-hidden="true"></i>
          Contact Sales
        </a>
      </article>
      <article class="de-plan">
        <div class="de-plan-header">
          <h2>Platform &amp; Falcon Services</h2>
          <p class="de-plan-description">
            Custom AI Engineering PODs for dataset work, models, optimization,
            and Deploy—alongside platform access. Customer owns engagement IP.
          </p>
        </div>
        <ul class="de-plan-features">
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Tiered hourly billing</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Client owns IP</strong></span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span>Agile methodology</span>
          </li>
          <li class="de-plan-feature">
            <i class="fas fa-check" aria-hidden="true"></i>
            <span><strong>Dedicated team</strong></span>
          </li>
        </ul>
        <a href="#contact-form" class="de-plan-cta">
          <i class="fas fa-envelope" aria-hidden="true"></i>
          Contact Sales
        </a>
      </article>
    </div>
  </div>
</section>`,
    `<section class="de-compare" aria-labelledby="de-compare-title">
  <div class="de-pricing-inner">
    <header class="de-pricing-heading">
      <h2 id="de-compare-title">Plan comparison</h2>
      <p>Platform stages, usage limits, support, and ownership by plan.</p>
    </header>
    <div class="de-compare-scroller">
      <table class="de-compare-table">
        <colgroup>
          <col class="de-compare-col-feature" />
          <col />
          <col class="de-compare-col-featured" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Developers</th>
            <th scope="col" class="de-compare-plan-featured">Enterprise</th>
            <th scope="col">Platform &amp; Falcon Services</th>
          </tr>
        </thead>
        <tbody>
          <tr class="de-compare-group">
            <th scope="colgroup" colspan="4">Core Platform</th>
          </tr>
          <tr>
            <th scope="row">Dataset Management &amp; Insights</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">AI-Powered &amp; Manual Labeling</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">No-Code &amp; Custom Model Training</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">Model Evaluation &amp; Debugging</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">Cloud &amp; Edge Deployment</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">Hardware Device Farm Access</th>
            <td data-label="Developers"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr class="de-compare-group">
            <th scope="colgroup" colspan="4">Usage &amp; Limits</th>
          </tr>
          <tr>
            <th scope="row">Users</th>
            <td data-label="Developers">1–5 Users</td>
            <td data-label="Enterprise" class="is-featured"><strong>Unlimited</strong></td>
            <td data-label="Platform &amp; Falcon Services">Custom</td>
          </tr>
          <tr>
            <th scope="row">Compute Time</th>
            <td data-label="Developers">Limited Trial Credits</td>
            <td data-label="Enterprise" class="is-featured"><strong>Tiered Pricing</strong></td>
            <td data-label="Platform &amp; Falcon Services">Billed Hourly</td>
          </tr>
          <tr>
            <th scope="row">Active Projects</th>
            <td data-label="Developers">Up to 3</td>
            <td data-label="Enterprise" class="is-featured"><strong>Unlimited</strong></td>
            <td data-label="Platform &amp; Falcon Services">Unlimited</td>
          </tr>
          <tr>
            <th scope="row">Data Storage</th>
            <td data-label="Developers">10 GB</td>
            <td data-label="Enterprise" class="is-featured"><strong>Starts at 1 TB</strong></td>
            <td data-label="Platform &amp; Falcon Services">Custom</td>
          </tr>
          <tr class="de-compare-group">
            <th scope="colgroup" colspan="4">Support &amp; Services</th>
          </tr>
          <tr>
            <th scope="row">Support Level</th>
            <td data-label="Developers">Community Forum</td>
            <td data-label="Enterprise" class="is-featured"><strong>Dedicated Support</strong></td>
            <td data-label="Platform &amp; Falcon Services">Dedicated Team &amp; PM</td>
          </tr>
          <tr>
            <th scope="row">Service Level Agreement (SLA)</th>
            <td data-label="Developers"><span class="de-compare-no" aria-label="Not included">–</span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">Onboarding &amp; Training</th>
            <td data-label="Developers">Self-service</td>
            <td data-label="Enterprise" class="is-featured"><strong>Dedicated</strong></td>
            <td data-label="Platform &amp; Falcon Services">Included</td>
          </tr>
          <tr>
            <th scope="row">Custom Model Development</th>
            <td data-label="Developers"><span class="de-compare-no" aria-label="Not included">–</span></td>
            <td data-label="Enterprise" class="is-featured"><strong>Add-on</strong></td>
            <td data-label="Platform &amp; Falcon Services">Included</td>
          </tr>
          <tr class="de-compare-group">
            <th scope="colgroup" colspan="4">Security &amp; Ownership</th>
          </tr>
          <tr>
            <th scope="row">Full IP Ownership</th>
            <td data-label="Developers"><span class="de-compare-no" aria-label="Not included">–</span></td>
            <td data-label="Enterprise" class="is-featured"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
            <td data-label="Platform &amp; Falcon Services"><span class="de-compare-yes"><i class="fas fa-check" aria-hidden="true"></i><span class="de-sr-only">Included</span></span></td>
          </tr>
          <tr>
            <th scope="row">Advanced Security Features</th>
            <td data-label="Developers">Standard</td>
            <td data-label="Enterprise" class="is-featured"><strong>Advanced</strong></td>
            <td data-label="Platform &amp; Falcon Services">Enterprise-grade</td>
          </tr>
          <tr>
            <th scope="row">Role-Based Access Control</th>
            <td data-label="Developers">Basic</td>
            <td data-label="Enterprise" class="is-featured"><strong>Advanced</strong></td>
            <td data-label="Platform &amp; Falcon Services">Advanced</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,
  ],
  scripts: [],
  supplement: "",
};
