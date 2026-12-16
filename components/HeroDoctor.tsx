"use client";

import { useState } from "react";
import Image from "next/image";
import { CLINIC } from "@/content/site";
import { useLanguage } from "@/lib/i18n";

/**
 * Landing hero — full-bleed clinic setting, doctor seated on the right.
 *
 * Layered composition: the empty clinic-interior backdrop
 * (CLINIC.heroBackground — plant, warm lamp, shelving) sits behind a
 * cutout of Dr. Abhilash's own portrait (CLINIC.doctorImage, black
 * background removed, face untouched), blended into the scene with
 * gradients instead of a card. Headline copy stays live text from
 * content/site.ts. The backdrop mood follows the theme — dark clinic
 * in dark theme, bright beige clinic in light theme — via the
 * --hero-* variables in globals.css.
 * The 3D skeleton still lives at /anatomy ("{t("exploreAnatomy")}" below).
 */
export function HeroDoctor() {
  const { t } = useLanguage();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <section id="top" className="relative overflow-hidden bg-[var(--hero-bg)]">
      {/* clinic-interior backdrop */}
      <Image
        src={CLINIC.heroBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-bg-dark object-cover object-[78%_center]"
        aria-hidden="true"
      />
      <Image
        src={CLINIC.heroBackgroundLight}
        alt=""
        fill
        sizes="100vw"
        className="hero-bg-light object-cover object-[78%_center]"
        aria-hidden="true"
      />
      {/* readability gradients: dark on the text side, fade at the base */}
      <div
        className="absolute inset-0"
        style={{
          background: "var(--hero-grad)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background: "var(--hero-grad-bottom)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28"
        style={{
          background: "var(--hero-grad-top)",
        }}
        aria-hidden="true"
      />

      {/* fine wave lines, bottom-left */}
      <svg
        className="pointer-events-none absolute -bottom-6 left-0 h-44 w-[34rem] max-w-none text-[var(--hero-wave)] opacity-30"
        viewBox="0 0 560 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <path d="M-20 150 C 120 60, 260 190, 420 90 S 560 40, 600 70" />
        <path d="M-20 170 C 130 85, 270 205, 430 110 S 560 65, 600 92" />
        <path d="M-20 130 C 110 40, 250 170, 410 72 S 555 20, 600 48" />
      </svg>

      {/* headline */}
      <div className="relative z-10 mx-auto max-w-content px-6 pb-4 pt-28 md:px-16 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-24 lg:pt-32">
        <div className="max-w-xl">
          <h1 className="font-editorial leading-[0.95] text-[var(--hero-ink)]">
            <span className="sr-only">Bijayalakshmi Physiotherapy Clinic — physiotherapy in Sonepur, Odisha. </span>
            <span className="block text-[19vw] md:text-[8.5rem]">Healing</span>
            <span className="flex items-center gap-6 text-[19vw] italic text-[var(--hero-accent)] md:text-[8.5rem]">
              Here
              <span
                className="mt-4 hidden h-px w-28 bg-[var(--hero-accent)] opacity-70 sm:block"
                aria-hidden="true"
              />
            </span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-[var(--hero-muted)] md:text-lg">
            {t("tagline")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#appointment"
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--hero-btn-bg)] px-7 py-3.5 text-xs font-display font-bold uppercase tracking-label text-[var(--hero-btn-ink)] transition-colors hover:bg-[var(--hero-btn-hover)]"
            >
              {t("bookAppointment")}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="/anatomy"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--hero-line)] bg-[var(--hero-chip)] px-7 py-3.5 text-xs font-display font-bold uppercase tracking-label text-[var(--hero-ink)] backdrop-blur-sm transition-colors hover:border-[var(--hero-accent)] hover:text-[var(--hero-accent)]"
            >
              {t("exploreAnatomy")}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
                <path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" />
              </svg>
            </a>
          </div>
          {/* compact {t("googleReviews")} strip — mobile/tablet only;
              desktop gets the full glass card on the desk */}
          <a
            href={CLINIC.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-fit items-center gap-3 rounded-full border border-[var(--hero-glass-border)] bg-[var(--hero-glass-bg)] py-2 pl-3 pr-4 backdrop-blur-xl lg:hidden"
            aria-label={`${CLINIC.rating} from ${CLINIC.reviewCount} {t("googleReviews")} — read them on Google`}
          >
            <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9Z"/>
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44Z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9Z"/>
            </svg>
            <span className="text-sm font-display font-bold text-[var(--hero-ink)]">{CLINIC.rating}</span>
            <span className="text-xs tracking-[0.15em] text-amber-400" aria-hidden="true">★★★★★</span>
            <span className="text-xs text-[var(--hero-muted)]">{CLINIC.reviewCount} {t("googleReviews")}</span>
            <span className="text-xs font-display font-bold text-[var(--hero-accent)]">Read →</span>
          </a>
        </div>
      </div>
      {/* doctor cutout — seated into the clinic setting, no card */}
      <div className="pointer-events-none relative z-[5] mx-auto -mb-2 mt-2 w-[min(94vw,500px)] lg:absolute lg:bottom-0 lg:right-[4%] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[min(43vw,640px,74vh)]">
        <Image
          src={CLINIC.doctorImage}
          alt={`${CLINIC.doctor}, ${CLINIC.doctorSuffix} — ${CLINIC.brand}`}
          width={981}
          height={1125}
          priority
          sizes="(max-width: 1024px) 94vw, 640px"
          className="h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* foreground consultation desk — in front of the doctor, like his
          real desk: iPad on a stand with skeleton/anatomy research, notebook, papers */}
      <div className="pointer-events-none absolute bottom-0 right-[-38%] z-[6] w-[155vw] sm:right-[-18%] sm:w-[115vw] lg:right-[-11%] lg:w-[min(63vw,1040px)]">
        <Image
          src={CLINIC.heroDesk}
          alt=""
          width={2048}
          height={793}
          priority
          sizes="(max-width: 1024px) 155vw, 1140px"
          className="h-auto w-full [filter:var(--hero-desk-filter)] [mask-image:linear-gradient(to_right,transparent,black_9%)]"
          aria-hidden="true"
        />
      </div>

      {/* floating glass chips over the desk */}
      {/* glass doctor card near the desk — 3D tilt on hover */}
      <div
        className="absolute bottom-4 left-4 right-4 z-[8] sm:right-auto sm:w-[355px] lg:bottom-[5%] lg:left-auto lg:right-[36%]"
        style={{ perspective: "900px" }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({
            x: ((e.clientY - r.top) / r.height - 0.5) * -10,
            y: ((e.clientX - r.left) / r.width - 0.5) * 12,
          });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div
          className="relative overflow-hidden rounded-3xl border border-[var(--hero-glass-border)] bg-[var(--hero-glass-bg)] p-5 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, var(--hero-glass-shine) 0%, transparent 45%)",
            }}
            aria-hidden="true"
          />
          <p className="relative text-[10px] font-display font-bold uppercase tracking-label text-[var(--hero-accent)]">
            {t("yourPhysio")}
          </p>
          <p className="relative mt-2 text-base font-display font-bold uppercase tracking-wide text-[var(--hero-ink)]">
            {CLINIC.doctor} · {CLINIC.doctorSuffix}
          </p>
          <div className="relative mt-3">
            <span className="rounded-full border border-[var(--hero-glass-border)] px-3 py-1 text-[11px] font-display font-semibold tracking-wide text-[var(--hero-accent)]">
              {CLINIC.doctorReg}
            </span>
          </div>
        </div>
      </div>

      {/* glass {t("googleReviews")} card on the desk front, right side */}
      <a
        href={CLINIC.googleReviewsUrl}
        target="_blank"
        rel="noreferrer"
        className="animate-hero-float-slow group absolute bottom-[2%] right-[3.5%] z-[8] hidden w-[295px] lg:block"
        aria-label={`${CLINIC.rating} from ${CLINIC.reviewCount} {t("googleReviews")} — read them on Google`}
      >
        <div className="relative overflow-hidden rounded-3xl border border-[var(--hero-glass-border)] bg-[var(--hero-glass-bg)] p-5 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1.5">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, var(--hero-glass-shine) 0%, transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2 text-[10px] font-display font-bold uppercase tracking-label text-[var(--hero-muted)]">
              <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9Z"/>
                <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44Z"/>
                <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9Z"/>
              </svg>
              {t("googleReviews")}
            </span>
            <span className="text-[11px] font-display font-bold text-[var(--hero-accent)] transition-transform duration-300 group-hover:translate-x-0.5">
              Read →
            </span>
          </div>
          <div className="relative mt-3 flex items-end gap-3">
            <span className="font-editorial text-5xl leading-none text-[var(--hero-ink)]">
              {CLINIC.rating}
            </span>
            <span className="pb-1">
              <span className="block text-sm tracking-[0.2em] text-amber-400" aria-hidden="true">
                ★★★★★
              </span>
              <span className="mt-1 block text-xs text-[var(--hero-muted)]">
                {CLINIC.reviewCount} {t("patientReviews")}
              </span>
            </span>
          </div>
          <div className="relative mt-4 flex items-center justify-between border-t border-[var(--hero-glass-border)] pt-3">
            <span className="flex -space-x-2" aria-hidden="true">
              {["S", "R", "P", "A"].map((initial, i) => (
                <span
                  key={initial}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--hero-glass-border)] text-[10px] font-display font-bold text-white"
                  style={{
                    background: ["#5c6e58", "#b07d4f", "#4f6f8f", "#8f5c6e"][i],
                  }}
                >
                  {initial}
                </span>
              ))}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-display font-semibold tracking-wide text-[var(--hero-muted)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--hero-accent)]" aria-hidden="true">
                <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
              Sonepur, Odisha
            </span>
          </div>
        </div>
      </a>
    </section>
  );
}
