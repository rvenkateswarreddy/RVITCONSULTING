"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { buildAnbPartnerUrl } from "@/lib/anb-partner";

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
      aria-label="Flight Booking Services — Official Partner ANB Group Travel"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071C39]/80 p-4 backdrop-blur-xs"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-[760px] overflow-hidden rounded border border-white/15 bg-[#071C39] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close promotion"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#071C39] shadow-md transition-colors hover:bg-[#1456D9] hover:text-white"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {/* Full-bleed promotional image with editorial dark gradient overlay */}
        <div className="relative min-h-[420px] w-full sm:aspect-[16/10] sm:min-h-0">
          <Image
            src="/assets/media/flight-booking-launch.jpg"
            alt="International airport terminal and commercial aircraft"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 92vw, 760px"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071C39]/95 via-[#071C39]/75 to-[#071C39]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-10">
            <div>
              <BrandLogo inverse compact />
            </div>

            <div className="my-6 max-w-md">
              <p className="inline-block border-l-2 border-[#38BDF8] pl-3 text-xs font-semibold uppercase tracking-widest text-blue-200">
                Official Travel Partner · ANB Group Travel
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight !text-white sm:text-4xl">
                Flight Booking Services
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                Search live international flights, compare transparent fares, and receive instant
                e-tickets through our partner platform ANB Group Travel.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={buildAnbPartnerUrl("promo_popup", { campaign: "promo_popup" })}
                  target="_blank"
                  rel="noopener sponsored"
                  onClick={dismiss}
                  className="btn-primary !py-2.5 !px-5 !text-sm"
                >
                  Book Flights Now <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/flight-bookings"
                  onClick={dismiss}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-200 hover:text-white"
                >
                  Learn more <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href="mailto:contact@rvit.co.in"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white"
                >
                  <Mail size={14} aria-hidden="true" />
                  contact@rvit.co.in
                </a>
              </div>
            </div>

            <p className="text-xs text-slate-300">www.rvit.co.in</p>
          </div>
        </div>
      </div>
    </div>
  );
}
