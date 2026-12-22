import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
import { caseStudies } from "@/data/portfolio";

export const metadata = createPageMetadata(
  "Portfolio & Case Studies",
  "Selected client engagements and digital platform case studies delivered by RV IT Consulting, including ANB Group Travel and Sahana Tripways.",
  "/portfolio",
);

export default function PortfolioPage() {
  return (
    <div>
      <PageHero
        eyebrow="Portfolio & Case Studies"
        title="Delivered platforms and engineering engagements."
        description="Explore how RV IT Consulting designs, builds, and supports web and mobile platforms for client operations. Conceptual visuals are explicitly labeled."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
      />

      <section className="section-pad bg-white">
        <div className="site-container grid gap-10 lg:grid-cols-2">
          {caseStudies.map((study, idx) => (
            <article
              key={study.slug}
              data-reveal
              data-reveal-delay={String((idx % 2) + 1)}
              className="enterprise-card-hover flex flex-col overflow-hidden rounded border border-slate-200 bg-[#F1F5F9]"
            >
              <div className="media-hover-zoom relative aspect-[16/9] bg-slate-200">
                <Image
                  src={study.heroImage}
                  alt={`${study.title} — ${study.imageType}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <span className="absolute bottom-3 left-3 rounded bg-[#071C39]/85 px-2.5 py-1 text-[11px] font-medium text-white">
                  {study.imageType}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1456D9]">
                      {study.sector}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{study.client}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#071C39]">{study.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{study.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/portfolio/${study.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  Read full case study <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
