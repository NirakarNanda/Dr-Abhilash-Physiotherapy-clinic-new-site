"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC, SERVICES } from "@/content/site";
import { useLanguage } from "@/lib/i18n";

const CONCERNS = [
  "Back / neck pain",
  "Shoulder pain or frozen shoulder",
  "Knee pain",
  "Sports injury",
  "Post-surgery rehabilitation",
  "Stroke / neurological recovery",
  "Child physiotherapy",
  "Home visit",
  "Something else",
];

const inputCls =
  "w-full rounded-xl border border-line/15 bg-coal-card px-4 py-3.5 text-left text-sm text-ivory placeholder:text-ivory-faint outline-none transition-colors focus:border-accent";
const labelCls =
  "mb-2 block text-left text-xs font-display font-semibold uppercase tracking-label text-ivory";

function BookingForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [date, setDate] = useState("");
  const [concern, setConcern] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError(t("errName"));
    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\s/g, "")))
      return setError(t("errMobile"));
    if (!date) return setError(t("errDate"));
    setError("");
    const niceDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const lines = [
      "Hello Bijayalakshmi Physiotherapy Clinic, I would like to request an appointment.",
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.replace(/\s/g, "")}`,
      `Preferred date: ${niceDate}`,
    ];
    if (concern) lines.push(`Concern: ${concern}`);
    if (message.trim()) lines.push(`Note: ${message.trim()}`);
    lines.push("", "Please confirm my date and serial number. Thank you!");
    window.open(
      `${CLINIC.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="mx-auto mt-14 max-w-3xl rounded-2xl border border-line/10 bg-coal-soft/60 p-6 text-left md:p-10"
    >
      <h3 className="font-editorial text-3xl text-ivory">
        {t("formTitleA")} <span className="italic text-accent">{t("formTitleB")}</span>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ivory-muted">
{t("formIntro")}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>{t("yourName")}</label>
          <input id="bk-name" className={inputCls} placeholder={t("namePlaceholder")}
            value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="bk-mobile" className={labelCls}>{t("mobile")}</label>
          <input id="bk-mobile" className={inputCls} placeholder={t("mobilePlaceholder")}
            inputMode="numeric" maxLength={10} value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/[^\d]/g, ""))}
            autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="bk-date" className={labelCls}>{t("preferredDate")}</label>
          <input id="bk-date" type="date" min={today} className={inputCls}
            value={date} onChange={(e) => setDate(e.target.value)} />
          <p className="mt-2 text-xs text-ivory-faint">
            {t("hoursNote")}
          </p>
        </div>
        <div>
          <label htmlFor="bk-concern" className={labelCls}>{t("concern")}</label>
          <select id="bk-concern" className={inputCls} value={concern}
            onChange={(e) => setConcern(e.target.value)}>
            <option value="">{t("chooseConcern")}</option>
            {CONCERNS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            {SERVICES.map((s) => (
              <option key={s.name} value={s.name}>{s.name} — {s.fee}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className={labelCls}>{t("anythingElse")}</label>
          <textarea id="bk-message" rows={4} className={inputCls}
            placeholder={t("messagePlaceholder")}
            value={message} onChange={(e) => setMessage(e.target.value)} />
          <p className="mt-2 text-xs text-ivory-faint">
            {t("privacyNote")}
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-3 rounded-xl border border-accent/25 bg-accent/10 p-4 text-sm leading-relaxed text-ivory-muted">
        <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent text-[11px] font-bold text-accent">i</span>
        <p>
{t("whatsappInfo")}
        </p>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-400">{error}</p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-[#25D366] px-8 py-4 text-sm font-display font-bold uppercase tracking-label text-[#0b2e1a] transition-colors hover:bg-[#1eb856]"
      >
        {t("sendRequest")}
      </button>
    </form>
  );
}

export function AppointmentCTA() {
  const { t } = useLanguage();
  return (
    <section id="appointment" className="relative scroll-mt-20 overflow-hidden bg-coal">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 100%, rgba(168,183,161,0.12), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-content px-6 py-16 text-center md:px-16 md:py-24">
        <Reveal>
          <p className="text-[11px] font-display font-semibold uppercase tracking-label text-accent">
            {t("makeAppointment")}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-6 max-w-3xl font-editorial text-4xl leading-[1.05] text-ivory md:text-7xl">
            {t("consultTitleA")} <span className="italic text-accent">{t("consultTitleB")}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory-muted">
{t("consultBody")}
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CLINIC.phoneHref}
              className="flex items-center gap-3 rounded-full bg-ivory px-8 py-4 text-sm font-display font-bold uppercase tracking-label text-coal transition-colors hover:bg-accent"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />
              </svg>
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/918093284536?text=${encodeURIComponent(
                "Hello Bijayalakshmi Physiotherapy Clinic, I would like to book an appointment."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-sm font-display font-bold uppercase tracking-label text-[#0b2e1a] transition-colors hover:bg-[#1eb856]"
            >
              {t("whatsappUs")}
            </a>
            <a
              href="#visit"
              className="rounded-full border border-line/20 px-8 py-4 text-sm font-display font-bold uppercase tracking-label text-ivory transition-colors hover:border-accent hover:text-accent"
            >
              {t("visitClinic")}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <BookingForm />
        </Reveal>
        <Reveal delay={0.36}>
          <p className="mt-8 text-xs uppercase tracking-label text-ivory-faint">
            {CLINIC.hours.map((h) => `${h.days} · ${h.time}`).join("  ·  ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
