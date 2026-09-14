"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import "swiper/css";
import "./partners-strip.css";

const HOST = "/wp-content/uploads/elementor/thumbs";

const LOGOS = [
  { src: `${HOST}/nvidia-rrsqfeixm98zjf8g0mh02bhl0uiu8pa9rwb7oj52rg.png`, alt: "nvidia" },
  { src: `${HOST}/Intel-Logo-rrsqfeixm98zjf8g0mh02bhl0uiu8pa9rwb7oj52rg.png`, alt: "Intel Logo" },
  { src: `${HOST}/Ambarella-rrsqffgrt3a9v172v4vmmt91m8e7gee040yp5t3ol8.png`, alt: "Ambarella" },
  { src: `${HOST}/Qualcomm-logo-rrsqffgrt3a9v172v4vmmt91m8e7gee040yp5t3ol8.png`, alt: "Qualcomm logo" },
  { src: `${HOST}/Sima-logo-rrsqfgelzxbk6n5ppna97b0i7m9ko3hqg5m6n32af0.png`, alt: "Sima logo" },
];

/**
 * Partners logo strip — ports the live Elementor image-carousel 1:1:
 * 5 slides desktop / 4 tablet / 3 mobile, infinite loop, seamless crawl
 * (autoplay delay 0, speed 6000), pause on hover, no navigation.
 */
export default function PartnersStrip() {
  return (
    <section
      className="de-partners"
      id="trusted-partners-carousel"
      aria-label="Partners"
    >
      <div className="de-partners-inner">
        <span className="de-partners-eyebrow">Trusted partners</span>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}
          spaceBetween={30}
          slidesPerGroup={1}
          loop
          speed={6000}
          autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
          allowTouchMove
          breakpoints={{
            0: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 24 },
            1025: { slidesPerView: 5, spaceBetween: 30 },
          }}
        >
          {LOGOS.map((logo) => (
            <SwiperSlide key={logo.alt}>
              <figure className="de-partner-slide">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.alt} loading="lazy" />
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
