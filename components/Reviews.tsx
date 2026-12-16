"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { REVIEWS, CLINIC, REVIEW_PHOTOS } from "@/content/site";

/**
 * Google Reviews — 3D shelf carousel in the style of the Mizh Riadkamy
 * Behance design, rebuilt as review cards instead of books:
 *
 * - Dark historic-library backdrop (deep green-black, vignetted).
 * - One large centre card, full face and upright, with a thin 3D page
 *   edge on its left and a soft drop shadow. The card's cover is a
 *   clinic photo (round-robin from REVIEW_PHOTOS), like the book
 *   covers on the reference shelf.
 * - Side cards recede along a shallow arc: angled, narrower, darker,
 *   overlapping tightly toward both edges (Swiper coverflow).
 * - Auto movement: one card per second, pausing on hover; wheel, drag
 *   or chevrons step it manually. Counter bottom-right ("01 / 57").
 * - Bold grotesque sans titles, tiny uppercase letterspaced labels.
 *
 * Reviews come from content/site.ts (verbatim Google reviews, with
 * dates). Adding a review there is all it takes to show it here.
 */
const AUTOPLAY_MS = 1000;

export function Reviews() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = (dir: 1 | -1) => {
    if (dir === 1) swiperRef.current?.slideNext();
    else swiperRef.current?.slidePrev();
  };

  return (
    <section
      id="reviews"
      className="relative scroll-mt-20 overflow-hidden border-y border-line/10"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 0%, #14332a 0%, #0b1f1a 45%, #050807 100%)",
      }}
      aria-label="Google reviews"
    >
      {/* vignette — lower half falls to near-black, like the library photo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-content px-6 py-16 md:px-16 md:py-24">
        <SectionHeading
          eyebrow="Patient stories"
          title={
            <>
              What our clients <span className="italic text-accent">say about us</span>
            </>
          }
          lede={`A ${CLINIC.rating} rating across ${CLINIC.reviewCount} Google reviews — in their own words.`}
          align="center"
        />

        {/* 3D shelf */}
        <Reveal className="relative mt-14 md:mt-20">
          <Swiper
            modules={[EffectCoverflow, Autoplay, Keyboard]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            loop={total > 2}
            speed={600}
            autoplay={
              reducedMotion
                ? false
                : {
                    delay: AUTOPLAY_MS,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            coverflowEffect={{
              rotate: 48,
              stretch: 0,
              depth: 260,
              modifier: 1,
              slideShadows: true,
            }}
            keyboard={{ enabled: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setIndex(swiper.realIndex)}
            className="review-shelf"
          >
            {REVIEWS.map((review, i) => (
              <SwiperSlide key={review.name} className="!w-[320px] md:!w-[400px]">
                {/* card = cream cover, dark text, thin 3D page edge on the left */}
                <article className="relative flex min-h-[420px] flex-col overflow-hidden rounded-lg bg-[#f5efe3] text-[#1a1f1c] shadow-[0_24px_60px_rgba(0,0,0,0.55)] md:min-h-[440px]">
                  <span
                    className="absolute inset-y-0 left-0 z-10 w-[7px] bg-[#d8cfba]"
                    aria-hidden="true"
                  />
                  {/* cover photo */}
                  <div className="relative h-44 w-full overflow-hidden md:h-48">
                    <Image
                      src={REVIEW_PHOTOS[i % REVIEW_PHOTOS.length]}
                      alt="Bijayalakshmi Physiotherapy Clinic"
                      fill
                      sizes="(max-width: 768px) 320px, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 pl-9 md:p-8 md:pl-10">
                    <div className="flex items-center justify-between gap-4">
                      <p
                        className="flex gap-1"
                        aria-label={`Rated ${review.stars} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, s) => (
                          <svg
                            key={s}
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            className={
                              s < review.stars ? "text-[#c9a227]" : "text-black/20"
                            }
                          >
                            <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45 6.2 20.5l1.1-6.47L2.6 9.45l6.5-.95L12 2.6z" />
                          </svg>
                        ))}
                      </p>
                      <span className="flex items-center gap-2 text-[10px] font-display font-semibold uppercase tracking-[0.2em] text-black/50">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1f1c] text-[11px] font-bold text-white">
                          G
                        </span>
                        Google review
                      </span>
                    </div>
                    <blockquote className="mt-5 flex-1 text-base leading-relaxed md:text-lg">
                      “{review.quote}”
                    </blockquote>
                    <footer className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1f1c] text-sm font-bold text-[#f5efe3]">
                        {review.name.charAt(0)}
                      </span>
                      <span className="text-sm font-semibold">{review.name}</span>
                      <span className="ml-auto text-xs text-black/50">{review.when}</span>
                    </footer>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* thin chevrons, flanking the shelf */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 text-3xl text-white/60 transition-colors hover:text-white md:block lg:-left-8"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-3xl text-white/60 transition-colors hover:text-white md:block lg:-right-8"
          >
            →
          </button>
        </Reveal>

        {/* reviewer strip — acts as navigation, like the reference timeline */}
        <div className="mt-10 flex flex-nowrap items-center gap-x-6 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((review, i) => (
            <button
              key={review.name}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(i)}
              className={`shrink-0 text-[11px] font-display font-semibold uppercase tracking-[0.25em] transition-colors ${
                i === index ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
            >
              {review.name}
            </button>
          ))}
        </div>

        {/* bottom bar: hint left, Google link centre, counter right */}
        <div className="mt-8 flex items-center justify-between text-[11px] font-display font-semibold uppercase tracking-[0.25em] text-white/50">
          <span className="hidden sm:block">Scroll or drag</span>
          <span className="sm:hidden">Swipe or drag</span>
          <a
            href={CLINIC.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="normal-case tracking-normal text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Read all {CLINIC.reviewCount} reviews on Google
          </a>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
