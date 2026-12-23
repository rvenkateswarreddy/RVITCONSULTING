import { Suspense } from "react";
import Image from "next/image";
import { createPageMetadata } from "../seo";
import ContactForm from "../contact/ContactForm";

export const metadata = createPageMetadata(
  "Flight Bookings — Launching January 2027",
  "RV IT Consulting Flight Booking Services launching January 2027. Register for launch updates and early access.",
  "/flight-bookings",
);

export default function FlightBookingsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#071C39] text-white">
        <div className="site-container py-16 md:py-24">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="text-sm font-semibold text-blue-300">Launching January 2027</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight !text-white sm:text-5xl">
                Flight Booking Services
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Our dedicated international flight booking platform is launching in January 2027—
                designed for fast route discovery, transparent fare comparison, and direct online
                reservations.
              </p>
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
                Coming Soon — Request Launch Updates
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Leave your details to be notified when RV IT Consulting Flight Booking Services goes
                live in January 2027, or reach our team directly at{" "}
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
