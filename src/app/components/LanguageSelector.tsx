"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { getLocaleMeta, localeMetaList } from "@/i18n/config";
import { useLanguage } from "./LanguageProvider";

export default function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = getLocaleMeta(language);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="notranslate relative" translate="no" data-no-translate>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Select language (current: ${current.label})`}
        data-testid={compact ? "language-selector-mobile" : "language-selector"}
        className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#071C39] transition-colors hover:border-[#1456D9] hover:text-[#1456D9]"
      >
        <Globe size={14} className="text-[#1456D9]" aria-hidden="true" />
        <span>{compact ? current.label : current.short}</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Available languages"
          className={`absolute z-50 mt-2 max-h-72 w-48 overflow-y-auto rounded border border-slate-200 bg-white py-1 shadow-lg ${
            compact ? "left-0" : "right-0"
          }`}
        >
          {localeMetaList.map((item) => {
            const selected = item.code === language;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                    selected
                      ? "bg-[#EEF4FF] font-semibold text-[#1456D9]"
                      : "text-[#172B4D] hover:bg-slate-50"
                  }`}
                >
                  <span>
                    {item.label}{" "}
                    <span className="ml-1 text-[10px] text-slate-400">({item.short})</span>
                  </span>
                  {selected && <Check size={13} className="text-[#1456D9]" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
