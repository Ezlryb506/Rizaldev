import React, { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

import { ThemeProvider } from "@/components/theme-provider";
import type { SupportedLanguage } from "@/contexts/LanguageContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AccentColorProvider } from "@/contexts/AccentColorContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorField from "@/components/CursorField";
import GridPulses from "@/components/GridPulses";
import { Toaster } from "@/components/ui/sonner";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Arizal Winangun — Full-Stack Developer & Systems Engineer",
    template: "%s | Arizal Winangun",
  },
  description:
    "Portofolio Arizal Winangun, Full-Stack Developer (Next.js, TypeScript, PHP/CI3, YOLO, IoT) & AI Coding Automation dengan pengalaman sistem di PT Denso.",
  keywords: [
    "Arizal Winangun",
    "Full-Stack Developer Indonesia",
    "Jasa Pembuatan Website Next.js",
    "Systems Engineer",
    "PT Denso Manufacturing Indonesia",
    "Universitas Bani Saleh",
    "Next.js",
    "TypeScript",
    "CodeIgniter 3",
    "Java",
    "Python",
    "C++",
    "YOLO",
    "IoT",
    "Antigravity",
    "Web Developer Indonesia",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/?lang=en",
      id: "/?lang=id",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Arizal Winangun",
    title: "Arizal Winangun — Full-Stack Developer & Systems Engineer",
    description:
      "Full-Stack Developer & Systems Engineer: Next.js, TypeScript, PHP/CodeIgniter 3, Computer Vision (YOLO), IoT, dan AI coding automation (Antigravity).",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Arizal Winangun — Full-Stack Developer & Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arizal Winangun — Full-Stack Developer & Systems Engineer",
    description:
      "Sistem web enterprise, Computer Vision & IoT, serta otomasi coding AI berbasis Antigravity.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0E11" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const headerLang = headerStore.get("x-lang") as SupportedLanguage | undefined;
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("lang")?.value as SupportedLanguage | undefined;
  const resolved = headerLang || cookieLang;
  const initialLanguage: SupportedLanguage =
    resolved === "id" || resolved === "en" ? resolved : "en";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arizal Winangun",
    jobTitle: "Full-Stack Developer & Systems Engineer",
    url: SITE_URL,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Bani Saleh",
    },
    knowsLanguage: ["id", "en"],
    sameAs: [
      "https://github.com/Ezlryb506",
      "https://www.linkedin.com/in/arizal-winangun-319a67386/",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "PHP",
      "CodeIgniter 3",
      "Java",
      "Python",
      "C++",
      "PostgreSQL",
      "MySQL",
      "YOLO",
      "Computer Vision",
      "IoT",
      "Networking",
      "Antigravity",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Arizal Winangun Portfolio",
    url: SITE_URL,
  };

  return (
    <html lang={initialLanguage} suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <a href="#main-content" className="visually-hidden skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AccentColorProvider>
            <LanguageProvider initialLanguage={initialLanguage}>
              <GridPulses />
              <Header />
              <ViewTransition
                default="none"
                update={{
                  "nav-forward": "vt-nav-forward",
                  "nav-back": "vt-nav-back",
                  "nav-route": "vt-page-fade",
                  default: "none",
                }}
              >
                <main id="main-content" tabIndex={-1} className="page-with-sticky-header relative z-10 min-h-screen">
                  {children}
                </main>
              </ViewTransition>
              <div className="relative z-10">
                <Footer />
              </div>
              <CursorField />
              <Toaster />
            </LanguageProvider>
          </AccentColorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
