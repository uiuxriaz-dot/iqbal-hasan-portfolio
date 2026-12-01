import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PageMotion } from "@/components/motion/page-motion";
import { Preloader } from "@/components/layout/preloader";
import { Cursor } from "@/components/layout/cursor";
import { PageTransition } from "@/components/layout/page-transition";
import { SkipLink } from "@/components/layout/skip-link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OfflineToast } from "@/components/layout/offline-toast";

const url = "https://iqbal-hasan-portfolio-alpha.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "Iqbal Hasan (riaz.) — UI/UX & Product Designer", template: "%s — Iqbal Hasan" },
  description: "Iqbal Hasan is a UI/UX and product designer in Dhaka designing clear, accessible websites, mobile apps and SaaS products — from the first user flow to developer handoff.",
  openGraph: { type: "website", url, siteName: "Iqbal Hasan — riaz.", images: ["/img/projects/techreion.webp"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#06180f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SmoothScroll />
        <Preloader />
        <SkipLink />
        <Cursor />
        <PageTransition />
        <Navbar />
        <main id="view" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <OfflineToast />
        <PageMotion />
      </body>
    </html>
  );
}
