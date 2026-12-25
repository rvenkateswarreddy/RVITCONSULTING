import { Suspense } from "react";
import Image from "next/image";
import { ArrowUpRight, Plane } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import ContactForm from "@/app/[locale]/contact/ContactForm";
import { buildAnbPartnerUrl, FEATURED_FLIGHT_ROUTES } from "@/lib/anb-partner";

export const metadata = createPageMetadata(
  "Flight Bookings — International Flights via ANB Group Travel",
  "Book international flights online through RV IT Consulting's official travel booking partner ANB Group Travel, or contact us for corporate travel inquiries.",
  "/flight-bookings",
);

export default function FlightBookingsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#071C39] text-white">
        <div className="site-container py-16 md:py-24">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="text-sm font-semibold text-blue-300">Official Booking Partner · ANB Group Travel</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight !text-white sm:text-5xl">
                Flight Booking Services
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Search live international flights, compare transparent fares, select seats and
                baggage, and receive instant e-tickets through our partner platform{" "}
                <strong className="text-white">ANB Group Travel</strong>.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildAnbPartnerUrl("flight_bookings_hero", { campaign: "flight_bookings" })}
                  target="_blank"
                  rel="noopener sponsored"
                  className="btn-primary !py-3 !px-5 !text-sm"
                >
                  <Plane size={15} aria-hidden="true" />
                  Search &amp; Book Flights Now
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400">Quick routes:</span>
                {FEATURED_FLIGHT_ROUTES.map((route) => (
                  <a
                    key={route.subId}
                    href={buildAnbPartnerUrl(route.subId, {
                      from: route.from,
                      to: route.to,
                      campaign: "flight_bookings_routes",
                    })}
                    target="_blank"
                    rel="noopener sponsored"
                    className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors hover:border-blue-300 hover:bg-white/20"
                  >
                    {route.label}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-white/15 bg-slate-800">
                <Image
                  src="/assets/media/flight-booking-launch.jpg"
                  alt="International airport terminal and commercial aircraft"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                Corporate &amp; Group Travel Enquiries
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Need group flight bookings, corporate travel accounts, or custom travel technology?
                Leave your details below or reach our team directly at{" "}
                <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                  contact@rvit.co.in
                </a>
                .
              </p>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="border border-slate-200 bg-white p-6 md:p-8">
                <Suspense fallback={null}>
                  <ContactForm
                    defaultCategory="Other Business Requirements"
                    defaultService="Other"
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
