import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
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
        eyebrow="Technical Insights"
        title="Engineering notes from active delivery."
        description="Practical perspectives on cloud architecture, generative AI evaluation, and software delivery continuity."
      />

      <section className="section-pad bg-white">
        <div className="site-container grid gap-6 lg:grid-cols-3">
          {insightsData.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded border border-slate-200 bg-[#F1F5F9] p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold uppercase tracking-wider text-[#1456D9]">
                    {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-[#071C39]">{article.title}</h2>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{article.summary}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs">
                <span className="text-slate-500">{article.publishedDate}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-[#1456D9] hover:underline"
                >
                  Read article <ArrowRight size={13} aria-hidden="true" />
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
