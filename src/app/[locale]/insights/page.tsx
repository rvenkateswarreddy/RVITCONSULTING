import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { insightsData } from "@/data/insights";

export const metadata = createPageMetadata(
  "Technical Insights & Articles",
  "Engineering perspectives on cloud modernization, generative AI evaluation, and project support from RV IT Consulting.",
  "/insights",
);

export default function InsightsPage() {
  return (
    <div>
      <PageHero
        title="Engineering notes from active delivery."
        description="Practical perspectives on cloud architecture, generative AI evaluation, and software delivery continuity."
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container divide-y divide-slate-200 border-y border-slate-200 bg-white">
          {insightsData.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center md:p-8"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-slate-500">
                  {article.category} · {article.publishedDate} · {article.readTime}
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-[#071C39]">
                  <Link href={`/insights/${article.slug}`} className="hover:text-[#1456D9]">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{article.summary}</p>
              </div>
              <Link
                href={`/insights/${article.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
              >
                Read article <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
