import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai_Looped, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { RootProviders } from "@/components/layout/root-providers";
import { NavBar } from "@/components/layout/nav-bar";
import { CookieConsent } from "@/components/cookie-consent";
import { Footer } from "@/components/layout/footer";

const thai = IBM_Plex_Sans_Thai_Looped({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-thai"
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-display"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leafbox.tech"),
  title: "LeafBox Technologies | Christmas Cloud Intelligence",
  description:
    "LeafBox Technologies orchestrates holiday-ready cloud intelligence, UX systems, and AI copilots for enterprise marketing teams.",
  openGraph: {
    url: "https://leafbox.tech",
    type: "website",
    title: "LeafBox Technologies | Christmas Cloud Intelligence",
    description:
      "Seasonal-ready observability, copilots, and experience design for enterprise marketing teams.",
    images: [
      {
        url: "/images/og-card.svg",
        width: 1200,
        height: 630,
        alt: "LeafBox Christmas Experience"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@leafboxtech",
    title: "LeafBox Technologies",
    description: "Holiday-ready marketing cloud intelligence.",
    images: ["/images/og-card.svg"]
  },
  alternates: {
    canonical: "https://leafbox.tech"
  }
};

export const viewport: Viewport = {
  themeColor: "#0f172a"
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${thai.variable} ${grotesk.variable} font-body antialiased`}>
        <Script id="analytics-init" strategy="afterInteractive">
          {`window.leafboxAnalytics = window.leafboxAnalytics || [];`}
        </Script>
        <RootProviders>
          <a href="#main" className="focus-ring sr-only focus:not-sr-only">
            ข้ามไปเนื้อหา / Skip to content
          </a>
          <div className="snow-layer fixed inset-0 -z-10 animate-snowfall opacity-40" aria-hidden="true" />
          <div className="container mx-auto max-w-6xl py-6">
            <NavBar />
            <main id="main" className="mt-8 space-y-12">
              {children}
              <CookieConsent />
            </main>
            <Footer />
          </div>
        </RootProviders>
      </body>
    </html>
  );
}
