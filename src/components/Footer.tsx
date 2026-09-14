"use client";

import Link from "next/link";
import "./footer.css";
import { rememberHash, scrollToIdWhenReady } from "@/lib/scrollToHash";

const LOGO_URL = "/deepedge-logo.png";

export default function Footer() {
  const scrollToPlatform = (e: React.MouseEvent) => {
    rememberHash("platform");
    const el = document.getElementById("platform");
    if (el) {
      e.preventDefault();
      scrollToIdWhenReady("platform");
    }
  };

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
            One Platform. Every AI Use Case. Powering the future of intelligence
            at the edge.
          </p>
        </div>

        <div className="de-footer-links">
          <div className="de-footer-col">
            <h4>Solutions</h4>
            <nav>
              <Link href="/#platform" onClick={scrollToPlatform}>Features</Link>
              <Link href="/#platform" onClick={scrollToPlatform}>Solutions</Link>
              <Link href="/pricing/">Pricing</Link>
              <Link href="/#platform" onClick={scrollToPlatform}>Partners</Link>
            </nav>
          </div>

          <div className="de-footer-col">
            <h4>Platform</h4>
            <nav>
              <Link href="/#platform" onClick={scrollToPlatform}>Features</Link>
              <Link href="/#platform" onClick={scrollToPlatform}>Solutions</Link>
              <Link href="/pricing/">Pricing</Link>
              <Link href="/#platform" onClick={scrollToPlatform}>Partners</Link>
            </nav>
          </div>

          <div className="de-footer-col">
            <h4>Company</h4>
            <nav>
              <Link href="/about-us/">About Us</Link>
              <Link href="/blog/">Blog</Link>
              <Link href="/careers/">Careers</Link>
              <Link href="/#contact-form" onClick={scrollToContact}>Contact Us</Link>
            </nav>
          </div>

          <div className="de-footer-col">
            <h4>Legal</h4>
            <nav>
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/terms-conditions/">Terms &amp; Conditions</Link>
              <Link href="/cookie-policy/">Cookie Policy</Link>
            </nav>
          </div>

          <div className="de-footer-col de-footer-contact">
            <h4>Contact Us</h4>
            <address>
              <i className="fas fa-location-dot de-footer-address-icon" aria-hidden="true" />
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
            <div className="de-footer-social">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <i className="fab fa-x-twitter" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fab fa-youtube" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="de-footer-bottom">
        <div className="de-footer-bottom-inner">
          <span>© 2026 DeepEdge AI. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
