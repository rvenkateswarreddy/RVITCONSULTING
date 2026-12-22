import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
        context={service.category}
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
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            All services
          </Link>

          <div className="grid-12 mt-8 items-start">
            <div className="col-span-4 space-y-10 md:col-span-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Problems we help solve</h2>
                <ul className="mt-4 space-y-2.5 text-base leading-7 text-slate-700">
                  {service.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#1456D9]" aria-hidden="true" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-2xl font-bold text-[#071C39]">What we deliver</h2>
                <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                  {service.capabilities.map((cap) => (
                    <div key={cap.title} className="py-5">
                      <h3 className="text-lg font-bold text-[#071C39]">{cap.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">{cap.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Practical outcomes</h2>
                <ul className="mt-4 space-y-2.5 text-base leading-7 text-slate-700">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#071C39]" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="col-span-4 space-y-8 border-t border-slate-200 pt-8 md:col-span-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <h3 className="text-sm font-bold text-[#071C39]">Technologies</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {service.technologies.join(" · ")}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-base font-bold text-[#071C39]">Engagement options</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Available as scoped project delivery, 4-hour or 8-hour project support, or a
                  dedicated engineering team.
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Request a consultation <ArrowRight size={15} aria-hidden="true" />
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
