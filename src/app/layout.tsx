import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ExperienceLayer from "./components/ExperienceLayer";
import PromoPopup from "./components/PromoPopup";
import LanguageProvider from "./components/LanguageProvider";
import {
  defaultDescription,
  siteEmail,
  siteName,
  siteUrl,
  socialImage,
} from "./seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | RV IT Consulting",
    default: "RV IT Consulting | Engineering Technology. Delivering Business Value.",
  },
  description: defaultDescription,
  applicationName: siteName,
  category: "technology consulting",
  keywords: [
    "enterprise IT consulting",
    "software engineering",
    "cloud engineering",
    "DevOps automation",
    "data engineering and analytics",
    "generative AI consulting",
    "IT staffing and recruitment",
    "dedicated engineering teams",
    "corporate technology training",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: "/" },
  icons: {
    icon: "/assets/brand/rv-it-logo-mark.png",
    apple: "/assets/brand/rv-it-logo-mark.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "RV IT Consulting | Engineering Technology. Delivering Business Value.",
    description: defaultDescription,
    url: siteUrl,
    siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: socialImage,
        width: 1748,
        height: 899,
        alt: "RV IT Consulting engineering and advisory team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RV IT Consulting | Engineering Technology. Delivering Business Value.",
    description: defaultDescription,
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/assets/brand/rv-it-logo-mark.png`,
  image: `${siteUrl}${socialImage}`,
  email: siteEmail,
  description: defaultDescription,
  areaServed: [
    "United States",
    "Canada",
    "United Kingdom",
    "Luxembourg",
    "Finland",
    "India",
    "United Arab Emirates",
    "Singapore",
  ],
  knowsAbout: [
    "Software Engineering",
    "Web Development",
    "Mobile Application Development",
    "Cloud Engineering",
    "DevOps and Automation",
    "Data Engineering and Analytics",
    "Generative AI",
    "Enterprise Applications",
    "Security and Resilience",
    "IT Staffing and Recruitment",
    "Corporate Technology Training",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify([organizationSchema, websiteSchema]),
            }}
          />
          <a
            href="#main-content"
            className="fixed left-4 top-3 z-[100] -translate-y-24 rounded bg-[#071C39] px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <ExperienceLayer />
          <PromoPopup />
        </LanguageProvider>
      </body>
    </html>
  );
}
