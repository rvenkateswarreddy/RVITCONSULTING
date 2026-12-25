"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  languages,
  translations,
  type LanguageCode,
} from "@/data/translations";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
});

const storageKey = "rvit-language";

export function useLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const pathname = usePathname();
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey) as LanguageCode | null;
      if (saved && languages.some((l) => l.code === saved)) {
        setLanguageState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(storageKey, code);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const langMeta = languages.find((l) => l.code === language) ?? languages[0];
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;

    const dict = language === "en" ? null : translations[language];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;

    while ((node = walker.nextNode())) {
      const textNode = node as Text;
      const parent = textNode.parentElement;
      if (!parent) continue;
      if (
        parent.closest("script, style, code, pre, input, textarea, [data-no-translate]")
      ) {
        continue;
      }

      if (!originalTextMap.current.has(textNode)) {
        originalTextMap.current.set(textNode, textNode.nodeValue ?? "");
      }

      const original = originalTextMap.current.get(textNode) ?? "";
      const trimmed = original.trim();
      if (!trimmed) continue;

      if (language === "en") {
        if (textNode.nodeValue !== original) {
          textNode.nodeValue = original;
        }
      } else if (dict && dict[trimmed]) {
        const leading = original.match(/^\s*/)?.[0] ?? "";
        const trailing = original.match(/\s*$/)?.[0] ?? "";
        const translated = `${leading}${dict[trimmed]}${trailing}`;
        if (textNode.nodeValue !== translated) {
          textNode.nodeValue = translated;
        }
      }
    }
  }, [language, pathname]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
