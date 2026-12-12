import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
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

export const metadata: Metadata = {
  title: "Bijayalakshmi Physiotherapy Clinic (Healing Here) | Dr. Abhilash Nanda, BPT, MPT (Orthopedic), Sonepur",
  description:
    "Bijayalakshmi Physiotherapy Clinic (Healing Here) — personalized physiotherapy in Sonepur, Odisha by Dr. Abhilash Nanda, BPT, MPT (Orthopedic). Injury recovery, chronic pain management, sports rehabilitation and more.",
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
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hh-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
      </head>
      <body className="bg-coal font-body text-ivory antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
