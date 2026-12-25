"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  defaultLocale,
  getLocaleMeta,
  locales,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from "@/i18n/config";

interface LanguageContextValue {
  language: Locale;
  setLanguage: (code: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: defaultLocale,
  setLanguage: () => {},
});

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

export function useLanguage() {
  return useContext(LanguageContext);
}

function setGoogTransCookie(code: Locale) {
  const host = window.location.hostname;
  const isDomain = host && host !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(host);

  if (code === "en") {
    document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
    document.cookie = "googtrans=/en/en; path=/; SameSite=Lax";
    if (isDomain) {
      document.cookie = `googtrans=; path=/; domain=.${host}; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
      document.cookie = `googtrans=/en/en; path=/; domain=.${host}; SameSite=Lax`;
    }
    return;
  }

  const value = `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (isDomain) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
  }
}

function triggerGoogleCombo(code: Locale): boolean {
  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!select) return false;
  if (select.value !== code) {
    select.value = code;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  return true;
}

export default function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<Locale>(initialLocale);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setLanguageState(initialLocale);
  }, [initialLocale]);

  const applyTranslation = useCallback((code: Locale) => {
    const meta = getLocaleMeta(code);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    setGoogTransCookie(code);

    if (triggerGoogleCombo(code)) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (triggerGoogleCombo(code) || attempts >= 25) {
        window.clearInterval(timer);
      }
    }, 200);
  }, []);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      const host = document.getElementById("google_translate_element");
      if (!host || host.childElementCount > 0) return;

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: locales.join(","),
          autoDisplay: false,
        },
        "google_translate_element",
      );

      if (initialLocale !== "en") {
        window.setTimeout(() => triggerGoogleCombo(initialLocale), 250);
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, [initialLocale]);

  useEffect(() => {
    applyTranslation(language);
  }, [pathname, language, applyTranslation]);

  const setLanguage = (code: Locale) => {
    const previous = language;
    setLanguageState(code);
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; SameSite=Lax`;
    const baseRoute = stripLocalePrefix(pathname || "/");
    const targetUrl = localizePath(baseRoute, code);

    if (code === "en" && previous !== "en") {
      setGoogTransCookie("en");
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      window.location.assign(targetUrl);
      return;
    }

    applyTranslation(code);
    router.push(targetUrl);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <div id="google_translate_element" aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
}
