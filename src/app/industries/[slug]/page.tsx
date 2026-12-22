import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { getIndustryBySlug, industriesData } from "@/data/industries";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export function generateStaticParams() {
  return industriesData.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return createPageMetadata(
    `${industry.title} Technology Consulting`,
    industry.summary,
    `/industries/${industry.slug}`,
  );
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <div>
      <PageHero
        eyebrow={industry.label}
        title={industry.title}
        description={industry.summary}
        primaryCta={{ label: "Discuss your industry", href: "/contact" }}
        secondaryCta={{ label: "All industries", href: "/industries" }}
        image={{ src: industry.image, alt: industry.title }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to industries
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded border border-slate-200 bg-[#F1F5F9] p-7">
              <h2 className="text-xl font-bold text-[#071C39]">Sector Challenges</h2>
              <ul className="mt-4 space-y-3">
                {industry.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#1456D9]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-slate-200 bg-[#F1F5F9] p-7">
              <h2 className="text-xl font-bold text-[#071C39]">How RV IT Helps</h2>
              <ul className="mt-4 space-y-3">
                {industry.solutions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
