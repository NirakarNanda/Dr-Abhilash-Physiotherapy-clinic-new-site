"use client";

import Image from "next/image";
import { CLINIC } from "@/content/site";

/**
 * Landing hero — the doctor, not the skeleton.
 *
 * The 3D skeleton still lives at /anatomy ("Explore 3D anatomy" below).
 * The portrait here is CLINIC.doctorImage — currently the clinic photo;
 * swap it for the generated doctor portrait when it is ready (see
 * content/site.ts).
 */
export function HeroDoctor() {
  return (
    <section id="top" className="relative overflow-hidden bg-coal">
      {/* ambient backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--site-glow)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--site-vignette)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 pb-20 pt-28 md:px-16 md:pb-28 md:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* headline */}
        <div>
          <p className="flex items-center gap-3 text-[11px] font-display font-semibold uppercase tracking-label text-accent">
            <span className="inline-block h-px w-10 bg-accent/70" aria-hidden="true" />
            {CLINIC.legalName} · Sonepur, Odisha
          </p>
          <h1 className="mt-6 font-editorial leading-[0.95] text-ivory">
            <span className="block text-[19vw] md:text-[9.5rem]">Healing</span>
            <span className="block text-[19vw] italic text-accent md:text-[9.5rem]">Here</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory-muted md:text-lg">
            {CLINIC.tagline}
          </p>
          <p className="mt-6 text-sm font-display font-semibold uppercase tracking-label text-ivory">
            {CLINIC.doctor} · {CLINIC.doctorSuffix}
            <span className="mt-1 block text-xs normal-case tracking-normal text-ivory-faint">
              {CLINIC.doctorReg}
            </span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#appointment"
              className="rounded-full bg-ivory px-7 py-3.5 text-xs font-display font-bold uppercase tracking-label text-coal transition-colors hover:bg-accent"
            >
              Book an appointment
            </a>
            <a
              href="/anatomy"
              className="rounded-full border border-line/20 px-7 py-3.5 text-xs font-display font-bold uppercase tracking-label text-ivory transition-colors hover:border-accent hover:text-accent"
            >
              Explore 3D anatomy
            </a>
          </div>
        </div>

        {/* doctor portrait */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line/10 bg-coal-card">
            <Image
              src={CLINIC.doctorImage}
              alt={`${CLINIC.doctor}, ${CLINIC.doctorSuffix} — ${CLINIC.brand}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(10,11,13,0.55), transparent 55%)",
              }}
              aria-hidden="true"
            />
            <p className="absolute bottom-5 left-6 right-6 font-editorial text-lg italic text-ivory">
              “Care that treats the person, not just the pain.”
            </p>
          </div>
          {/* glass credential chip */}
          <div className="absolute -bottom-5 left-6 rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl md:left-8">
            <p className="font-editorial text-lg text-ivory">{CLINIC.doctor}</p>
            <p className="mt-0.5 text-xs text-ivory-muted">
              {CLINIC.doctorSuffix} · {CLINIC.doctorReg}
            </p>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="relative flex flex-col items-center gap-3 pb-8" aria-hidden="true">
        <p className="text-[10px] font-display uppercase tracking-label text-ivory-faint">
          Scroll to explore
        </p>
        <span className="block h-10 w-px overflow-hidden bg-line/10">
          <span className="animate-scroll-hint block h-1/4 w-px bg-accent" />
        </span>
      </div>
    </section>
  );
}
