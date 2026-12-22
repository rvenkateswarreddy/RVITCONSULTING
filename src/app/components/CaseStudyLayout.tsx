import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import ConsultationCTA from "./ConsultationCTA";

export default function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-12 md:py-16">
        <div className="site-container">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            All client work
          </Link>

          <div className="grid-12 mt-6 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="text-sm font-medium text-slate-500">
                {study.client} · {study.sector}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-[#071C39] sm:text-4xl lg:text-[2.75rem]">
                {study.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                {study.summary}
              </p>
              {study.liveUrl && (
                <div className="mt-6">
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2.5 !px-4 !text-sm"
                  >
                    Visit live platform <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden border border-slate-200 bg-slate-100">
                  <Image
                    src={study.heroImage}
                    alt={`${study.title} — ${study.imageType}`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-slate-500">
                  {study.imageType} — {study.statusNote}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 space-y-10 md:col-span-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Business Context</h2>
                <p className="mt-3 text-base leading-7 text-slate-700">{study.challenge}</p>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-2xl font-bold text-[#071C39]">What We Delivered</h2>
                <p className="mt-3 text-base leading-7 text-slate-700">{study.solution}</p>
                <ul className="mt-5 space-y-2.5 text-sm leading-6 text-slate-700">
                  {study.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1456D9]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Architecture</h2>
                <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 bg-white">
                  {study.architecture.map((layer) => (
                    <li key={layer} className="px-5 py-4 text-sm leading-6 text-[#172B4D]">
                      {layer}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Outcomes</h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                  {study.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#071C39]" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="col-span-4 space-y-8 border-t border-slate-200 pt-8 md:col-span-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <h3 className="text-sm font-bold text-[#071C39]">Services Provided</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {study.servicesProvided.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-sm font-bold text-[#071C39]">Technologies</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {study.technologies.join(" · ")}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-base font-bold text-[#071C39]">Planning a similar platform?</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Speak with our engineering team about web, mobile, or API delivery.
                </p>
                <Link
                  href="/contact?service=web-development"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Discuss your project <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
