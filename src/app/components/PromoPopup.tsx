"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const promoSeenKey = "rvit-flight-promo-dismissed";

export default function PromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!window.sessionStorage.getItem(promoSeenKey)) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function dismiss() {
    try {
      window.sessionStorage.setItem(promoSeenKey, "1");
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Flight Booking Services — Launching January 2027"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071C39]/75 p-4 backdrop-blur-xs"
      onClick={dismiss}
    >
      <div
        className="relative grid w-full max-w-[860px] overflow-hidden rounded border border-slate-200 bg-white shadow-2xl md:grid-cols-[1.35fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close promotion"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#071C39] transition-colors hover:bg-[#071C39] hover:text-white"
        >
          <X size={17} aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-[#071C39] md:aspect-auto md:min-h-[380px]">
          <Image
            src="/assets/media/flight-booking-launch.jpg"
            alt="Modern international airport terminal and commercial aircraft at dusk"
            fill
            priority
            className="object-cover object-[80%_center]"
            sizes="(max-width: 768px) 92vw, 500px"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <BrandLogo compact />
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#1456D9]">
              Launching January 2027
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-snug text-[#071C39] sm:text-[1.75rem]">
              Flight Booking Services
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              International flight search, multi-currency fare comparison, and direct online
              reservations—engineered for global travelers and corporate travel teams.
            </p>
          </div>

          <div className="mt-8 space-y-3 border-t border-slate-200 pt-5">
            <Link
              href="/contact?service=web-development"
              onClick={dismiss}
              className="btn-primary w-full !py-2.5 !text-sm"
            >
              Request launch updates
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <Link
                href="/portfolio/anb-group-travel"
                onClick={dismiss}
                className="font-semibold text-[#1456D9] hover:underline"
              >
                View ANB Group Travel →
              </Link>
              <span>contact@rvit.co.in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
