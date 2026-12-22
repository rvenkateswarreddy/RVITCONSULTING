"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, X } from "lucide-react";

const consentKey = "rvit-cookie-preference";

export default function ExperienceLayer() {
  const [cookieOpen, setCookieOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("experience-ready");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let observer: IntersectionObserver | undefined;
    let rafId = 0;

    const revealVisibleOrPassed = () => {
      const limit = window.innerHeight * 0.95;
      for (const item of revealItems) {
        if (!item.classList.contains("is-visible")) {
          if (item.getBoundingClientRect().top < limit) {
            item.classList.add("is-visible");
            observer?.unobserve(item);
          }
        }
      }
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      revealVisibleOrPassed();

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
      );

      revealItems
        .filter((item) => !item.classList.contains("is-visible"))
        .forEach((item) => observer?.observe(item));

      const onScrollReveal = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          revealVisibleOrPassed();
        });
      };

      window.addEventListener("scroll", onScrollReveal, { passive: true });
      return () => {
        observer?.disconnect();
        window.removeEventListener("scroll", onScrollReveal);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    return () => {
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${progress}`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setCookieOpen(!window.localStorage.getItem(consentKey));
      } catch {
        setCookieOpen(false);
      }
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  function savePreference(value: "all" | "essential") {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch {
      // ignore storage restrictions
    }
    setCookieOpen(false);
  }

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      {cookieOpen && (
        <aside
          aria-label="Cookie preferences"
          className="fixed bottom-4 right-4 z-50 w-[min(calc(100vw-2rem),380px)] rounded border border-slate-200 bg-white p-5 shadow-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#071C39]">
              <Cookie size={18} className="text-[#1456D9]" aria-hidden="true" />
              <p className="text-sm font-bold">Cookie preferences</p>
            </div>
            <button
              type="button"
              onClick={() => savePreference("essential")}
              aria-label="Close cookie notice"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-[#071C39]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-600">
            We use essential storage for site preferences. Optional analytics only run when enabled.{" "}
            <Link href="/cookie-policy" className="font-semibold text-[#1456D9] underline">
              Cookie policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => savePreference("all")}
              className="rounded bg-[#1456D9] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F44B0]"
            >
              Allow analytics
            </button>
            <button
              type="button"
              onClick={() => savePreference("essential")}
              className="rounded border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#172B4D] hover:bg-slate-50"
            >
              Essential only
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
