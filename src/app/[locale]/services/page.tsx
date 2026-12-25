import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { servicesData } from "@/data/services";

export const metadata = createPageMetadata(
  "Technology Consulting & Engineering Services",
  "Software engineering, web and mobile development, cloud, DevOps, data & AI, enterprise applications, and security services from RV IT Consulting.",
  "/services",
);

const categories = ["Engineering", "Cloud & Data", "Enterprise & Security"] as const;

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        title="Software engineering, cloud, and platform services."
        description="We work alongside your internal teams to design, build, modernize, and support business-critical applications and data infrastructure."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        secondaryCta={{ label: "Explore our work", href: "/portfolio" }}
        image={{
          src: "/assets/media/services-developers.jpg",
          alt: "Software engineers collaborating on an enterprise application",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container space-y-16">
          {categories.map((category) => {
            const items = servicesData.filter((s) => s.category === category);
            return (
              <div key={category} className="grid-12 items-start">
                <div className="col-span-4 md:col-span-8 lg:col-span-4">
                  <h2 className="text-2xl font-bold text-[#071C39]">{category}</h2>
                </div>

                <div className="col-span-4 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white md:col-span-8 lg:col-span-8">
                  {items.map((service) => (
                    <article key={service.slug} className="p-6 md:p-7">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="max-w-xl">
                          <h3 className="text-xl font-bold text-[#071C39]">
                            <Link
                              href={`/services/${service.slug}`}
                              className="hover:text-[#1456D9]"
                            >
                              {service.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {service.summary}
                          </p>
                          <p className="mt-3 text-xs text-slate-500">
                            {service.technologies.slice(0, 6).join(" · ")}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-4 pt-1">
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1456D9] hover:underline"
                          >
                            Details <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                          <Link
                            href={`/contact?service=${service.slug}`}
                            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-[#071C39]"
                          >
                            Enquire <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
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
