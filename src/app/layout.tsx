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
import { allowIndexing, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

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
  description:
    "DeepEdge is a Physical AI platform for preparing data, labeling, training, evaluating, and deploying models on cameras and edge devices. Book a demo.",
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
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "DeepEdge",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Cloud, edge, and embedded Linux",
            url: siteUrl(),
            description:
              "DeepEdge is a Physical AI platform that enables product and enterprise teams to ship computer vision, audio, time-series, and agentic models by connecting Data, Label, Train, Evaluate, Deploy, Device Farm, and Market. Hardware-aware workflows cover NVIDIA, Intel, Ambarella, Qualcomm, and related edge silicon.",
            offers: {
              "@type": "Offer",
              url: `${siteUrl()}/pricing/`,
            },
            publisher: {
              "@type": "Organization",
              name: "DeepEdge AI",
              url: siteUrl(),
              address: {
                "@type": "PostalAddress",
                streetAddress: "6701 Koll Center Parkway Suite 250",
                addressLocality: "Pleasanton",
                addressRegion: "CA",
                postalCode: "94566",
                addressCountry: "US",
              },
            },
          }}
        />
        <Header />
        <HashNav />
        <div className="de-site-body">
          <RouteFade>{children}</RouteFade>
        </div>
        <ContactSection />
        <Footer />
        <BackToTop />
        <ScrollReveal />
        <style>{`
          .de-light,
          .de-alt,
          .de-white,
          .de-fail-outer,
          .de-fail-section,
          .de-data-hero,
          .de-cookie-page,
          .de-cookie-hero,
          .de-privacy-page,
          .de-privacy-hero,
          .de-terms-page,
          .de-terms-hero,
          .de-about,
          #deHorizontalHistory,
          .deepedge-industries,
          .deepedge-advantage,
          .pm-process,
          .de-platform-block,
          .de-platform-intro,
          .de-cta-section,
          .de-post-carousel,
          .deepedge-customer-success,
          .de-hero-slider,
          .de-hero-pin,
          .de-hero-slide {
            background-color: transparent !important;
            background-image: none !important;
          }
        `}</style>
      </body>
    </html>
  );
}
