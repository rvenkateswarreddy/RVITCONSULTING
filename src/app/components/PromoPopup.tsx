"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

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
      aria-label="RV IT Consulting Flight Booking Services — Launching January 2027"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071C39]/75 p-4 backdrop-blur-xs"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-[540px] overflow-hidden rounded bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close promotion"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#071C39] shadow-md transition-colors hover:bg-[#071C39] hover:text-white"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="relative aspect-[9/10] w-full bg-[#071C39]">
          <Image
            src="/assets/media/flight-booking-launch-promo.jpg"
            alt="RV IT Consulting Flight Booking Services — Launching January 2027. Contact contact@rvit.co.in or visit www.rvit.co.in"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 640px) 92vw, 540px"
          />
        </div>
      </div>
    </div>
  );
}
