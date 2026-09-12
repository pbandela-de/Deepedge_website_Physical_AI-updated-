// Swiper 8.4.5 ships types but its package.json "exports" map hides them
// from TypeScript's "bundler" module resolution (Next.js default).
// This shim keeps type checking green; runtime behavior is unaffected.
declare module "swiper" {
  const Autoplay: unknown;
  const Keyboard: unknown;
  export { Autoplay, Keyboard };
  export interface Swiper {
    realIndex: number;
    autoplay: { start: () => void; stop: () => void };
    slideToLoop: (index: number, speed?: number) => void;
  }
}

declare module "swiper/react" {
  import * as React from "react";
  export interface SwiperProps extends Record<string, unknown> {
    children?: React.ReactNode;
  }
  export interface SwiperSlideProps extends Record<string, unknown> {
    children?: React.ReactNode;
  }
  export const Swiper: React.FC<SwiperProps>;
  export const SwiperSlide: React.FC<SwiperSlideProps>;
}
