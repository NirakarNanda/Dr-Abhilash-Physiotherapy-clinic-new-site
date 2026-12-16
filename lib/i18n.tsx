"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "or";

/** UI strings in English and Odia. Patient reviews stay verbatim in the
    language they were written; clinic facts stay in content/site.ts. */
export const STRINGS = {
  en: {
    navServices: "Services",
    navTreatments: "Treatments",
    navAbout: "About",
    navResilience: "Resilience",
    navReviews: "Reviews",
    navVideos: "Our Videos",
    navVisit: "Visit",
    navAnatomy: "3D Anatomy",
    bookAppointment: "Book an appointment",
    exploreAnatomy: "Explore 3D anatomy",
    tagline:
      "Personalized treatments for injury recovery, chronic pain management, and enhanced physical performance.",
    yourPhysio: "Your physiotherapist",
    googleReviews: "Google reviews",
    patientReviews: "patient reviews",
    read: "Read",
    makeAppointment: "Make an appointment",
    consultTitleA: "Consult with your",
    consultTitleB: "physiotherapist",
    consultBody:
      "Call for an appointment, get your date & serial, and start treatment the same day. Your recovery begins with one conversation.",
    whatsappUs: "WhatsApp us",
    visitClinic: "Visit the clinic",
    formTitleA: "Request your",
    formTitleB: "visit",
    formIntro:
      "Share a few details and pick a day that suits you — we will reply on WhatsApp with your confirmed date and serial number.",
    yourName: "Your name *",
    namePlaceholder: "e.g. Ramesh Sahu",
    mobile: "Mobile number *",
    mobilePlaceholder: "10-digit mobile number",
    preferredDate: "Preferred date *",
    hoursNote: "Mon–Sat · Morning 8–12, Evening 4–8 · Sunday morning only",
    concern: "What is troubling you? (optional)",
    chooseConcern: "Choose a concern",
    anythingElse: "Anything we should know? (optional)",
    messagePlaceholder: "A line or two about your pain or injury is plenty.",
    privacyNote:
      "Keep it brief — detailed medical history is best shared in person at the clinic.",
    whatsappInfo:
      "Tapping the button opens WhatsApp with your request ready to send — just press send there. Your slot is booked only once the clinic replies confirming it.",
    sendRequest: "Send request on WhatsApp",
    errName: "Please add your name so we know who is coming.",
    errMobile: "Please enter a valid 10-digit mobile number.",
    errDate: "Please pick the day you would like to visit.",
    address: "Address",
    getDirections: "Get directions",
    easyReach:
      "Easy to reach from anywhere in Sonepur — look for us near the RTO office at Patabhadi.",
    clinicHours: "Clinic hours",
    morningSession: "Morning session",
    eveningSession: "Evening session",
    monToSun: "Monday to Sunday",
    monToSat: "Monday to Saturday",
    clinicSession: "Clinic session",
    homeVisit: "Home visit",
    walkIn:
      "Walk-ins are welcome, but calling ahead gets you a date & serial — no waiting-room queue. Sunday evenings the clinic stays closed.",
    bookWhatsApp: "Book on WhatsApp",
    explore: "Explore",
    contact: "Contact",
    rights: "All rights reserved.",
    license:
      "MIT License · Developed & maintained by Nirakar Nanda",
  },
  or: {
    navServices: "ସେବା",
    navTreatments: "ଚିକିତ୍ସା",
    navAbout: "ଆମ ବିଷୟରେ",
    navResilience: "ସଂଘର୍ଷ କାହାଣୀ",
    navReviews: "ମତାମତ",
    navVideos: "ଆମ ଭିଡିଓ",
    navVisit: "ଆସନ୍ତୁ",
    navAnatomy: "3D ଶରୀର ଗଠନ",
    bookAppointment: "ଆପଏଣ୍ଟମେଣ୍ଟ ନିଅନ୍ତୁ",
    exploreAnatomy: "3D ଶରୀର ଗଠନ ଦେଖନ୍ତୁ",
    tagline:
      "ଆଘାତରୁ ସୁସ୍ଥ ହେବା, ଦୀର୍ଘଦିନର ଯନ୍ତ୍ରଣା ନିୟନ୍ତ୍ରଣ ଏବଂ ଶାରୀରିକ ସାମର୍ଥ୍ୟ ବଢ଼ାଇବା ପାଇଁ ବ୍ୟକ୍ତିଗତ ଚିକିତ୍ସା।",
    yourPhysio: "ଆପଣଙ୍କ ଫିଜିଓଥେରାପିଷ୍ଟ",
    googleReviews: "Google ମତାମତ",
    patientReviews: "ରୋଗୀଙ୍କ ମତାମତ",
    read: "ପଢ଼ନ୍ତୁ",
    makeAppointment: "ଆପଏଣ୍ଟମେଣ୍ଟ ନିଅନ୍ତୁ",
    consultTitleA: "ଆପଣଙ୍କ",
    consultTitleB: "ଫିଜିଓଥେରାପିଷ୍ଟଙ୍କ",
    consultBody:
      "ଆପଏଣ୍ଟମେଣ୍ଟ ପାଇଁ କଲ୍ କରନ୍ତୁ, ତାରିଖ ଓ ସିରିଆଲ୍ ନମ୍ବର ପାଆନ୍ତୁ, ଏବଂ ସେହି ଦିନଠାରୁ ଚିକିତ୍ସା ଆରମ୍ଭ କରନ୍ତୁ। ଗୋଟିଏ କଥାବାର୍ତ୍ତାରୁ ଆପଣଙ୍କ ସୁସ୍ଥତା ଆରମ୍ଭ।",
    whatsappUs: "WhatsApp କରନ୍ତୁ",
    visitClinic: "କ୍ଲିନିକ୍ ଆସନ୍ତୁ",
    formTitleA: "ଆପଣଙ୍କ",
    formTitleB: "ସାକ୍ଷାତ ପାଇଁ ଅନୁରୋଧ",
    formIntro:
      "କିଛି ତଥ୍ୟ ଦିଅନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ସୁବିଧା ଅନୁଯାୟୀ ଦିନ ବାଛନ୍ତୁ — ଆମେ WhatsApp ରେ ଆପଣଙ୍କ ତାରିଖ ଓ ସିରିଆଲ୍ ନମ୍ବର ନିଶ୍ଚିତ କରି ଜଣାଇବୁ।",
    yourName: "ଆପଣଙ୍କ ନାମ *",
    namePlaceholder: "ଯେପରି: ରମେଶ ସାହୁ",
    mobile: "ମୋବାଇଲ୍ ନମ୍ବର *",
    mobilePlaceholder: "10 ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର",
    preferredDate: "ପସନ୍ଦର ତାରିଖ *",
    hoursNote: "ସୋମ–ଶନି · ସକାଳ 8–12, ସନ୍ଧ୍ୟା 4–8 · ରବିବାର କେବଳ ସକାଳ",
    concern: "ଆପଣଙ୍କୁ କ’ଣ ଅସୁବିଧା? (ଇଚ୍ଛାଧୀନ)",
    chooseConcern: "ଅସୁବିଧା ବାଛନ୍ତୁ",
    anythingElse: "ଆମେ ଜାଣିବା ଉଚିତ କିଛି ଅଛି କି? (ଇଚ୍ଛାଧୀନ)",
    messagePlaceholder: "ଆପଣଙ୍କ ଯନ୍ତ୍ରଣା ବା ଆଘାତ ବିଷୟରେ ଦୁଇ ଧାଡ଼ି ଯଥେଷ୍ଟ।",
    privacyNote:
      "ସଂକ୍ଷେପରେ ଲେଖନ୍ତୁ — ବିସ୍ତୃତ ଚିକିତ୍ସା ତଥ୍ୟ କ୍ଲିନିକ୍‌ରେ ସାମ୍ନାସାମ୍ନି କହିବା ଭଲ।",
    whatsappInfo:
      "ବଟନ୍ ଦବାଇଲେ WhatsApp ରେ ଆପଣଙ୍କ ଅନୁରୋଧ ପଠାଇବା ପାଇଁ ପ୍ରସ୍ତୁତ ହେବ — ସେଠାରେ କେବଳ send ଦବାନ୍ତୁ। କ୍ଲିନିକ୍ ଉତ୍ତର ଦେଇ ନିଶ୍ଚିତ କଲେ ହିଁ ଆପଣଙ୍କ ସ୍ଲଟ୍ ବୁକ୍ ହେବ।",
    sendRequest: "WhatsApp ରେ ଅନୁରୋଧ ପଠାନ୍ତୁ",
    errName: "ଦୟାକରି ଆପଣଙ୍କ ନାମ ଦିଅନ୍ତୁ।",
    errMobile: "ଦୟାକରି ସଠିକ୍ 10 ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।",
    errDate: "ଦୟାକରି ଆସିବାକୁ ଚାହୁଁଥିବା ଦିନ ବାଛନ୍ତୁ।",
    address: "ଠିକଣା",
    getDirections: "ରାସ୍ତା ଦେଖନ୍ତୁ",
    easyReach:
      "ସୋନପୁରର ଯେକୌଣସି ସ୍ଥାନରୁ ସହଜରେ ପହଞ୍ଚି ପାରିବେ — ପାଟାଭାଡ଼ିରେ RTO ଅଫିସ୍ ନିକଟରେ ଆମକୁ ଖୋଜନ୍ତୁ।",
    clinicHours: "କ୍ଲିନିକ୍ ସମୟ",
    morningSession: "ସକାଳ ସେସନ୍",
    eveningSession: "ସନ୍ଧ୍ୟା ସେସନ୍",
    monToSun: "ସୋମବାରରୁ ରବିବାର",
    monToSat: "ସୋମବାରରୁ ଶନିବାର",
    clinicSession: "କ୍ଲିନିକ୍ ସେସନ୍",
    homeVisit: "ଘରକୁ ଆସି ଚିକିତ୍ସା",
    walkIn:
      "ସିଧା ଆସିଲେ ମଧ୍ୟ ଚିକିତ୍ସା ମିଳିବ, କିନ୍ତୁ ଆଗରୁ କଲ୍ କଲେ ତାରିଖ ଓ ସିରିଆଲ୍ ମିଳିବ — ଅପେକ୍ଷା କରିବାକୁ ପଡ଼ିବ ନାହିଁ। ରବିବାର ସନ୍ଧ୍ୟାରେ କ୍ଲିନିକ୍ ବନ୍ଦ ରହେ।",
    bookWhatsApp: "WhatsApp ରେ ବୁକ୍ କରନ୍ତୁ",
    explore: "ଦେଖନ୍ତୁ",
    contact: "ଯୋଗାଯୋଗ",
    rights: "ସମସ୍ତ ଅଧିକାର ସଂରକ୍ଷିତ।",
    license: "MIT License · Developed & maintained by Nirakar Nanda",
  },
} as const;

export type StringKey = keyof (typeof STRINGS)["en"];

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: StringKey) => string;
}>({ lang: "en", setLang: () => {}, t: (k) => STRINGS.en[k] });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hh-lang");
      if (saved === "or" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("hh-lang", l);
    } catch {}
    document.documentElement.lang = l === "or" ? "or" : "en";
  };

  const t = (k: StringKey) => STRINGS[lang][k] ?? STRINGS.en[k];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className={`flex items-center overflow-hidden rounded-full border border-line/20 text-[11px] font-display font-bold ${className}`}
      role="group"
      aria-label="Language / ଭାଷା"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2.5 py-1.5 transition-colors ${
          lang === "en" ? "bg-accent text-coal" : "text-ivory-muted hover:text-ivory"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("or")}
        aria-pressed={lang === "or"}
        className={`px-2.5 py-1.5 transition-colors ${
          lang === "or" ? "bg-accent text-coal" : "text-ivory-muted hover:text-ivory"
        }`}
      >
        ଓଡ଼ିଆ
      </button>
    </div>
  );
}
