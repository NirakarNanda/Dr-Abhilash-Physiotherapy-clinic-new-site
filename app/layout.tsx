import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n";
import { FAQS } from "@/content/site";
import "./globals.css";

/* Self-hosted variable fonts — build works offline / behind proxies
   (next/font/google fetches at build time and fails without network). */
const display = localFont({
  src: "./fonts/Manrope-var.woff2",
  weight: "400 800",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/Inter-var.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});

const editorial = localFont({
  src: [
    { path: "./fonts/Fraunces-var.woff2", style: "normal" },
    { path: "./fonts/Fraunces-var-italic.woff2", style: "italic" },
  ],
  weight: "400 600",
  variable: "--font-editorial",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bijayalakshmiphysiotherapy.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  verification: { google: "gQTmkQkP5t1LLsu4NfWH3kBR2HGGkJ6Nels9GvrZO1Y" },
  title:
    "Physiotherapy in Sonepur | Bijayalakshmi Clinic — Dr. Abhilash Nanda",
  description:
    "Best physiotherapy in Sonepur, Odisha — Dr. Abhilash Nanda, BPT, MPT (Orthopedic). Back pain, knee, frozen shoulder, stroke rehab. Session ₹300, home visit ₹1000. Rated 5.0 from 132 Google reviews. Call +91 80932 84536.",
  keywords: [
    "physiotherapy Sonepur",
    "physiotherapist Sonepur Odisha",
    "Bijayalakshmi Physiotherapy Clinic",
    "Dr Abhilash Nanda",
    "back pain treatment Sonepur",
    "frozen shoulder treatment",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Bijayalakshmi Physiotherapy Clinic",
    title: "Bijayalakshmi Physiotherapy Clinic, Sonepur",
    description:
      "Healing Here — physiotherapy by Dr. Abhilash Nanda, BPT, MPT (Orthopedic). Rated 5.0 from 132 Google reviews.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bijayalakshmi Physiotherapy Clinic, Sonepur",
    description:
      "Physiotherapy by Dr. Abhilash Nanda, BPT, MPT (Orthopedic), Sonepur, Odisha.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: "Bijayalakshmi Physiotherapy Clinic",
  alternateName: "Healing Here",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+91-80932-84536",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sonepur, Patabhadi, near RTO office",
    addressLocality: "Sonepur",
    addressRegion: "Odisha",
    postalCode: "767017",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 20.8418913, longitude: 83.8991438 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "16:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "12:00",
    },
  ],
  medicalSpecialty: "Physiotherapy",
  areaServed: { "@type": "City", name: "Sonepur, Odisha" },
  hasMap:
    "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8418913,83.8991438,17z",
  founder: {
    "@type": "Person",
    name: "Dr. Abhilash Nanda",
    jobTitle: "Physiotherapist, BPT, MPT (Orthopedic)",
  },
  makesOffer: [
    { "@type": "Offer", name: "Physiotherapy clinic session in Sonepur", price: "300", priceCurrency: "INR" },
    { "@type": "Offer", name: "Physiotherapy home visit in Sonepur", price: "1000", priceCurrency: "INR" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "132",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${editorial.variable}`}
    >
      <head>
        {/* Pre-paint theme: dark is the default on every first visit.
            The stored choice ('hh-theme') drives both the clinic pages
            and /anatomy through one shared ThemeProvider. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([LOCAL_BUSINESS_JSONLD, FAQ_JSONLD]),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hh-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
      </head>
      <body className="bg-coal font-body text-ivory antialiased">
        <ThemeProvider><LanguageProvider>{children}</LanguageProvider></ThemeProvider>
      </body>
    </html>
  );
}
