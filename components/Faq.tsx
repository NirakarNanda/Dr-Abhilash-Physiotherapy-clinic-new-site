"use client";

import { useState } from "react";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { CLINIC, FAQS } from "@/content/site";

/** Local-search FAQ — answers the exact questions people in Sonepur ask
    Google ("physiotherapy in Sonepur", fees, timings, home visit).
    Mirrored as FAQPage structured data in app/layout.tsx. */


export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 border-t border-line/10 bg-coal">
      <div className="mx-auto max-w-content px-6 py-16 md:px-16 md:py-24">
        <SectionHeading
          eyebrow="Common questions"
          title={
            <>
              Physiotherapy in Sonepur,{" "}
              <span className="italic text-accent">answered</span>
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-line/10">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <div>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-editorial text-lg text-ivory md:text-xl">
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-accent transition-transform duration-300 ${
                      open === i ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {open === i && (
                  <p className="pb-6 text-sm leading-relaxed text-ivory-muted md:text-base">
                    {f.a}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-ivory-muted">
          Still unsure? Call{" "}
          <a href={CLINIC.phoneHref} className="font-semibold text-accent">
            {CLINIC.phoneDisplay}
          </a>{" "}
          — we are happy to guide you.
        </p>
      </div>
    </section>
  );
}
