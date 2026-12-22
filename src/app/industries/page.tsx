import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
import { industriesData } from "@/data/industries";

export const metadata = createPageMetadata(
  "Industries",
  "Industry-aware technology consulting for financial services, healthcare, retail & commerce, and education.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Industries"
        title="Technology shaped around your sector's realities."
        description="We align software engineering, data governance, and cloud resilience to the operational and regulatory context of your industry."
        primaryCta={{ label: "Discuss your industry", href: "/contact" }}
        image={{
          src: "/assets/media/about-consultants.jpg",
          alt: "Industry technology consultants reviewing architecture",
        }}
      />

      <section className="section-pad bg-white">
        <div className="site-container space-y-12">
          {industriesData.map((industry, index) => (
            <article
              key={industry.slug}
              data-reveal
              className="grid-12 items-center rounded border border-slate-200 bg-[#F1F5F9] p-6 md:p-8"
            >
              <div
                className={`col-span-4 md:col-span-8 lg:col-span-5 ${
                  index % 2 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded border border-slate-200 bg-white">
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
                <p className="text-xs font-bold uppercase tracking-wider text-[#1456D9]">
                  0{index + 1} · {industry.label}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#071C39] sm:text-3xl">
                  {industry.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{industry.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {industry.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  Explore {industry.title.toLowerCase()} capabilities{" "}
                  <ArrowRight size={15} aria-hidden="true" />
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
