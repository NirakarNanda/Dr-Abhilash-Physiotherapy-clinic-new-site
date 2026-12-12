"use client";

import Image from "next/image";
import { CLINIC } from "@/content/site";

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
 * The 3D skeleton still lives at /anatomy ("Explore 3D anatomy" below).
 */
export function HeroDoctor() {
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
        priority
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
            {CLINIC.tagline}
          </p>
          <p className="mt-7 text-sm font-display font-semibold uppercase tracking-label text-[var(--hero-ink)]">
            {CLINIC.doctor} · {CLINIC.doctorSuffix}
            <span className="mt-1.5 block text-xs font-medium normal-case tracking-normal text-[var(--hero-accent)]">
              {CLINIC.doctorReg}
            </span>
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#appointment"
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--hero-btn-bg)] px-7 py-3.5 text-xs font-display font-bold uppercase tracking-label text-[var(--hero-btn-ink)] transition-colors hover:bg-[var(--hero-btn-hover)]"
            >
              Book an appointment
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
              Explore 3D anatomy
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
        </div>
      </div>
      {/* doctor cutout — seated into the setting, no card */}
      <div className="pointer-events-none relative z-[5] mx-auto -mb-2 mt-2 w-[min(94vw,500px)] lg:absolute lg:bottom-0 lg:right-[4%] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[min(43vw,640px,74vh)]">
        <Image
          src={CLINIC.doctorImage}
          alt={`${CLINIC.doctor}, ${CLINIC.doctorSuffix} — ${CLINIC.brand}`}
          width={994}
          height={1146}
          priority
          sizes="(max-width: 1024px) 94vw, 640px"
          className="h-auto w-full drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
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
    </section>
  );
}
