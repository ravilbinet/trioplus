import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const SITE_URL = "https://www.trioplusautomation.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "TRIOPLUSAUTOMATION | Electrical Engineering & Industrial Automation",
    template: "%s | TRIOPLUSAUTOMATION",
  },
  description:
    "Professional electrical engineering, industrial automation, PLC & SCADA systems, electrical panels, smart buildings and solar energy solutions. Powering Industry. Automating the Future.",
  keywords: [
    "electrical engineering",
    "industrial automation",
    "PLC programming",
    "SCADA systems",
    "electrical panels",
    "motor control centers",
    "smart buildings",
    "solar energy",
    "EV charging",
    "industrial maintenance",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "TRIOPLUSAUTOMATION",
    title: "TRIOPLUSAUTOMATION — Powering Industry. Automating the Future.",
    description:
      "Electrical engineering, industrial automation, PLC & SCADA, smart energy solutions and advanced control systems.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TRIOPLUSAUTOMATION — Powering Industry. Automating the Future.",
    description:
      "Electrical engineering, industrial automation, PLC & SCADA, smart energy solutions.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  themeColor: "#05070D",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TRIOPLUSAUTOMATION",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  slogan: "Powering Industry. Automating the Future.",
  description:
    "Electrical engineering and industrial automation company providing PLC, SCADA, electrical panels, smart building and solar energy solutions.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Organized Industrial Zone, 12th Street No: 34",
    addressLocality: "Bursa",
    addressCountry: "TR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+90-224-000-00-00",
    contactType: "customer service",
    availableLanguage: ["English", "Turkish"],
  },
  sameAs: [
    "https://www.linkedin.com/company/trioplusautomation",
    "https://www.instagram.com/trioplusautomation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
