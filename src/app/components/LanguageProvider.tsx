"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { languages, type LanguageCode } from "@/data/translations";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
});

const storageKey = "rvit-language";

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

function setGoogTransCookie(code: LanguageCode) {
  const value = code === "en" ? "/en/en" : `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  const host = window.location.hostname;
  if (host && host !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
  }
}

function triggerGoogleCombo(code: LanguageCode): boolean {
  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!select) return false;
  select.value = code;
  select.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const pathname = usePathname();

  const applyLanguage = useCallback((code: LanguageCode, shouldReloadIfEnglish = false) => {
    const meta = languages.find((l) => l.code === code) ?? languages[0];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    setGoogTransCookie(code);

    if (code === "en") {
      if (triggerGoogleCombo("en")) return;
      if (shouldReloadIfEnglish) {
        window.location.reload();
      }
      return;
    }

    if (triggerGoogleCombo(code)) return;

    // Wait briefly if Google Translate script is still initializing
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (triggerGoogleCombo(code) || attempts >= 25) {
        window.clearInterval(timer);
      }
    }, 200);
  }, []);

  useEffect(() => {
    let initial: LanguageCode = "en";
    try {
      const saved = window.localStorage.getItem(storageKey) as LanguageCode | null;
      if (saved && languages.some((l) => l.code === saved)) {
        initial = saved;
      }
    } catch {
      // ignore storage errors
    }

    setLanguageState(initial);
    const meta = languages.find((l) => l.code === initial) ?? languages[0];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    setGoogTransCookie(initial);

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      const host = document.getElementById("google_translate_element");
      if (!host || host.childElementCount > 0) return;

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languages.map((l) => l.code).join(","),
          autoDisplay: false,
        },
        "google_translate_element",
      );

      if (initial !== "en") {
        window.setTimeout(() => triggerGoogleCombo(initial), 250);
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
  }, []);

  useEffect(() => {
    if (language !== "en") {
      const timer = window.setTimeout(() => {
        triggerGoogleCombo(language);
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, language]);

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(storageKey, code);
    } catch {
      // ignore storage errors
    }
    applyLanguage(code, code === "en");
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <div id="google_translate_element" aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
}
