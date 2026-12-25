import type { Metadata } from "next";
import { defaultLocale, locales, localizePath, type Locale } from "@/i18n/config";

export const siteUrl = "https://www.rvit.co.in";
export const siteName = "RV IT Consulting";
export const siteEmail = "contact@rvit.co.in";
export const defaultDescription =
  "RV IT Consulting designs, builds, and supports digital platforms while connecting organizations with specialized technology talent.";
export const socialImage = "/assets/brand/consulting-team-hero.png";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  image: string = socialImage,
  locale: Locale = defaultLocale,
): Metadata {
  const cleanPath = path === "/" ? "/" : path.replace(/\/$/, "");
  const canonicalPath = localizePath(cleanPath, locale);

  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = localizePath(cleanPath, loc);
  }
  languages["x-default"] = localizePath(cleanPath, defaultLocale);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url: canonicalPath,
      siteName,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1748,
          height: 899,
          alt: `${title} — ${siteName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [image],
    },
  };
}
