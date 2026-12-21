import type { Metadata, Viewport } from "next";
import "./globals.css";
import { gambetta, instrument } from "./fonts";
import { practice } from "@/content/practice";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ConsultDraftProvider } from "@/components/layout/ConsultDraft";

export const metadata: Metadata = {
  metadataBase: new URL(practice.url),
  title: { default: `${practice.name} | Therapy in Asheville, NC`, template: `%s | ${practice.shortName}` },
  description: "Nine therapists, two Asheville offices and telehealth across North Carolina. Answer four short questions and we will suggest who to talk to first.",
  openGraph: { type: "website", siteName: practice.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // A fictional practice shown as a concept: kept out of search results (also sent as a header in vercel.json).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gambetta.variable} ${instrument.variable}`}>
      <body>
        <a href="#main" className="skip-link t-small">Skip to content</a>
        <ConsultDraftProvider>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </ConsultDraftProvider>
        <SmoothScroll />
      </body>
    </html>
  );
}
