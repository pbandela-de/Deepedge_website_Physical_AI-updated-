"use client";

import Link from "next/link";
import "./footer.css";
import { rememberHash, scrollToIdWhenReady } from "@/lib/scrollToHash";

const LOGO_URL = "/images/shared/deepedge-logo.png";

function scrollToHomeSection(id: string) {
  return (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    rememberHash(id);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      scrollToIdWhenReady(id);
    }
  };
}

export default function Footer() {
  const scrollToPlatform = scrollToHomeSection("platform");
  const scrollToIndustries = scrollToHomeSection("industry-showcase");
  const scrollToLifecycle = scrollToHomeSection("pmProcess");

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("contact-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="de-footer">
      <div className="de-footer-inner">
        <div className="de-footer-brand">
          <Link href="/" className="de-footer-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_URL} alt="DeepEdge" height={32} />
          </Link>
          <p className="de-footer-tagline">
            Physical AI, from field data to the device that runs it.
          </p>
        </div>

        <div className="de-footer-links">
          <div className="de-footer-col">
            <h4>Solutions</h4>
            <nav>
              <Link href="/#platform" onClick={scrollToPlatform}>Features</Link>
              <Link href="/#industry-showcase" onClick={scrollToIndustries}>Industries</Link>
              <Link href="/pricing/">Pricing</Link>
              <Link href="/hardware/">Hardware</Link>
            </nav>
          </div>

          <div className="de-footer-col">
            <h4>Platform</h4>
            <nav>
              <Link href="/#pmProcess" onClick={scrollToLifecycle}>Lifecycle</Link>
              <Link href="/device-farm/">Device Farm</Link>
              <Link href="/pricing/">Plans</Link>
              <Link href="/market/">Market</Link>
            </nav>
          </div>

          <div className="de-footer-col">
            <h4>Company</h4>
            <nav>
              <Link href="/about/">About Us</Link>
              <Link href="/blog/">Blog</Link>
              <Link href="/careers/">Careers</Link>
              <Link href="#contact-form" onClick={scrollToContact}>Contact Us</Link>
            </nav>
          </div>

          <div className="de-footer-col de-footer-contact">
            <h4>Contact Us</h4>
            <address>
              DeepEdge AI
              <br />
              6701 Koll Center Parkway Suite 250
              <br />
              Pleasanton, CA, 94566
            </address>
            <a href="mailto:Info@deepedge.io" className="de-footer-email">
              <i className="fas fa-envelope de-footer-email-icon" aria-hidden="true" />
              Info@deepedge.io
            </a>
          </div>
        </div>
      </div>

      <div className="de-footer-bottom">
        <div className="de-footer-bottom-inner">
          <div className="de-footer-meta">
            <nav className="de-footer-legal" aria-label="Legal">
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/terms/">Terms &amp; Conditions</Link>
              <Link href="/cookie-policy/">Cookie Policy</Link>
            </nav>
            <div className="de-footer-social">
              <a
                href="https://www.linkedin.com/company/deepedge-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in" />
              </a>
              <span
                className="de-footer-social-disabled"
                aria-disabled="true"
                aria-label="X"
                title="Coming soon"
              >
                <i className="fab fa-x-twitter" aria-hidden="true" />
              </span>
              <span
                className="de-footer-social-disabled"
                aria-disabled="true"
                aria-label="Facebook"
                title="Coming soon"
              >
                <i className="fab fa-facebook-f" aria-hidden="true" />
              </span>
              <span
                className="de-footer-social-disabled"
                aria-disabled="true"
                aria-label="Instagram"
                title="Coming soon"
              >
                <i className="fab fa-instagram" aria-hidden="true" />
              </span>
              <span
                className="de-footer-social-disabled"
                aria-disabled="true"
                aria-label="YouTube"
                title="Coming soon"
              >
                <i className="fab fa-youtube" aria-hidden="true" />
              </span>
            </div>
          </div>
          <span className="de-footer-copy">© 2026 DeepEdge AI. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
