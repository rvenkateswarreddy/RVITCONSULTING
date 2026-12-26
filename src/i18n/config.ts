export const locales = [
  "en",
  "fr",
  "de",
  "fi",
  "es",
  "ru",
  "it",
  "pt",
  "nl",
  "pl",
  "sv",
  "da",
  "el",
  "ar",
] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export interface LocaleMeta {
  code: Locale;
  short: string;
  label: string;
  dir: "ltr" | "rtl";
}

export const localeMetaList: LocaleMeta[] = [
  { code: "en", short: "EN", label: "English", dir: "ltr" },
  { code: "fr", short: "FR", label: "Français", dir: "ltr" },
  { code: "de", short: "DE", label: "Deutsch", dir: "ltr" },
  { code: "fi", short: "FI", label: "Suomi", dir: "ltr" },
  { code: "es", short: "ES", label: "Español", dir: "ltr" },
  { code: "ru", short: "RU", label: "Русский", dir: "ltr" },
  { code: "it", short: "IT", label: "Italiano", dir: "ltr" },
  { code: "pt", short: "PT", label: "Português", dir: "ltr" },
  { code: "nl", short: "NL", label: "Nederlands", dir: "ltr" },
  { code: "pl", short: "PL", label: "Polski", dir: "ltr" },
  { code: "sv", short: "SV", label: "Svenska", dir: "ltr" },
  { code: "da", short: "DA", label: "Dansk", dir: "ltr" },
  { code: "el", short: "EL", label: "Ελληνικά", dir: "ltr" },
  { code: "ar", short: "AR", label: "العربية", dir: "rtl" },
];

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getLocaleMeta(locale: string): LocaleMeta {
  return localeMetaList.find((l) => l.code === locale) ?? localeMetaList[0];
}

export function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}

export function localizePath(pathname: string, locale: Locale): string {
  if (!pathname.startsWith("/")) return pathname;
  const clean = stripLocalePrefix(pathname);
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}
