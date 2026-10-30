import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "../../design-tokens.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/components/supplement.css";
import "@/components/header.css";
import "./site-chrome.css";
import Header from "@/components/Header";
import HashNav from "@/components/HashNav";
import RouteFade from "@/components/RouteFade";
import ScrollReveal from "@/components/ScrollReveal";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { allowIndexing } from "@/lib/seo";

const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    { path: "../../public/fonts/Montserrat-300-latin.woff2", weight: "300" },
    { path: "../../public/fonts/Montserrat-400-latin.woff2", weight: "400" },
    { path: "../../public/fonts/Montserrat-500-latin.woff2", weight: "500" },
    { path: "../../public/fonts/Montserrat-600-latin.woff2", weight: "600" },
    { path: "../../public/fonts/Montserrat-700-latin.woff2", weight: "700" },
    { path: "../../public/fonts/Montserrat-800-latin.woff2", weight: "800" },
  ],
});

const ibmPlexMono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "../../public/fonts/IBMPlexMono-400-latin.woff2", weight: "400" },
    { path: "../../public/fonts/IBMPlexMono-500-latin.woff2", weight: "500" },
    { path: "../../public/fonts/IBMPlexMono-600-latin.woff2", weight: "600" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://deepedge.ai"
  ),
  title: {
    default: "DeepEdge.ai",
    template: "%s | DeepEdge.ai",
  },
  description: "DeepEdge.ai — Edge AI platform: train, deploy, evaluate and scale AI.",
  icons: { icon: "/favicon.ico" },
  robots: allowIndexing()
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${ibmPlexMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        style={{ margin: 0, fontFamily: "Montserrat, sans-serif" }}
        suppressHydrationWarning
      >
        <Header />
        <HashNav />
        <div className="de-site-body">
          <RouteFade>{children}</RouteFade>
        </div>
        <ContactSection />
        <Footer />
        <BackToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
