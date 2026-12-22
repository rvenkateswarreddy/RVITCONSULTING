import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
import { servicesData } from "@/data/services";

export const metadata = createPageMetadata(
  "Technology Consulting & Engineering Services",
  "Enterprise software engineering, web and mobile development, cloud, DevOps, data & AI, enterprise applications, and security services from RV IT Consulting.",
  "/services",
);

const categories = ["Engineering", "Cloud & Data", "Enterprise & Security"] as const;

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Technology Capabilities"
        title="Engineering and consulting built for enterprise reliability."
        description="From core software architecture and cloud modernization to data platforms, Generative AI, and security, we deliver practical technology capabilities."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        secondaryCta={{ label: "Explore our work", href: "/portfolio" }}
        image={{
          src: "/assets/media/services-developers.jpg",
          alt: "Software engineers collaborating on an enterprise application",
        }}
      />

      <section className="section-pad bg-white">
        <div className="site-container space-y-16">
          {categories.map((category) => {
            const items = servicesData.filter((s) => s.category === category);
            return (
              <div key={category}>
                <div className="border-b border-slate-200 pb-4">
                  <p className="eyebrow">{category}</p>
                </div>
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service, idx) => (
                    <article
                      key={service.slug}
                      data-reveal
                      data-reveal-delay={String((idx % 3) + 1)}
                      className="enterprise-card-hover flex flex-col justify-between rounded border border-slate-200 bg-[#F1F5F9] p-6"
                    >
                      <div>
                        <h2 className="text-xl font-bold text-[#071C39]">{service.title}</h2>
                        <p className="mt-2.5 text-sm leading-6 text-slate-600">
                          {service.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {service.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-bold text-[#1456D9] hover:underline"
                        >
                          Service details <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?service=${service.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#071C39] hover:text-[#1456D9]"
                        >
                          Enquire <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
