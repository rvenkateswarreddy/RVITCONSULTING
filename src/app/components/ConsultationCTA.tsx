import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

interface ConsultationCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function ConsultationCTA({
  eyebrow = "Start a conversation",
  title = "Discuss your technology roadmap, project support, or hiring needs.",
  description = "Share your objectives with our consulting and delivery team. We respond within one business day with a focused discovery conversation.",
  primaryLabel = "Discuss your project",
  primaryHref = "/contact",
  secondaryLabel = "Explore our work",
  secondaryHref = "/portfolio",
}: ConsultationCTAProps) {
  return (
    <section className="border-t border-slate-200 bg-[#071C39] py-16 text-white md:py-20">
      <div className="site-container">
        <div className="grid-12 items-center" data-reveal>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <p className="eyebrow eyebrow--light">{eyebrow}</p>
            <h2 className="mt-4 text-2xl font-bold !text-white sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              {description}
            </p>
          </div>
          <div className="col-span-4 flex flex-col gap-3 md:col-span-8 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <Link href={primaryHref} className="btn-light">
                {primaryLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded border border-white/30 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            </div>
            <a
              href="mailto:contact@rvit.co.in"
              className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
            >
              <Mail size={15} aria-hidden="true" />
              contact@rvit.co.in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
