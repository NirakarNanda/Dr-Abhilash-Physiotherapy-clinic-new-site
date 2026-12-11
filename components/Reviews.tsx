"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { REVIEWS, CLINIC } from "@/content/site";

function Stars({ count = 5 }: { count?: number }) {
  return (
    <p className="flex gap-1" aria-label={`Rated ${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={i < count ? "text-accent" : "text-ivory-faint/40"}
        >
          <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45 6.2 20.5l1.1-6.47L2.6 9.45l6.5-.95L12 2.6z" />
        </svg>
      ))}
    </p>
  );
}

const AUTOPLAY_MS = 5000;

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = REVIEWS.length;

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total]
  );

  useEffect(() => {
    if (paused || total <= 1) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, total]);

  const review = REVIEWS[index];

  return (
    <section id="reviews" className="scroll-mt-20 border-y border-line/10 bg-coal-soft/40">
      <div className="mx-auto max-w-content px-6 py-16 md:px-16 md:py-24">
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

        <Reveal className="mt-14 md:mt-20">
          <div
            className="relative mx-auto max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* glass card */}
            <figure
              key={review.name}
              className="flex min-h-[280px] flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl md:min-h-[240px] md:p-12"
            >
              <div className="flex items-center justify-between gap-4">
                <Stars count={review.stars} />
                <span className="flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-label text-ivory-faint">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-coal">
                    G
                  </span>
                  Google review
                </span>
              </div>
              <blockquote className="mt-6 flex-1 font-editorial text-xl leading-relaxed text-ivory md:text-2xl">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-editorial text-base text-accent">
                  {review.name.charAt(0)}
                </span>
                <span className="text-sm font-medium text-ivory-muted">
                  {review.name}
                </span>
                <span className="text-xs text-ivory-faint">· {review.when}</span>
                <span className="ml-auto text-xs text-ivory-faint">
                  {index + 1} / {total}
                </span>
              </figcaption>
            </figure>

            {/* prev / next */}
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous review"
              className="absolute -left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-ivory backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:-left-14"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next review"
              className="absolute -right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-ivory backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:-right-14"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            {/* dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show review by ${r.name}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-accent" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 text-center">
          <a
            href={CLINIC.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-accent/40 px-7 py-3 text-xs font-display font-bold uppercase tracking-label text-accent transition-colors hover:bg-accent hover:text-coal"
          >
            Read all {CLINIC.reviewCount} reviews on Google
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
