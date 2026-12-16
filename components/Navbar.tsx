"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV_LINKS } from "@/content/site";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useLanguage, LanguageToggle, type StringKey } from "@/lib/i18n";

const NAV_KEYS: Record<string, StringKey> = {
  Services: "navServices", Treatments: "navTreatments", About: "navAbout",
  Resilience: "navResilience", Reviews: "navReviews", "Our Videos": "navVideos",
  Visit: "navVisit", "3D Anatomy": "navAnatomy",
};

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.4 14.2A8.5 8.5 0 0 1 9.8 3.6a8.5 8.5 0 1 0 10.6 10.6Z" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  /* Over the dark hero (before scrolling, dark theme) the nav stays
     light; in light theme the hero backdrop is light too, so the theme
     tokens already read correctly there and once scrolled. */
  const onHero = !scrolled && !open && theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-coal/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:h-[72px] md:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="Bijayalakshmi Physiotherapy Clinic — home">
          <span className="relative block h-10 w-10 overflow-hidden rounded-full ring-1 ring-line/15">
            <Image
              src="/logo-emblem.png"
              alt="Bijayalakshmi Physiotherapy Clinic emblem"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <span className="leading-none">
            <span className={`block font-display text-sm font-bold tracking-wide ${onHero ? "text-[#f4f1ea]" : "text-ivory"}`}>
              BIJAYALAKSHMI
            </span>
            <span className={`mt-1 block text-[10px] font-display uppercase tracking-label ${onHero ? "text-[#b9c4b2]" : "text-ivory-faint"}`}>
              Physiotherapy Clinic
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 [text-shadow:0_1px_14px_rgb(var(--site-bg)/0.45)] lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`text-[11px] font-display font-medium uppercase tracking-label transition-colors ${
                  link.label === "3D Anatomy"
                    ? onHero
                      ? "text-[#a8b7a1] hover:text-[#f4f1ea]"
                      : "text-accent hover:text-ivory"
                    : onHero
                      ? "text-[#d8d4cb] hover:text-[#f4f1ea]"
                      : "text-ivory-muted hover:text-ivory"
                }`}
              >
                {t(NAV_KEYS[link.label] ?? "navServices")}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <LanguageToggle />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur transition-colors ${onHero ? "border-white/30 bg-black/35 text-[#f4f1ea] hover:border-white/60" : "border-line/25 bg-[rgb(var(--site-bg)/0.7)] text-ivory hover:border-line/50"}`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="#appointment"
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-display font-bold uppercase tracking-label transition-colors sm:inline-flex ${
              onHero
                ? "bg-[#f4f1ea] text-[#101613] hover:bg-[#a8b7a1]"
                : "bg-ivory text-coal hover:bg-accent"
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            {t("bookAppointment")}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${onHero ? "border-white/25 text-[#f4f1ea]" : "border-line/15 text-ivory"}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M2 2l12 12M14 2L2 14" />
              ) : (
                <path d="M2 4.5h12M2 8h12M2 11.5h12" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <nav className="border-t border-line/10 bg-coal/95 px-5 pb-6 pt-2 backdrop-blur-md lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="border-b border-line/5">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-xs font-display font-medium uppercase tracking-label text-ivory-muted"
                >
                  {t(NAV_KEYS[link.label] ?? "navServices")}
                </a>
              </li>
            ))}
            <li className="flex items-center justify-between pt-4">
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="block flex-1 rounded-full bg-ivory px-5 py-3 text-center text-[11px] font-display font-bold uppercase tracking-label text-coal"
              >
                {t("bookAppointment")}
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                className="ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line/20 text-ivory"
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
