import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-pad bg-[#F1F5F9]">
      <div className="site-container">
        <div className="mx-auto max-w-2xl rounded border border-slate-200 bg-white p-8 md:p-12">
          <p className="eyebrow">404 · Page Not Found</p>
          <h1 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
            We could not find the page you requested.
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">
            The link may have moved or been updated as part of our platform redesign. Use the links
            below to reach our core consulting, staffing, or training pages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Return home <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn-secondary">
              Explore services
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
