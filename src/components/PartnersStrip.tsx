"use client";

import { useEffect, useRef, useState } from "react";
import { bindScrollReveal } from "@/components/ScrollReveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import "swiper/css";
import "./partners-strip.css";

const HOST = "/wp-content/uploads/elementor/thumbs";

const LOGOS = [
  {
    src: `${HOST}/nvidia-rrsqfeixm98zjf8g0mh02bhl0uiu8pa9rwb7oj52rg.png`,
    alt: "NVIDIA",
  },
  {
    src: `${HOST}/Intel-Logo-rrsqfeixm98zjf8g0mh02bhl0uiu8pa9rwb7oj52rg.png`,
    alt: "Intel",
  },
  {
    src: `${HOST}/Ambarella-rrsqffgrt3a9v172v4vmmt91m8e7gee040yp5t3ol8.png`,
    alt: "Ambarella",
  },
  {
    src: `${HOST}/Qualcomm-logo-rrsqffgrt3a9v172v4vmmt91m8e7gee040yp5t3ol8.png`,
    alt: "Qualcomm",
  },
  {
    src: `${HOST}/Sima-logo-rrsqfgelzxbk6n5ppna97b0i7m9ko3hqg5m6n32af0.png`,
    alt: "SiMa.ai",
  },
] as const;

const LOOP_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS];

export default function PartnersStrip() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    return bindScrollReveal(el);
  }, []);

  return (
    <div ref={revealRef} data-de-reveal-root="">
    <section
      className="de-partners"
      id="trusted-partners-carousel"
      aria-labelledby="trusted-partners-heading"
    >
      <div className="de-partners-inner">
        <div className="de-partners-copy">
          <p className="de-partners-eyebrow">AI Silicon &amp; Hardware</p>
          <h2 id="trusted-partners-heading" className="de-partners-title">
            Powering Physical AI with leading AI silicon
          </h2>
          <p className="de-partners-dek">
            We partner with leading AI silicon and Physical AI technology
            providers to enable high-performance intelligence for robotics,
            autonomous machines, edge AI, and connected devices.
          </p>
        </div>
        <div className="de-partners-rail">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={5}
            spaceBetween={0}
            slidesPerGroup={1}
            loop
            speed={16000}
            breakpoints={{
              0: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              1025: { slidesPerView: 5 },
            }}
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            allowTouchMove
          >
            {LOOP_LOGOS.map((logo, i) => (
              <SwiperSlide key={`${logo.alt}-${i}`}>
                <figure className="de-partner-slide">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.alt} width={90} height={90} />
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
    </div>
  );
}
