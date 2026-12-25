export type LanguageCode = "en" | "fr" | "de" | "fi" | "es" | "ar" | "hi";

export interface LanguageOption {
  code: LanguageCode;
  short: string;
  label: string;
  dir: "ltr" | "rtl";
}

export const languages: LanguageOption[] = [
  { code: "en", short: "EN", label: "English", dir: "ltr" },
  { code: "fr", short: "FR", label: "Français", dir: "ltr" },
  { code: "de", short: "DE", label: "Deutsch", dir: "ltr" },
  { code: "fi", short: "FI", label: "Suomi", dir: "ltr" },
  { code: "es", short: "ES", label: "Español", dir: "ltr" },
  { code: "ar", short: "AR", label: "العربية", dir: "rtl" },
  { code: "hi", short: "HI", label: "हिन्दी", dir: "ltr" },
];
