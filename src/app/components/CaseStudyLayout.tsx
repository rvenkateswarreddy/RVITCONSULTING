import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import ConsultationCTA from "./ConsultationCTA";

export default function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-12 md:py-16">
        <div className="site-container">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="grid-12 mt-6 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <p className="eyebrow">{study.sector}</p>
              <h1 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl lg:text-5xl">
                {study.title}
              </h1>
              <p className="mt-2 text-sm font-semibold text-slate-500">
                Client: {study.client}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                {study.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="inline-block rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                  {study.statusNote}
                </p>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#1456D9] bg-white px-3 py-1.5 text-xs font-bold text-[#1456D9] hover:bg-[#EEF4FF]"
                  >
                    Visit live site <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <Image
                    src={study.heroImage}
                    alt={`${study.title} — ${study.imageType}`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500">
                  Visual type: {study.imageType}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12">
            <div className="col-span-4 space-y-10 md:col-span-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Business Challenge</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{study.challenge}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Engagement Scope</h2>
                <ul className="mt-4 space-y-2.5">
                  {study.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-[#1456D9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Engineering Solution</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{study.solution}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Architecture Overview</h2>
                <div className="mt-4 grid gap-3">
                  {study.architecture.map((layer, index) => (
                    <div
                      key={layer}
                      className="flex items-start gap-3 rounded border border-slate-200 bg-[#F1F5F9] p-4"
                    >
                      <Layers
                        size={18}
                        className="mt-0.5 shrink-0 text-[#1456D9]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Layer 0{index + 1}
                        </span>
                        <p className="mt-0.5 text-sm font-medium text-[#172B4D]">{layer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Verified Outcomes</h2>
                <ul className="mt-4 space-y-2.5">
                  {study.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="col-span-4 space-y-6 md:col-span-8 lg:col-span-4">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#071C39]">
                  Services Delivered
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {study.servicesProvided.map((svc) => (
                    <li key={svc} className="border-b border-slate-200 pb-2 last:border-b-0 last:pb-0">
                      {svc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#071C39]">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#172B4D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded border border-slate-200 bg-[#071C39] p-6 text-white">
                <h3 className="text-lg font-bold !text-white">Planning a similar platform?</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Discuss your web, mobile, or enterprise integration requirements with our engineering team.
                </p>
                <Link href="/contact?service=web-development" className="btn-light mt-5 w-full">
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
