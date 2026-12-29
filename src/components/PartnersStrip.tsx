"use client";

import { useEffect, useState } from "react";
import { RevealRoot } from "@/components/ScrollReveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import "swiper/css";
import "./partners-strip.css";

const HOST = "/images/shared/partners";

const LOGOS = [
  { src: `${HOST}/nvidia.png`, alt: "NVIDIA" },
  { src: `${HOST}/intel.png`, alt: "Intel" },
  { src: `${HOST}/ambarella.png`, alt: "Ambarella" },
  { src: `${HOST}/qualcomm.png`, alt: "Qualcomm" },
  { src: `${HOST}/sima.png`, alt: "SiMa.ai" },
] as const;

const LOOP_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS];

export default function PartnersStrip() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <RevealRoot>
    <section
      className="de-partners"
      id="trusted-partners-carousel"
      aria-labelledby="trusted-partners-heading"
    >
      <div className="de-partners-inner">
        <div className="de-partners-copy">
          <p className="de-partners-eyebrow">AI Silicon &amp; Hardware</p>
          <h2 id="trusted-partners-heading" className="de-partners-title">
            Evaluate models on the hardware you will ship
          </h2>
          <p className="de-partners-dek">
            DeepEdge evaluates and deploys models for NVIDIA, Intel, Ambarella, Qualcomm, and SiMa.ai hardware used in robotics, industrial systems, and edge devices.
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
    </RevealRoot>
  );
}
