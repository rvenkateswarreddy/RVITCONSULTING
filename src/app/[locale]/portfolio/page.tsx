import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { caseStudies } from "@/data/portfolio";

export const metadata = createPageMetadata(
  "Portfolio & Case Studies",
  "Live client platforms delivered by RV IT Consulting, including ANB Group Travel for ANB Invest Group LLP.",
  "/portfolio",
);

export default function PortfolioPage() {
  return (
    <div>
      <PageHero
        title="Client work and delivered platforms."
        description="A closer look at live web and mobile systems engineered by RV IT Consulting, including scope, architecture, and business outcomes."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container space-y-16">
          {caseStudies.map((study, index) => (
            <article
              key={study.slug}
              className="grid-12 items-center border-b border-slate-200 pb-14 last:border-b-0 last:pb-0"
            >
              <div
                className={`col-span-4 md:col-span-8 lg:col-span-6 ${
                  index % 2 ? "lg:order-2" : ""
                }`}
              >
                <Link
                  href={`/portfolio/${study.slug}`}
                  className="media-hover-zoom relative block aspect-[16/10] overflow-hidden border border-slate-200 bg-white"
                >
                  <Image
                    src={study.heroImage}
                    alt={`${study.title} — ${study.imageType}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </Link>
              </div>

              <div
                className={`col-span-4 md:col-span-8 lg:col-span-6 ${
                  index % 2 ? "lg:order-1" : ""
                }`}
              >
                <p className="text-sm font-medium text-slate-500">
                  {study.client} · {study.sector}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#071C39]">
                  <Link href={`/portfolio/${study.slug}`} className="hover:text-[#1456D9]">
                    {study.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{study.summary}</p>
                <p className="mt-4 text-xs text-slate-500">
                  {study.servicesProvided.join(" · ")}
                </p>
                <Link
                  href={`/portfolio/${study.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Read case study <ArrowRight size={15} aria-hidden="true" />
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
