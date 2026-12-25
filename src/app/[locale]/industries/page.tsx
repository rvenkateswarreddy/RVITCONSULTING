import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { industriesData } from "@/data/industries";

export const metadata = createPageMetadata(
  "Industries",
  "Technology consulting for financial services, healthcare, retail & commerce, and education.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <div>
      <PageHero
        title="Industry context shapes the architecture."
        description="We adapt software engineering, data governance, and cloud operations to the compliance, reliability, and customer realities of your sector."
        primaryCta={{ label: "Discuss your industry", href: "/contact" }}
        image={{
          src: "/assets/media/about-consultants.jpg",
          alt: "Technology consultants reviewing client architecture",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container space-y-14">
          {industriesData.map((industry, index) => (
            <article
              key={industry.slug}
              className="grid-12 items-center border-b border-slate-200 pb-12 last:border-b-0 last:pb-0"
            >
              <div
                className={`col-span-4 md:col-span-8 lg:col-span-5 ${
                  index % 2 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>

              <div
                className={`col-span-4 md:col-span-8 lg:col-span-7 ${
                  index % 2 ? "lg:order-1" : ""
                }`}
              >
                <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                  {industry.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{industry.summary}</p>
                <p className="mt-3 text-xs text-slate-500">{industry.capabilities.join(" · ")}</p>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Explore {industry.title.toLowerCase()} <ArrowRight size={15} aria-hidden="true" />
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
