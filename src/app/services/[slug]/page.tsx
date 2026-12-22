import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { getServiceBySlug, servicesData } from "@/data/services";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createPageMetadata(service.title, service.summary, `/services/${service.slug}`);
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.summary}
        primaryCta={{
          label: `Discuss ${service.title.toLowerCase()}`,
          href: `/contact?service=${service.slug}`,
        }}
        secondaryCta={{ label: "All services", href: "/services" }}
        image={{ src: service.heroImage, alt: service.title }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to services overview
          </Link>

          <div className="grid-12 mt-8 items-start">
            <div className="col-span-4 space-y-10 md:col-span-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Challenges We Address</h2>
                <ul className="mt-4 space-y-3">
                  {service.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-[#1456D9]"
                        aria-hidden="true"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Core Capabilities</h2>
                <div className="mt-4 grid gap-4">
                  {service.capabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded border border-slate-200 bg-[#F1F5F9] p-5"
                    >
                      <h3 className="text-lg font-bold text-[#071C39]">{cap.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Expected Outcomes</h2>
                <ul className="mt-4 space-y-2.5">
                  {service.outcomes.map((outcome) => (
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
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                  Technologies &amp; Tooling
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#172B4D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded border border-slate-200 bg-[#071C39] p-6 text-white">
                <h3 className="text-lg font-bold !text-white">Need dedicated support?</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Explore 4-hour, 8-hour, or dedicated team engagement options tailored to{" "}
                  {service.title.toLowerCase()}.
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="btn-light mt-5 w-full"
                >
                  Request consultation <ArrowRight size={15} aria-hidden="true" />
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
