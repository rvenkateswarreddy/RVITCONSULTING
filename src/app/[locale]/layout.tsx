import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ExperienceLayer from "@/app/components/ExperienceLayer";
import PromoPopup from "@/app/components/PromoPopup";
import LanguageProvider from "@/app/components/LanguageProvider";
import { getLocaleMeta, isValidLocale, locales } from "@/i18n/config";
import {
  defaultDescription,
  siteEmail,
  siteName,
  siteUrl,
  socialImage,
} from "@/app/seo";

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

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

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
    "Finland",
    "Luxembourg",
    "United Kingdom",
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

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const meta = getLocaleMeta(locale);

  return (
    <html lang={meta.code} dir={meta.dir} className={`${manrope.variable} ${inter.variable}`}>
      <body className="antialiased">
        <LanguageProvider initialLocale={locale}>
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
