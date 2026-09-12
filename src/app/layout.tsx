import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import "../../design-tokens.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/components/supplement.css";
import "@/components/header.css";
import "./site-chrome.css";
import Header from "@/components/Header";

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
        <div className="de-site-body">{children}</div>
        <footer className="de-site-footer">
          <div className="de-site-footer-inner">
            <span>© 2026 DeepEdge.ai, Inc.</span>
            <nav>
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/terms-conditions/">Terms &amp; Conditions</Link>
              <Link href="/cookie-policy/">Cookie Policy</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
